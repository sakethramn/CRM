import { TrendingUp, TrendingDown, DollarSign, Clock, Users, AlertCircle } from 'lucide-react';
import type { DashboardMetrics } from '../../types/crm';

interface MetricCardsProps {
  metrics: DashboardMetrics;
  loading?: boolean;
}

interface MetricCardData {
  label: string;
  value: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  accent: string;
}

function formatCurrency(val: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
}

export function MetricCards({ metrics, loading }: MetricCardsProps) {
  const cards: MetricCardData[] = [
    {
      label: 'Total Revenue',
      value: formatCurrency(metrics.totalRevenue),
      icon: DollarSign,
      iconBg: 'bg-emerald-500/15',
      iconColor: 'text-emerald-500',
      accent: 'from-emerald-500/10 to-transparent',
      change: '+12.5% this month',
      changeType: 'up',
    },
    {
      label: 'Pending Invoices',
      value: formatCurrency(metrics.pendingInvoices),
      icon: Clock,
      iconBg: 'bg-amber-500/15',
      iconColor: 'text-amber-500',
      accent: 'from-amber-500/10 to-transparent',
      change: `${metrics.overdueInvoices} overdue`,
      changeType: metrics.overdueInvoices > 0 ? 'down' : 'neutral',
    },
    {
      label: 'Total Expenses',
      value: formatCurrency(metrics.totalExpenses),
      icon: TrendingDown,
      iconBg: 'bg-rose-500/15',
      iconColor: 'text-rose-500',
      accent: 'from-rose-500/10 to-transparent',
      change: '-3.2% this month',
      changeType: 'up',
    },
    {
      label: 'Net Profit',
      value: formatCurrency(metrics.netProfit),
      icon: TrendingUp,
      iconBg: 'bg-red-500/15',
      iconColor: 'text-red-500',
      accent: 'from-red-500/10 to-transparent',
      change: `${metrics.activeClients} active clients`,
      changeType: 'neutral',
    },
    {
      label: 'Active Clients',
      value: String(metrics.activeClients),
      icon: Users,
      iconBg: 'bg-indigo-500/15',
      iconColor: 'text-indigo-500',
      accent: 'from-indigo-500/10 to-transparent',
      change: 'View all clients →',
      changeType: 'neutral',
    },
    {
      label: 'Overdue Invoices',
      value: String(metrics.overdueInvoices),
      icon: AlertCircle,
      iconBg: 'bg-rose-500/15',
      iconColor: 'text-rose-500',
      accent: 'from-rose-500/10 to-transparent',
      change: metrics.overdueInvoices > 0 ? 'Action required' : 'All clear!',
      changeType: metrics.overdueInvoices > 0 ? 'down' : 'up',
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-4 bg-[var(--border-color)] rounded w-24 mb-4" />
            <div className="h-8 bg-[var(--border-color)] rounded w-32 mb-2" />
            <div className="h-3 bg-[var(--border-color)] rounded w-20" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="metric-card group">
            {/* Gradient accent */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${card.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none`}
            />

            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{card.label}</p>
                <div className={`p-2 rounded-xl ${card.iconBg}`}>
                  <Icon size={16} className={card.iconColor} />
                </div>
              </div>

              <p className="text-2xl font-extrabold text-[var(--text-main)] mb-2">{card.value}</p>

              {card.change && (
                <div className="flex items-center gap-1.5">
                  {card.changeType === 'up' && <TrendingUp size={12} className="text-emerald-500" />}
                  {card.changeType === 'down' && <TrendingDown size={12} className="text-rose-500" />}
                  <span
                    className={`text-xs font-medium ${
                      card.changeType === 'up' ? 'text-emerald-500' :
                      card.changeType === 'down' ? 'text-rose-500' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {card.change}
                  </span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
