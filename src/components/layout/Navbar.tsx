import { useState, useEffect, useRef } from 'react';
import { Menu, Bell, Search, X, CheckCheck, Building2, MapPin, ShieldCheck, LogOut, ExternalLink, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface NavbarProps {
  title: string;
  subtitle?: string;
  onMenuToggle: () => void;
  onNavigate?: (page: string) => void;
}

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  dashboard: { title: 'Dashboard', subtitle: 'Welcome back — Mahivar INC. Overview' },
  clients: { title: 'Clients', subtitle: 'Manage client relationships across India' },
  invoices: { title: 'Invoices', subtitle: 'GST invoices, billing & payment tracking' },
  expenses: { title: 'Expenses', subtitle: 'Income, UPI & vendor expenses' },
};

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
  type: 'warning' | 'success' | 'info';
}

const initialNotifications: NotificationItem[] = [
  {
    id: '1',
    title: 'Invoice Overdue',
    message: 'INV-2025-003 for RetailMart India (₹1,50,000) is past due date.',
    time: '2 hours ago',
    unread: true,
    type: 'warning',
  },
  {
    id: '2',
    title: 'Payment Received',
    message: 'TechVeda Solutions paid ₹7,20,000 via NEFT.',
    time: 'Yesterday',
    unread: true,
    type: 'success',
  },
  {
    id: '3',
    title: 'New Lead Added',
    message: 'Rahul Gupta (StartupNexus, Delhi NCR) requested a demo.',
    time: '2 days ago',
    unread: true,
    type: 'info',
  },
  {
    id: '4',
    title: 'GST Compliance Reminder',
    message: 'GSTR-3B filing for current month is due on 20th — Mahivar INC.',
    time: '3 days ago',
    unread: false,
    type: 'info',
  },
];

