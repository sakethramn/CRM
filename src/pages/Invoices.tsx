import { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2, FileText, PlusCircle, MinusCircle, ChevronDown } from 'lucide-react';
import { getInvoices, addInvoice, updateInvoiceStatus, deleteInvoice, getClients } from '../services/crmService';
import type { Invoice, InvoiceItem, InvoiceStatus, Client } from '../types/crm';
import { Modal } from '../components/common/Modal';
import { Badge, invoiceStatusBadge } from '../components/common/Badge';
import { useToast, ToastContainer } from '../components/common/Toast';

function formatCurrency(val: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
}

function nextInvoiceNumber(invoices: Invoice[]) {
  const nums = invoices.map((i) => parseInt(i.invoiceNumber.replace(/\D/g, '')) || 0);
  const max = nums.length > 0 ? Math.max(...nums) : 0;
  return `INV-${new Date().getFullYear()}-${String(max + 1).padStart(3, '0')}`;
}

const emptyItem = (): InvoiceItem => ({ description: '', quantity: 1, rate: 0, amount: 0 });

export default function Invoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<Invoice | null>(null);
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { toasts, addToast, removeToast } = useToast();

  const [form, setForm] = useState({
    clientId: '',
    clientName: '',
    dueDate: '',
    items: [emptyItem()],
  });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [inv, cli] = await Promise.all([getInvoices(), getClients()]);
      setInvoices(inv);
      setClients(cli);
    } catch {
      addToast('error', 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => { load(); }, [load]);

  const filtered = invoices.filter((i) => statusFilter === 'all' || i.status === statusFilter);

  function updateItem(idx: number, field: keyof InvoiceItem, value: string | number) {
    setForm((f) => {
      const items = f.items.map((item, i) => {
        if (i !== idx) return item;
        const updated = { ...item, [field]: value };
        updated.amount = Number(updated.quantity) * Number(updated.rate);
        return updated;
      });
      return { ...f, items };
    });
  }

  function addItem() {
    setForm((f) => ({ ...f, items: [...f.items, emptyItem()] }));
  }

  function removeItem(idx: number) {
    setForm((f) => ({ ...f, items: f.items.filter((_, i) => i !== idx) }));
  }

  const invoiceTotal = form.items.reduce((s, i) => s + i.amount, 0);

  function openAdd() {
    setForm({
      clientId: clients[0]?.id ?? '',
      clientName: clients[0]?.name ?? '',
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      items: [emptyItem()],
    });
    setModalOpen(true);
  }

  async function handleSave() {
    if (!form.clientId || form.items.some((i) => !i.description)) {
      addToast('warning', 'Please fill in all required fields');
      return;
    }
    setSaving(true);
    try {
      const client = clients.find((c) => c.id === form.clientId);
      const newInvoice: Omit<Invoice, 'id'> = {
        clientId: form.clientId,
        clientName: client?.name ?? form.clientName,
        invoiceNumber: nextInvoiceNumber(invoices),
        amount: invoiceTotal,
        status: 'pending',
        dueDate: form.dueDate,
        createdAt: new Date().toISOString(),
        items: form.items,
      };
      const id = await addInvoice(newInvoice);
      setInvoices((prev) => [{ id, ...newInvoice }, ...prev]);
      addToast('success', `Invoice ${newInvoice.invoiceNumber} created`);
      setModalOpen(false);
    } catch {
      addToast('error', 'Failed to create invoice');
    } finally {
      setSaving(false);
    }
  }

  async function handleStatusChange(inv: Invoice, status: InvoiceStatus) {
    try {
      await updateInvoiceStatus(inv.id, status);
      setInvoices((prev) => prev.map((i) => i.id === inv.id ? { ...i, status } : i));
      addToast('success', `Invoice marked as ${status}`);
    } catch {
      addToast('error', 'Failed to update status');
    }
  }

  async function handleDelete(inv: Invoice) {
    try {
      await deleteInvoice(inv.id);
      setInvoices((prev) => prev.filter((i) => i.id !== inv.id));
      addToast('success', 'Invoice deleted');
    } catch {
      addToast('error', 'Failed to delete invoice');
    }
    setDeleteConfirm(null);
  }

  const statusFilters: { value: InvoiceStatus | 'all'; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'paid', label: 'Paid' },
    { value: 'pending', label: 'Pending' },
    { value: 'overdue', label: 'Overdue' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FileText size={18} className="text-amber-500" />
            <h1 className="text-2xl font-extrabold text-[var(--text-main)]">Invoices</h1>
          </div>
          <p className="text-sm text-[var(--text-muted)]">
            {filtered.length} invoice{filtered.length !== 1 ? 's' : ''} ·&nbsp;
            Total: {formatCurrency(filtered.reduce((s, i) => s + i.amount, 0))}
          </p>
        </div>
        <button id="add-invoice-btn" onClick={openAdd} className="btn-primary">
          <Plus size={16} />
          New Invoice
        </button>
      </div>

      {/* Status Filters */}
      <div className="flex gap-2 flex-wrap">
        {statusFilters.map((f) => (
          <button
            key={f.value}
            onClick={() => setStatusFilter(f.value)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 border ${
              statusFilter === f.value
                ? 'bg-red-500/15 text-red-500 border-red-500/30 font-bold'
                : 'btn-secondary'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Invoice List */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="card animate-pulse h-20" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-16">
          <FileText size={40} className="text-[var(--text-subtle)] mx-auto mb-4" />
          <p className="text-[var(--text-main)] font-semibold mb-1">No invoices found</p>
          <p className="text-sm text-[var(--text-muted)]">Create your first invoice to get started.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((inv) => {
            const isExpanded = expandedId === inv.id;
            const isOverdue = inv.status === 'pending' && new Date(inv.dueDate) < new Date();

            return (
              <div key={inv.id} className="card hover:border-[var(--border-hover)] transition-all duration-200 animate-slide-up">
                {/* Invoice row */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : inv.id)}
                    className="flex-1 flex items-center gap-4 text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-card-hover)] flex items-center justify-center shrink-0 border border-[var(--border-color)]">
                      <FileText size={16} className="text-[var(--text-muted)]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[var(--text-main)]">{inv.invoiceNumber}</span>
                        <Badge variant={invoiceStatusBadge(isOverdue && inv.status === 'pending' ? 'overdue' : inv.status)} dot>
                          {isOverdue && inv.status === 'pending' ? 'overdue' : inv.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{inv.clientName} · Due {new Date(inv.dueDate).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-base font-extrabold text-[var(--text-main)]">{formatCurrency(inv.amount)}</p>
                      <p className="text-xs text-[var(--text-subtle)]">{inv.items.length} item{inv.items.length !== 1 ? 's' : ''}</p>
                    </div>
                    <ChevronDown size={16} className={`text-[var(--text-muted)] transition-transform duration-200 shrink-0 ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                {/* Expanded line items */}
                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-[var(--border-color)] animate-fade-in">
                    <table className="w-full text-sm mb-4">
                      <thead>
                        <tr className="text-xs text-[var(--text-muted)] border-b border-[var(--border-color)]">
                          <th className="text-left py-2 font-semibold">Description</th>
                          <th className="text-right py-2 font-semibold">Qty</th>
                          <th className="text-right py-2 font-semibold">Rate (₹)</th>
                          <th className="text-right py-2 font-semibold">Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inv.items.map((item, i) => (
                          <tr key={i} className="border-b border-[var(--border-color)]">
                            <td className="py-2 text-[var(--text-main)] font-medium">{item.description}</td>
                            <td className="py-2 text-right text-[var(--text-secondary)]">{item.quantity}</td>
                            <td className="py-2 text-right text-[var(--text-secondary)]">{formatCurrency(item.rate)}</td>
                            <td className="py-2 text-right font-bold text-[var(--text-main)]">{formatCurrency(item.amount)}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr>
                          <td colSpan={3} className="pt-3 text-right text-sm font-bold text-[var(--text-muted)]">Total</td>
                          <td className="pt-3 text-right text-base font-extrabold text-[var(--text-main)]">{formatCurrency(inv.amount)}</td>
                        </tr>
                      </tfoot>
                    </table>

                    <div className="flex items-center gap-2 justify-end flex-wrap">
                      {inv.status !== 'paid' && (
                        <button onClick={() => handleStatusChange(inv, 'paid')} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-600 border border-emerald-500/30 hover:bg-emerald-500/25 transition-all">
                          Mark Paid
                        </button>
                      )}
                      {inv.status !== 'pending' && (
                        <button onClick={() => handleStatusChange(inv, 'pending')} className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-600 border border-amber-500/30 hover:bg-amber-500/25 transition-all">
                          Mark Pending
                        </button>
                      )}
                      <button onClick={() => setDeleteConfirm(inv)} className="btn-danger text-xs px-3 py-1.5">
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* New Invoice Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create New Invoice"
        size="xl"
        footer={
          <>
            <button onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
            <button onClick={handleSave} disabled={saving} className="btn-primary">
              {saving ? 'Creating...' : `Create Invoice · ${formatCurrency(invoiceTotal)}`}
            </button>
          </>
        }
      >
        <div className="space-y-5">
          {/* Client & Due Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Client *</label>
              <select
                id="invoice-client"
                className="input-field"
                value={form.clientId}
                onChange={(e) => {
                  const c = clients.find((c) => c.id === e.target.value);
                  setForm((f) => ({ ...f, clientId: e.target.value, clientName: c?.name ?? '' }));
                }}
              >
                <option value="">Select client</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>{c.name} — {c.company}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Due Date *</label>
              <input id="invoice-due-date" type="date" className="input-field" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
            </div>
          </div>

          {/* Line Items */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Line Items</label>
              <button onClick={addItem} className="flex items-center gap-1.5 text-xs text-red-500 font-semibold hover:text-red-600 transition-colors">
                <PlusCircle size={14} /> Add Item
              </button>
            </div>

            <div className="space-y-2">
              {/* Header */}
              <div className="grid grid-cols-12 gap-2 text-xs text-[var(--text-muted)] font-semibold px-1">
                <div className="col-span-6">Description</div>
                <div className="col-span-2 text-right">Qty</div>
                <div className="col-span-2 text-right">Rate (₹)</div>
                <div className="col-span-2 text-right">Amount</div>
              </div>

              {form.items.map((item, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center group">
                  <input
                    className="input-field col-span-6 text-xs py-2"
                    placeholder="Service description..."
                    value={item.description}
                    onChange={(e) => updateItem(idx, 'description', e.target.value)}
                  />
                  <input
                    className="input-field col-span-2 text-xs py-2 text-right"
                    type="number"
                    min="0"
                    value={item.quantity}
                    onChange={(e) => updateItem(idx, 'quantity', parseFloat(e.target.value) || 0)}
                  />
                  <input
                    className="input-field col-span-2 text-xs py-2 text-right"
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.rate}
                    onChange={(e) => updateItem(idx, 'rate', parseFloat(e.target.value) || 0)}
                  />
                  <div className="col-span-1 text-right text-xs font-bold text-[var(--text-main)]">
                    {formatCurrency(item.amount)}
                  </div>
                  <button
                    onClick={() => removeItem(idx)}
                    disabled={form.items.length === 1}
                    className="col-span-1 flex justify-center text-[var(--text-subtle)] hover:text-rose-500 disabled:opacity-20 disabled:cursor-not-allowed transition-colors"
                  >
                    <MinusCircle size={14} />
                  </button>
                </div>
              ))}

              {/* Total */}
              <div className="flex items-center justify-end gap-4 pt-3 border-t border-[var(--border-color)]">
                <span className="text-sm font-bold text-[var(--text-muted)]">Total</span>
                <span className="text-xl font-extrabold text-[var(--text-main)]">{formatCurrency(invoiceTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Invoice"
        size="sm"
        footer={
          <>
            <button onClick={() => setDeleteConfirm(null)} className="btn-secondary">Cancel</button>
            <button onClick={() => deleteConfirm && handleDelete(deleteConfirm)} className="btn-danger">Delete Invoice</button>
          </>
        }
      >
        <p className="text-sm text-[var(--text-secondary)]">
          Delete invoice <strong className="text-[var(--text-main)]">{deleteConfirm?.invoiceNumber}</strong> for {formatCurrency(deleteConfirm?.amount ?? 0)}? This cannot be undone.
        </p>
      </Modal>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
