import { useEffect, useState } from 'react';
import { MetricCards } from '../components/dashboard/MetricCards';
import { RecentActivity } from '../components/dashboard/RecentActivity';
import { getClients, getInvoices, getTransactions } from '../services/crmService';
import type { Client, Invoice, Transaction, DashboardMetrics } from '../types/crm';
import { Sparkles } from 'lucide-react';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [clients, setClients] = useState<Client[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [c, i, t] = await Promise.all([getClients(), getInvoices(), getTransactions()]);
        setClients(c);
        setInvoices(i);
        setTransactions(t);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const metrics: DashboardMetrics = {
    totalRevenue: transactions
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0),
    pendingInvoices: invoices
      .filter((i) => i.status === 'pending')
      .reduce((s, i) => s + i.amount, 0),
    totalExpenses: transactions
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0),
    netProfit:
      transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0) -
      transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
    activeClients: clients.filter((c) => c.status === 'active').length,
    overdueInvoices: invoices.filter((i) => i.status === 'overdue').length,
  };

  return (
    <div className="space-y-8">
      {/* Hero greeting */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-1.5 bg-red-500/15 rounded-lg">
              <Sparkles size={14} className="text-red-500" />
            </div>
            <span className="text-xs font-bold text-red-500 uppercase tracking-wider">Overview</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[var(--text-main)] mb-1">
            Good {getGreeting()},&nbsp;
            <span style={{ color: '#b8960c' }}>Mahivar INC.</span> 👋
          </h1>
          <p className="text-[var(--text-muted)] text-sm font-medium">
            CRM &amp; Business Finance Suite — Revolutionising Technology 🇮🇳
          </p>
        </div>
      </div>

      {/* Metrics */}
      <MetricCards metrics={metrics} loading={loading} />

      {/* Recent Activity */}
      <div>
        <h2 className="text-base font-bold text-[var(--text-main)] mb-4">Recent Activity</h2>
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="card animate-pulse h-64" />
            ))}
          </div>
        ) : (
          <RecentActivity
            clients={clients}
            invoices={invoices}
            transactions={transactions}
            onNavigate={onNavigate}
          />
        )}
      </div>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  return 'evening';
}
