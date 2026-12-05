import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  LogOut,
  Menu,
  RotateCcw,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../ui/Logo';
import { Badge } from '../ui/Badge';

export interface NavItem {
  to: string;
  label: string;
  icon: React.ReactNode;
  badgeCount?: number;
}

interface DashboardLayoutProps {
  roleLabel: string;
  subtitle?: string;
  navItems: NavItem[];
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  roleLabel,
  subtitle,
  navItems,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { state, logout, resetPrototypeData } = useApp();
  const navigate = useNavigate();

  const handleSwitchRole = () => {
    setMobileMenuOpen(false);
    navigate('/rol-secimi');
  };

  const handleLogout = () => {
    setMobileMenuOpen(false);
    logout();
    navigate('/');
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-5 h-16 flex items-center justify-between border-b border-[#E7E2F0]">
        <Logo size="sm" showTagline />
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-[#85818D] hover:bg-[#EEE8FA] cursor-pointer"
          aria-label="Menüyü kapat"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-4 py-3.5 border-b border-[#E7E2F0] bg-[#FFFDF8]">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="violet">{roleLabel}</Badge>
          <Badge variant="pink">Prototip</Badge>
        </div>
        {subtitle && (
          <p className="text-xs font-semibold text-[#292633] mt-2 truncate">
            {subtitle}
          </p>
        )}
        {state.user && (
          <p className="text-[11px] text-[#85818D] truncate mt-0.5">
            {state.user.email}
          </p>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Ana menü">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) =>
              `flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                isActive
                  ? 'bg-[#6C4AB6] text-white'
                  : 'text-[#292633] hover:bg-[#EEE8FA] hover:text-[#6C4AB6]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={
                      isActive ? 'text-white' : 'text-[#85818D]'
                    }
                  >
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.badgeCount === 'number' && item.badgeCount > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${
                      isActive
                        ? 'bg-[#F4A6C1] text-[#292633]'
                        : 'bg-[#FDF0F5] text-[#9E3D63] border border-[#F4A6C1]'
                    }`}
                  >
                    {item.badgeCount}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-[#E7E2F0] space-y-1.5 bg-[#FFFDF8]">
        <button
          type="button"
          onClick={handleSwitchRole}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#292633] hover:bg-[#EEE8FA] hover:text-[#6C4AB6] transition-colors cursor-pointer"
        >
          <ArrowLeftRight className="w-4 h-4 text-[#85818D]" />
          Rol Değiştir
        </button>
        <button
          type="button"
          onClick={() => {
            resetPrototypeData();
            navigate('/');
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#85818D] hover:bg-[#EEE8FA] hover:text-[#292633] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Örnek Verileri Sıfırla
        </button>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#B5384B] hover:bg-[#FDEEEF] transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Çıkış Yap
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFFDF8] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-white border-r border-[#E7E2F0] sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#292633]/40 flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] bg-white h-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Top Bar */}
        <header className="lg:hidden sticky top-0 z-30 h-14 bg-white border-b border-[#E7E2F0] px-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Menüyü aç"
              className="p-2 -ml-2 rounded-lg text-[#292633] hover:bg-[#EEE8FA] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Logo size="sm" />
          </div>
          <Badge variant="violet">{roleLabel}</Badge>
        </header>

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
          {children}
        </main>
      </div>
    </div>
  );
};
