import { clsx } from 'clsx';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

interface BadgeProps {
  variant: BadgeVariant;
  children: string;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 font-semibold',
  warning: 'bg-amber-500/15 text-amber-700 dark:text-amber-400 border-amber-500/30 font-semibold',
  danger:  'bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-500/30 font-semibold',
  info:    'bg-indigo-500/15 text-indigo-700 dark:text-indigo-400 border-indigo-500/30 font-semibold',
  neutral: 'bg-slate-200/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-300/80 dark:border-slate-700/80 font-semibold',
};

const dotStyles: Record<BadgeVariant, string> = {
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger:  'bg-rose-500',
  info:    'bg-indigo-500',
  neutral: 'bg-slate-500',
};

export function Badge({ variant, children, dot = false }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border capitalize',
        variantStyles[variant]
      )}
    >
      {dot && (
        <span className={clsx('w-1.5 h-1.5 rounded-full shrink-0', dotStyles[variant])} />
      )}
      {children}
    </span>
  );
}

export function clientStatusBadge(status: string) {
  const map: Record<string, BadgeVariant> = {
    active: 'success',
    inactive: 'danger', // Inactive status is now clear bold RED as requested!
    lead: 'info',
  };
  return map[status] ?? 'neutral';
}

export function invoiceStatusBadge(status: string) {
  const map: Record<string, BadgeVariant> = {
    paid: 'success',
    pending: 'warning',
    overdue: 'danger',
  };
  return map[status] ?? 'neutral';
}

export function transactionTypeBadge(type: string) {
  return type === 'income' ? 'success' : 'danger';
}
