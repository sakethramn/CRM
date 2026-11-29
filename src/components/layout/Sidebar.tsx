import {
  LayoutDashboard,
  Users,
  FileText,
  Receipt,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { clsx } from 'clsx';

type Page = 'dashboard' | 'clients' | 'invoices' | 'expenses';

interface NavItem {
  id: Page;
  label: string;
  icon: React.ElementType;
  description: string;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, description: 'Overview & metrics' },
  { id: 'clients', label: 'Clients', icon: Users, description: 'Client management' },
  { id: 'invoices', label: 'Invoices', icon: FileText, description: 'Billing & payments' },
  { id: 'expenses', label: 'Expenses', icon: Receipt, description: 'Financial tracking' },
];

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ currentPage, onNavigate, isMobileOpen, onMobileClose }: SidebarProps) {
  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-slate-950/70 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={clsx(
          'fixed top-0 left-0 h-full w-64 z-30 flex flex-col transition-all duration-300 ease-in-out',
          'bg-[var(--bg-sidebar)] border-r border-[var(--border-color)] shadow-sm',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* ── Mahivar INC. Brand Logo ── */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border-color)]">
          {/* Red circular M badge */}
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-lg"
            style={{
              background: 'linear-gradient(145deg, #e02020 0%, #a81010 100%)',
              boxShadow: '0 0 16px rgba(220,38,38,0.4)',
            }}
          >
            <span className="text-white font-extrabold text-lg leading-none tracking-tight">M</span>
          </div>

          <div className="min-w-0">
            <h1
              className="text-[15px] font-extrabold leading-tight tracking-wide truncate"
              style={{ color: '#b8960c' }}
            >
              Mahivar INC.
            </h1>
            <p className="text-[10px] text-[var(--text-muted)] leading-tight tracking-wider truncate">
              Revolutionising Technology
            </p>
          </div>
        </div>

        {/* ── CRM label below brand ── */}
        <div className="px-5 py-2.5 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-2">
            <div className="h-px flex-1 bg-gradient-to-r from-red-600/30 to-transparent" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-[var(--text-subtle)]">
              CRM Suite
            </span>
            <div className="h-px flex-1 bg-gradient-to-l from-red-600/30 to-transparent" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className="text-[10px] font-semibold text-[var(--text-subtle)] uppercase tracking-widest px-3 mb-3">
            Menu
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => { onNavigate(item.id); onMobileClose(); }}
                className={clsx(
                  'sidebar-item w-full text-left group',
                  isActive ? 'sidebar-item-active' : 'sidebar-item-inactive'
                )}
              >
                <Icon
                  size={17}
                  className={isActive ? 'text-red-600 dark:text-red-400' : 'text-[var(--text-muted)] group-hover:text-[var(--text-main)]'}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-tight">{item.label}</p>
                  <p className="text-[11px] text-[var(--text-subtle)] leading-tight">
                    {item.description}
                  </p>
                </div>
                {isActive && <ChevronRight size={14} className="text-red-500 shrink-0" />}
              </button>
            );
          })}
        </nav>

        {/* Bottom info card */}
        <div className="p-3 border-t border-[var(--border-color)]">
          <div
            className="p-4 rounded-xl border"
            style={{
              background: 'linear-gradient(135deg, rgba(220,38,38,0.08) 0%, rgba(184,150,12,0.05) 100%)',
              borderColor: 'rgba(220,38,38,0.2)',
            }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles size={13} style={{ color: '#b8960c' }} />
              <span className="text-xs font-semibold" style={{ color: '#b8960c' }}>
                Internship Project
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Built for <span className="font-semibold text-[var(--text-main)]">Mahivar INC.</span> — CRM & Business Suite.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
