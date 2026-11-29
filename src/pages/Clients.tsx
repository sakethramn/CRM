import { useEffect, useState, useCallback } from 'react';
import { Plus, Search, Pencil, Trash2, Users, Phone, Mail, Building2 } from 'lucide-react';
import { getClients, addClient, updateClient, deleteClient } from '../services/crmService';
import type { Client, ClientStatus } from '../types/crm';
import { Modal } from '../components/common/Modal';
import { Badge, clientStatusBadge } from '../components/common/Badge';
import { useToast, ToastContainer } from '../components/common/Toast';

const statusFilters: { value: ClientStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'lead', label: 'Lead' },
  { value: 'inactive', label: 'Inactive' },
];

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  status: 'active' as ClientStatus,
  notes: '',
};

export default function Clients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ClientStatus | 'all'>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editClient, setEditClient] = useState<Client | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<Client | null>(null);
  const { toasts, addToast, removeToast } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getClients();
      setClients(data);
    } catch {
      addToast('error', 'Failed to load clients');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => { load(); }, [load]);

  const filtered = clients.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  function openAdd() {
    setEditClient(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEdit(client: Client) {
    setEditClient(client);
    setForm({
      name: client.name,
      email: client.email,
      phone: client.phone,
      company: client.company,
      status: client.status,
      notes: client.notes,
    });
    setModalOpen(true);
  }

  async function handleSave() {
    if (!form.name || !form.email) {
      addToast('warning', 'Name and email are required');
      return;
    }
    setSaving(true);
    try {
      if (editClient) {
        await updateClient(editClient.id, form);
        setClients((prev) => prev.map((c) => c.id === editClient.id ? { ...c, ...form } : c));
        addToast('success', 'Client updated successfully');
      } else {
        const id = await addClient({ ...form, createdAt: new Date().toISOString() });
        setClients((prev) => [{ id, ...form, createdAt: new Date().toISOString() }, ...prev]);
        addToast('success', 'Client added successfully');
      }
      setModalOpen(false);
    } catch {
      addToast('error', 'Failed to save client');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(client: Client) {
    try {
      await deleteClient(client.id);
      setClients((prev) => prev.filter((c) => c.id !== client.id));
      addToast('success', `${client.name} deleted`);
    } catch {
      addToast('error', 'Failed to delete client');
    }
    setDeleteConfirm(null);
  }

  const avatarGradients = [
    'from-red-600 to-rose-700',
    'from-amber-600 to-yellow-600',
    'from-emerald-600 to-teal-700',
    'from-sky-600 to-blue-700',
    'from-indigo-600 to-purple-700',
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Users size={18} className="text-red-500" />
            <h1 className="text-2xl font-extrabold text-[var(--text-main)]">Clients</h1>
          </div>
          <p className="text-sm text-[var(--text-muted)]">{filtered.length} of {clients.length} clients</p>
        </div>
        <button id="add-client-btn" onClick={openAdd} className="btn-primary">
          <Plus size={16} />
          Add Client
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            id="client-search"
            type="text"
            placeholder="Search clients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-2">
          {statusFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value as ClientStatus | 'all')}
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
      </div>

      {/* Client Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card animate-pulse h-48" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-16">
          <Users size={40} className="text-[var(--text-subtle)] mx-auto mb-4" />
          <p className="text-[var(--text-main)] font-semibold mb-1">No clients found</p>
          <p className="text-sm text-[var(--text-muted)]">Try adjusting your search or add a new client.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((client, idx) => (
            <div key={client.id} className="card group hover:border-[var(--border-hover)] transition-all duration-200 animate-slide-up">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${avatarGradients[idx % avatarGradients.length]} flex items-center justify-center text-sm font-bold text-white shadow-md`}>
                    {client.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text-main)]">{client.name}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-medium">
                      <Building2 size={11} />
                      {client.company}
                    </div>
                  </div>
                </div>
                <Badge variant={clientStatusBadge(client.status)} dot>
                  {client.status}
                </Badge>
              </div>

              <div className="space-y-2 mb-4">
                <a href={`mailto:${client.email}`} className="flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-red-500 transition-colors">
                  <Mail size={12} /> {client.email}
                </a>
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <Phone size={12} /> {client.phone || 'No phone'}
                </div>
              </div>

              {client.notes && (
                <p className="text-xs text-[var(--text-muted)] italic mb-4 truncate">{client.notes}</p>
              )}

              <div className="flex items-center justify-between pt-3 border-t border-[var(--border-color)]">
                <span className="text-[11px] text-[var(--text-subtle)]">
                  Added {new Date(client.createdAt).toLocaleDateString()}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(client)}
                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-red-500 hover:bg-red-500/10 transition-all"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(client)}
                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-500/10 transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editClient ? 'Edit Client' : 'Add New Client'}
        size="md"
        footer={
          <>
            <button onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
            <button onClick={handleSave} disabled={saving} className="btn-primary">
              {saving ? 'Saving...' : editClient ? 'Update Client' : 'Add Client'}
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Full Name *</label>
              <input id="client-name" className="input-field" placeholder="Arjun Sharma" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Company</label>
              <input id="client-company" className="input-field" placeholder="TechVeda Solutions" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Email *</label>
            <input id="client-email" type="email" className="input-field" placeholder="arjun@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Phone</label>
              <input id="client-phone" type="tel" className="input-field" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Status</label>
              <select id="client-status" className="input-field" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as ClientStatus })}>
                <option value="active">Active</option>
                <option value="lead">Lead</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Notes</label>
            <textarea id="client-notes" className="input-field min-h-20 resize-none" placeholder="Internal notes..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          </div>
        </div>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Client"
        size="sm"
        footer={
          <>
            <button onClick={() => setDeleteConfirm(null)} className="btn-secondary">Cancel</button>
            <button onClick={() => deleteConfirm && handleDelete(deleteConfirm)} className="btn-danger">Delete Client</button>
          </>
        }
      >
        <p className="text-sm text-[var(--text-secondary)]">
          Are you sure you want to delete <strong className="text-[var(--text-main)]">{deleteConfirm?.name}</strong>? This action cannot be undone.
        </p>
      </Modal>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
