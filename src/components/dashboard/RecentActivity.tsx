import { ArrowRight, FileText, Users, DollarSign } from 'lucide-react';
import type { Client, Invoice, Transaction } from '../../types/crm';
import { Badge, clientStatusBadge, invoiceStatusBadge } from '../common/Badge';

interface RecentActivityProps {
  clients: Client[];
  invoices: Invoice[];
  transactions: Transaction[];
  onNavigate: (page: string) => void;
}

function formatCurrency(val: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
}

function timeAgo(dateStr: string) {
  const d = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export function RecentActivity({ clients, invoices, transactions, onNavigate }: RecentActivityProps) {
  const recentClients = [...clients].slice(0, 4);
  const recentInvoices = [...invoices].slice(0, 4);
  const recentTx = [...transactions].slice(0, 5);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Recent Clients */}
      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-red-500/15 rounded-lg">
              <Users size={14} className="text-red-500" />
            </div>
            <h3 className="text-sm font-bold text-[var(--text-main)]">Recent Clients</h3>
          </div>
          <button
            onClick={() => onNavigate('clients')}
            className="text-xs text-red-500 hover:text-red-600 font-semibold flex items-center gap-1 transition-colors"
          >
            View all <ArrowRight size={12} />
          </button>
        </div>

        <div className="space-y-3">
          {recentClients.map((client) => (
            <div key={client.id} className="flex items-center justify-between py-2 border-b border-[var(--border-color)] last:border-0">
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-sm"
                  style={{ background: 'linear-gradient(135deg, #e02020 0%, #a81010 100%)' }}
                >
                  {client.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-main)] leading-tight">{client.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{client.company}</p>
                </div>
              </div>
              <Badge variant={clientStatusBadge(client.status)} dot>
                {client.status}
              </Badge>
            </div>
          ))}
          {recentClients.length === 0 && (
            <p className="text-sm text-[var(--text-muted)] text-center py-4">No clients yet</p>
          )}
        </div>
      </div>

      {/* Recent Invoices */}
      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-amber-500/15 rounded-lg">
              <FileText size={14} className="text-amber-500" />
            </div>
            <h3 className="text-sm font-bold text-[var(--text-main)]">Recent Invoices</h3>
          </div>
          <button
            onClick={() => onNavigate('invoices')}
            className="text-xs text-red-500 hover:text-red-600 font-semibold flex items-center gap-1 transition-colors"
          >
            View all <ArrowRight size={12} />
          </button>
        </div>

        <div className="space-y-3">
          {recentInvoices.map((inv) => (
            <div key={inv.id} className="flex items-center justify-between py-2 border-b border-[var(--border-color)] last:border-0">
              <div>
                <p className="text-sm font-semibold text-[var(--text-main)]">{inv.invoiceNumber}</p>
                <p className="text-xs text-[var(--text-muted)]">{inv.clientName}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-[var(--text-main)]">{formatCurrency(inv.amount)}</p>
                <Badge variant={invoiceStatusBadge(inv.status)}>
                  {inv.status}
                </Badge>
              </div>
            </div>
          ))}
          {recentInvoices.length === 0 && (
            <p className="text-sm text-[var(--text-muted)] text-center py-4">No invoices yet</p>
          )}
        </div>
      </div>

      {/* Cash Flow */}
      <div className="card">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-emerald-500/15 rounded-lg">
              <DollarSign size={14} className="text-emerald-500" />
            </div>
            <h3 className="text-sm font-bold text-[var(--text-main)]">Cash Flow</h3>
          </div>
          <button
            onClick={() => onNavigate('expenses')}
            className="text-xs text-red-500 hover:text-red-600 font-semibold flex items-center gap-1 transition-colors"
          >
            View all <ArrowRight size={12} />
          </button>
        </div>

        <div className="space-y-3">
          {recentTx.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between py-2 border-b border-[var(--border-color)] last:border-0">
              <div>
                <p className="text-sm font-semibold text-[var(--text-main)] leading-tight truncate max-w-[140px]">{tx.description}</p>
                <p className="text-xs text-[var(--text-muted)]">{timeAgo(tx.date)} · {tx.category}</p>
              </div>
              <span className={`text-sm font-bold ${tx.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
              </span>
            </div>
          ))}
          {recentTx.length === 0 && (
            <p className="text-sm text-[var(--text-muted)] text-center py-4">No transactions yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
