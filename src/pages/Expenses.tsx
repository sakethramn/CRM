import { useEffect, useState, useCallback } from 'react';
import { Plus, Trash2, Receipt, TrendingUp, TrendingDown, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { getTransactions, addTransaction, deleteTransaction } from '../services/crmService';
import type { Transaction, TransactionType } from '../types/crm';
import { Modal } from '../components/common/Modal';
import { Badge, transactionTypeBadge } from '../components/common/Badge';
import { useToast, ToastContainer } from '../components/common/Toast';

function formatCurrency(val: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
}

const INCOME_CATEGORIES = ['Consulting', 'Project Work', 'Retainer', 'Licensing', 'Referral', 'Other Income'];
const EXPENSE_CATEGORIES = ['Software & Tools', 'Office & Admin', 'Marketing', 'Professional Services', 'Travel', 'Equipment', 'Utilities', 'Other Expense'];
const PAYMENT_METHODS = ['UPI', 'NEFT', 'Bank Transfer', 'Credit Card', 'Cash', 'Check'];

const emptyForm = {
  type: 'income' as TransactionType,
  category: INCOME_CATEGORIES[0],
  amount: '',
  date: new Date().toISOString().split('T')[0],
  description: '',
  paymentMethod: PAYMENT_METHODS[0],
};

export default function Expenses() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [typeFilter, setTypeFilter] = useState<TransactionType | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [form, setForm] = useState(emptyForm);
  const [deleteConfirm, setDeleteConfirm] = useState<Transaction | null>(null);
  const { toasts, addToast, removeToast } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getTransactions();
      setTransactions(data);
    } catch {
      addToast('error', 'Failed to load transactions');
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => { load(); }, [load]);

  const filtered = transactions.filter((t) => {
    const matchType = typeFilter === 'all' || t.type === typeFilter;
    const matchCat = categoryFilter === 'all' || t.category === categoryFilter;
    return matchType && matchCat;
  });

  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const netCashFlow = totalIncome - totalExpenses;

  const allCategories = Array.from(new Set(transactions.map((t) => t.category)));

  async function handleSave() {
    const amt = parseFloat(form.amount);
    if (!form.description || isNaN(amt) || amt <= 0) {
      addToast('warning', 'Please fill in all required fields with valid values');
      return;
    }
    setSaving(true);
    try {
      const tx: Omit<Transaction, 'id'> = {
        type: form.type,
        category: form.category,
        amount: amt,
        date: new Date(form.date).toISOString(),
        description: form.description,
        paymentMethod: form.paymentMethod,
      };
      const id = await addTransaction(tx);
      setTransactions((prev) => [{ id, ...tx }, ...prev]);
      addToast('success', `${form.type === 'income' ? 'Income' : 'Expense'} recorded`);
      setModalOpen(false);
      setForm(emptyForm);
    } catch {
      addToast('error', 'Failed to save transaction');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(tx: Transaction) {
    try {
      await deleteTransaction(tx.id);
      setTransactions((prev) => prev.filter((t) => t.id !== tx.id));
      addToast('success', 'Transaction deleted');
    } catch {
      addToast('error', 'Failed to delete transaction');
    }
    setDeleteConfirm(null);
  }

  const categories = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Receipt size={18} className="text-emerald-500" />
            <h1 className="text-2xl font-extrabold text-[var(--text-main)]">Finances</h1>
          </div>
          <p className="text-sm text-[var(--text-muted)]">{filtered.length} transaction{filtered.length !== 1 ? 's' : ''}</p>
        </div>
        <button id="add-transaction-btn" onClick={() => { setForm(emptyForm); setModalOpen(true); }} className="btn-primary">
          <Plus size={16} />
          Add Transaction
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card border-emerald-500/20 bg-emerald-500/5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Total Income</p>
            <div className="p-2 bg-emerald-500/15 rounded-xl">
              <ArrowUpCircle size={16} className="text-emerald-500" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-emerald-500">{formatCurrency(totalIncome)}</p>
          <p className="text-xs text-[var(--text-muted)] mt-1">{transactions.filter((t) => t.type === 'income').length} income entries</p>
        </div>

        <div className="card border-rose-500/20 bg-rose-500/5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Total Expenses</p>
            <div className="p-2 bg-rose-500/15 rounded-xl">
              <ArrowDownCircle size={16} className="text-rose-500" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-rose-500">{formatCurrency(totalExpenses)}</p>
          <p className="text-xs text-[var(--text-muted)] mt-1">{transactions.filter((t) => t.type === 'expense').length} expense entries</p>
        </div>

        <div className={`card ${netCashFlow >= 0 ? 'border-red-500/20 bg-red-500/5' : 'border-rose-500/20 bg-rose-500/5'}`}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Net Cash Flow</p>
            <div className={`p-2 rounded-xl ${netCashFlow >= 0 ? 'bg-red-500/15' : 'bg-rose-500/15'}`}>
              {netCashFlow >= 0 ? (
                <TrendingUp size={16} className="text-red-500" />
              ) : (
                <TrendingDown size={16} className="text-rose-500" />
              )}
            </div>
          </div>
          <p className={`text-2xl font-extrabold ${netCashFlow >= 0 ? 'text-red-500' : 'text-rose-500'}`}>
            {formatCurrency(Math.abs(netCashFlow))}
          </p>
          <p className="text-xs text-[var(--text-muted)] mt-1">{netCashFlow >= 0 ? 'Surplus' : 'Deficit'} this period</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'income', 'expense'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 border capitalize ${
              typeFilter === t
                ? 'bg-red-500/15 text-red-500 border-red-500/30 font-bold'
                : 'btn-secondary'
            }`}
          >
            {t === 'all' ? 'All Types' : t === 'income' ? '↑ Income' : '↓ Expense'}
          </button>
        ))}
        <select
          className="px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-color)] focus:outline-none focus:border-red-500 transition-all"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">All Categories</option>
          {allCategories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Transaction List */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="card animate-pulse h-16" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-16">
          <Receipt size={40} className="text-[var(--text-subtle)] mx-auto mb-4" />
          <p className="text-[var(--text-main)] font-semibold mb-1">No transactions found</p>
          <p className="text-sm text-[var(--text-muted)]">Add your first transaction to start tracking.</p>
        </div>
      ) : (
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[var(--border-color)]">
                  <th className="table-header text-left">Description</th>
                  <th className="table-header text-left">Category</th>
                  <th className="table-header text-left">Date</th>
                  <th className="table-header text-left">Method</th>
                  <th className="table-header text-right">Amount</th>
                  <th className="table-header text-center">Type</th>
                  <th className="table-header"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((tx) => (
                  <tr key={tx.id} className="table-row">
                    <td className="table-cell font-bold text-[var(--text-main)]">{tx.description}</td>
                    <td className="table-cell">
                      <span className="px-2 py-1 rounded-lg bg-[var(--bg-card-hover)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-secondary)]">{tx.category}</span>
                    </td>
                    <td className="table-cell text-[var(--text-muted)]">
                      {new Date(tx.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="table-cell text-[var(--text-subtle)] text-xs font-medium">{tx.paymentMethod}</td>
                    <td className="table-cell text-right">
                      <span className={`font-bold ${tx.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                      </span>
                    </td>
                    <td className="table-cell text-center">
                      <Badge variant={transactionTypeBadge(tx.type)} dot>
                        {tx.type}
                      </Badge>
                    </td>
                    <td className="table-cell">
                      <button
                        onClick={() => setDeleteConfirm(tx)}
                        className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-500/10 transition-all"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Transaction Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Transaction"
        size="md"
        footer={
          <>
            <button onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
            <button onClick={handleSave} disabled={saving} className="btn-primary">
              {saving ? 'Saving...' : 'Add Transaction'}
            </button>
          </>
        }
      >
        <div className="space-y-4">
          {/* Type Toggle */}
          <div>
            <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Transaction Type</label>
            <div className="grid grid-cols-2 gap-2">
              {(['income', 'expense'] as const).map((t) => (
                <button
                  key={t}
                  id={`tx-type-${t}`}
                  onClick={() => setForm({ ...form, type: t, category: t === 'income' ? INCOME_CATEGORIES[0] : EXPENSE_CATEGORIES[0] })}
                  className={`py-3 rounded-xl text-sm font-bold capitalize transition-all duration-200 border ${
                    form.type === t
                      ? t === 'income'
                        ? 'bg-emerald-500/20 text-emerald-600 border-emerald-500/40'
                        : 'bg-rose-500/20 text-rose-600 border-rose-500/40'
                      : 'btn-secondary'
                  }`}
                >
                  {t === 'income' ? '↑ Income' : '↓ Expense'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Description *</label>
            <input id="tx-description" className="input-field" placeholder="What was this for?" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Amount (₹) *</label>
              <input id="tx-amount" type="number" min="0" step="0.01" className="input-field" placeholder="0.00" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Date</label>
              <input id="tx-date" type="date" className="input-field" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Category</label>
              <select id="tx-category" className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-muted)] mb-1.5">Payment Method</label>
              <select id="tx-method" className="input-field" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
                {PAYMENT_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Delete Transaction"
        size="sm"
        footer={
          <>
            <button onClick={() => setDeleteConfirm(null)} className="btn-secondary">Cancel</button>
            <button onClick={() => deleteConfirm && handleDelete(deleteConfirm)} className="btn-danger">Delete</button>
          </>
        }
      >
        <p className="text-sm text-[var(--text-secondary)]">
          Delete <strong className="text-[var(--text-main)]">{deleteConfirm?.description}</strong> ({formatCurrency(deleteConfirm?.amount ?? 0)})? This cannot be undone.
        </p>
      </Modal>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
