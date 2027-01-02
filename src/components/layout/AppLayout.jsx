import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, CalendarDays, Truck, Package, BarChart3, Bell, LogOut, CheckCheck, Menu, X } from 'lucide-react';
import { useCateringStore } from '../../store/useCateringStore';
import { ToastContainer } from '../ui/ToastContainer';

const NAV_TABS = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Diet Patient List', path: '/diet-patients', icon: Users },
  { label: 'Meal Scheduling', path: '/meal-scheduling', icon: CalendarDays },
  { label: 'Meal Distribution', path: '/meal-distribution', icon: Truck },
  { label: 'Kitchen Inventory', path: '/kitchen-inventory', icon: Package },
  { label: 'Reports', path: '/reports', icon: BarChart3 },
];

const ROLES = ['Admin', 'Dietitian', 'Kitchen Staff', 'Ward Nurse'];

export const AppLayout = ({ children }) => {
  const { notifications, markNotificationRead, markAllNotificationsRead, currentRole, setRole, addToast } =
    useCateringStore();
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showDownHeader, setShowDownHeader] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY <= 80) {
        setShowDownHeader(false);
      } else if (currentY > lastScrollY.current) {
        // Scrolling down -> show down header, hide upper header
        setShowDownHeader(true);
      } else if (currentY < lastScrollY.current) {
        // Scrolling up -> show upper header, hide down header
        setShowDownHeader(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const isTabActive = (path) =>
    location.pathname === path || location.pathname.startsWith(`${path}/`);

  const renderPillNav = (compact = false) => (
    <nav
      aria-label="Primary Navigation"
      className="flex items-center gap-1 bg-white border border-[#EEF0F4] shadow-pill rounded-full px-2 py-1.5"
    >
      {NAV_TABS.map((tab) => {
        const Icon = tab.icon;
        const active = isTabActive(tab.path);
        return (
          <NavLink
            key={tab.path}
            to={tab.path}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
              active
                ? 'bg-[#EBF3FE] text-[#0B63F6] font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            {!compact && <span>{tab.label}</span>}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB]">
      {/* Mobile-only 3-line Header (hidden on tablet/desktop) */}
      <div className="no-print md:hidden sticky top-0 z-40 bg-[#F8F9FB]/95 backdrop-blur-md border-b border-[#EEF0F4]">
        <div className="px-4 h-14 flex items-center justify-between">
          <NavLink to="/dashboard" className="flex flex-col items-center shrink-0">
            <div className="h-7 overflow-hidden">
              <img
                src="/bloomlife-logo.png"
                alt="BloomLife Hospital"
                className="h-9 w-auto object-cover object-top"
              />
            </div>
            <span className="text-[8px] font-semibold tracking-[0.24em] text-[#3B4E6B] uppercase -mt-0.5">
              CATERING PORTAL
            </span>
          </NavLink>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="p-2 rounded-lg bg-white border border-[#EEF0F4] text-slate-700 hover:bg-slate-50 active:scale-95 transition"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#EEF0F4] bg-white px-4 py-3 space-y-3 shadow-lg">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = isTabActive(tab.path);
                return (
                  <NavLink
                    key={tab.path}
                    to={tab.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#EBF3FE] text-[#0B63F6] font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </NavLink>
                );
              })}
            </nav>

            <div className="pt-2 border-t border-[#EEF0F4] flex items-center justify-between gap-2">
              <select
                aria-label="Select Role"
                value={currentRole}
                onChange={(e) => {
                  setRole(e.target.value);
                  addToast('info', `Switched role to ${e.target.value}`);
                }}
                className="flex-1 text-xs font-medium bg-slate-50 border border-[#EEF0F4] rounded-lg px-3 py-2 text-slate-700"
              >
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  addToast('info', 'Logged out of BloomLife Catering (Demo)');
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#EEF0F4] text-xs font-medium text-[#D92D20] hover:bg-rose-50"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Top Bar (Tablet & Desktop - hidden on mobile) */}
      <header
        className={`no-print hidden md:block sticky top-0 z-40 bg-[#F8F9FB]/90 backdrop-blur-md border-b border-[#EEF0F4] transition-transform duration-300 ${
          showDownHeader ? '-translate-y-full pointer-events-none' : 'translate-y-0'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Left: Logo */}
          <NavLink to="/dashboard" className="flex flex-col items-center shrink-0">
            <div className="h-8 overflow-hidden">
              <img
                src="/bloomlife-logo.png"
                alt="BloomLife Hospital"
                className="h-10 w-auto object-cover object-top"
              />
            </div>
            <span className="text-[9px] font-semibold tracking-[0.26em] text-[#3B4E6B] uppercase -mt-0.5">
              CATERING PORTAL
            </span>
          </NavLink>

          {/* Center: Floating Pill Nav (Desktop) */}
          <div className="hidden lg:flex items-center justify-center">{renderPillNav()}</div>

          {/* Right: Role Selector, Notification Bell, Logout */}
          <div className="flex items-center gap-2.5">
            <select
              aria-label="Select Role"
              value={currentRole}
              onChange={(e) => {
                setRole(e.target.value);
                addToast('info', `Switched role to ${e.target.value}`);
              }}
              className="hidden sm:block text-xs font-medium bg-white border border-[#EEF0F4] rounded-full px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0B63F6]/20"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifications"
                className="relative p-2 rounded-full bg-white border border-[#EEF0F4] text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D92D20] ring-2 ring-white" />
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-[12px] border border-[#EEF0F4] shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#EEF0F4] flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-900">
                      Notifications ({unreadCount} unread)
                    </span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-medium text-[#0B63F6] hover:underline flex items-center gap-1"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-[#EEF0F4]">
                    {notifications.length === 0 ? (
                      <p className="p-4 text-xs text-slate-500 text-center">No notifications</p>
                    ) : (
                      notifications.map((n) => (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => markNotificationRead(n.id)}
                          className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors ${
                            !n.read ? 'bg-[#EBF3FE]/40' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-900">{n.title}</span>
                            <span className="text-[10px] text-slate-400">{n.timestamp}</span>
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5 line-clamp-2">{n.message}</p>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Logout */}
            <button
              type="button"
              onClick={() => addToast('info', 'Logged out of BloomLife Catering (Demo)')}
              aria-label="Logout"
              className="p-2 rounded-full bg-white border border-[#EEF0F4] text-slate-600 hover:text-[#D92D20] hover:bg-rose-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-4 md:py-6 md:pb-24">
        <Outlet />
        {children}
      </main>

      {/* Sticky Bottom Pill Nav (Desktop - shown only when scrolling down) */}
      <div
        className={`no-print hidden lg:flex fixed bottom-4 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${
          showDownHeader
            ? 'translate-y-0 opacity-100'
            : 'translate-y-16 opacity-0 pointer-events-none'
        }`}
      >
        {renderPillNav()}
      </div>

      <ToastContainer />
    </div>
  );
};