export function Navbar({ title, onMenuToggle, onNavigate }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const info = pageTitles[title] ?? { title, subtitle: '' };
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  // Interactive UI state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const removeNotif = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleQuickNav = (page: string) => {
    if (onNavigate) onNavigate(page);
    setIsSearchOpen(false);
  };

  return (
    <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b border-[var(--border-color)] bg-[var(--bg-header)] backdrop-blur-md sticky top-0 z-20 transition-colors duration-200">
      {/* Left section */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          id="mobile-menu-toggle"
          onClick={onMenuToggle}
          aria-label="Toggle Navigation Menu"
          className="lg:hidden p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-hover)] transition-all"
        >
          <Menu size={20} />
        </button>

        <div>
          <h2 className="text-base font-bold text-[var(--text-main)] leading-tight">{info.title}</h2>
          <p className="text-xs text-[var(--text-muted)] leading-tight hidden sm:block">{dateStr}</p>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">

        {/* ── Theme Switch Button Toggle ── */}
        <button
          id="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label="Toggle Light and Dark Theme"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          className="flex items-center gap-2 p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-hover)] transition-all focus:outline-none focus:ring-2 focus:ring-red-500/30 cursor-pointer border border-[var(--border-color)]"
        >
          {theme === 'dark' ? (
            <>
              <Sun size={18} className="text-amber-400" />
              <span className="text-xs font-semibold hidden md:inline text-amber-400">Light Mode</span>
            </>
          ) : (
            <>
              <Moon size={18} className="text-indigo-600" />
              <span className="text-xs font-semibold hidden md:inline text-indigo-600">Dark Mode</span>
            </>
          )}
        </button>

        {/* 1. Search Button */}
        <button
          id="navbar-search-btn"
          onClick={() => setIsSearchOpen(true)}
          aria-label="Open Global Search"
          title="Search Clients, Invoices & Finances"
          className="p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-hover)] transition-all focus:outline-none"
        >
          <Search size={18} />
        </button>

        {/* 2. Notifications Bell */}
        <div className="relative" ref={notifRef}>
          <button
            id="navbar-notif-btn"
            onClick={() => setIsNotifOpen((prev) => !prev)}
            aria-label="Notifications"
            title="Notifications"
            className="relative p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-hover)] transition-all focus:outline-none"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600"></span>
              </span>
            )}
          </button>

          {/* Notifications Dropdown Panel */}
          {isNotifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-[var(--bg-modal)] border border-[var(--border-color)] shadow-[var(--shadow-popover)] z-50 animate-slide-up overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-color)] bg-[var(--bg-card-hover)]">
                <div className="flex items-center gap-2">
                  <Bell size={16} className="text-red-500" />
                  <h3 className="text-sm font-bold text-[var(--text-main)]">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-500/15 text-red-500 border border-red-500/30">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="flex items-center gap-1 text-[11px] text-red-500 hover:text-red-600 font-medium transition-colors"
                  >
                    <CheckCheck size={12} /> Mark read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-[var(--border-color)]">
                {notifications.length === 0 ? (
                  <p className="text-xs text-[var(--text-muted)] text-center py-6">No notifications</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 text-xs transition-colors flex items-start gap-3 ${
                        n.unread ? 'bg-red-500/5' : 'hover:bg-[var(--bg-card-hover)]'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full mt-1 shrink-0 ${
                          n.type === 'warning'
                            ? 'bg-rose-500'
                            : n.type === 'success'
                            ? 'bg-emerald-500'
                            : 'bg-indigo-500'
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-[var(--text-main)]">{n.title}</p>
                          <span className="text-[10px] text-[var(--text-muted)]">{n.time}</span>
                        </div>
                        <p className="text-[var(--text-secondary)] mt-0.5 leading-relaxed">{n.message}</p>
                      </div>
                      <button
                        onClick={() => removeNotif(n.id)}
                        className="text-[var(--text-subtle)] hover:text-[var(--text-main)] transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* 3. Profile / Avatar Button */}
        <div className="relative" ref={profileRef}>
          <button
            id="navbar-profile-btn"
            onClick={() => setIsProfileOpen((prev) => !prev)}
            aria-label="User Profile Menu"
            title="Intern — Mahivar INC."
            className="w-9 h-9 ml-1 rounded-full flex items-center justify-center text-xs font-bold text-white hover:scale-105 transition-transform focus:outline-none cursor-pointer shadow-md"
            style={{ background: 'linear-gradient(145deg, #e02020 0%, #a81010 100%)' }}
          >
            MI
          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[var(--bg-modal)] border border-[var(--border-color)] shadow-[var(--shadow-popover)] z-50 animate-slide-up overflow-hidden">
              <div className="p-4 border-b border-[var(--border-color)] bg-[var(--bg-card-hover)]">
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-md"
                    style={{ background: 'linear-gradient(145deg, #e02020 0%, #a81010 100%)' }}
                  >
                    MI
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[var(--text-main)]">Intern Developer</h4>
                    <p className="text-[11px] font-semibold" style={{ color: '#b8960c' }}>Mahivar INC. CRM Project</p>
                  </div>
                </div>
                <div className="space-y-1 text-[11px] text-[var(--text-muted)] pt-2 border-t border-[var(--border-color)]">
                  <div className="flex items-center gap-1.5">
                    <Building2 size={12} className="text-[var(--text-subtle)]" />
                    <span className="font-semibold text-[var(--text-main)]">Mahivar INC.</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} className="text-[var(--text-subtle)]" />
                    <span>India 🇮🇳 — Revolutionising Technology</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={12} className="text-emerald-500" />
                    <span className="text-emerald-500 font-medium">GST Registered Business</span>
                  </div>
                </div>
              </div>

              <div className="p-2 space-y-1">
                <button
                  onClick={() => { handleQuickNav('clients'); setIsProfileOpen(false); }}
                  className="w-full text-left px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)] rounded-xl transition-colors flex items-center justify-between"
                >
                  <span>My Clients</span>
                  <ExternalLink size={12} className="text-[var(--text-subtle)]" />
                </button>
                <button
                  onClick={() => { handleQuickNav('invoices'); setIsProfileOpen(false); }}
                  className="w-full text-left px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)] rounded-xl transition-colors flex items-center justify-between"
                >
                  <span>GST Invoices & Payments</span>
                  <ExternalLink size={12} className="text-[var(--text-subtle)]" />
                </button>
                <div className="pt-2 border-t border-[var(--border-color)]">
                  <button
                    onClick={() => setIsProfileOpen(false)}
                    className="w-full text-left px-3 py-2 text-xs font-medium text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors flex items-center gap-2"
                  >
                    <LogOut size={13} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Global Search Modal */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-[var(--bg-modal)] rounded-2xl border border-[var(--border-color)] shadow-[var(--shadow-popover)] overflow-hidden animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center px-4 py-3 border-b border-[var(--border-color)] gap-3">
              <Search size={18} style={{ color: '#b8960c' }} />
              <input
                type="text"
                autoFocus
                placeholder="Search Mahivar INC. CRM — clients, invoices, finances..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-sm text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none"
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-1 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-3 max-h-72 overflow-y-auto space-y-1">
              <p className="text-[10px] font-semibold text-[var(--text-subtle)] uppercase tracking-widest px-2 mb-2">
                Quick Navigation — Mahivar INC. CRM
              </p>
              {[
                { id: 'dashboard', label: 'Dashboard — Business Metrics & Cash Flow' },
                { id: 'clients', label: 'Clients — TechVeda, DesignCraft, FinEdge & more' },
                { id: 'invoices', label: 'Invoices — GST Invoices & Billing' },
                { id: 'expenses', label: 'Finances — UPI, NEFT & Expense Tracker' },
              ]
                .filter((item) => item.label.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleQuickNav(item.id)}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-xs text-[var(--text-main)] hover:bg-[var(--bg-card-hover)] transition-colors flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-[var(--text-muted)] uppercase">Go →</span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
