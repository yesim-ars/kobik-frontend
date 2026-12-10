import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut, RotateCcw } from 'lucide-react';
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
  const { state, logout, resetPrototypeData } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] flex flex-col">
      {/* Top Header + Horizontal Tab Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#DCECE2] shadow-[0_1px_6px_rgba(20,48,32,0.04)]">
        {/* Brand, Role & Account Row */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Logo size="sm" showTagline />
            <span
              className="hidden sm:block h-6 w-px bg-[#DCECE2] shrink-0"
              aria-hidden="true"
            />
            <div className="flex items-center gap-1.5 min-w-0">
              <Badge variant="primary">{roleLabel}</Badge>
              <Badge variant="accent" className="hidden sm:inline-flex">
                Prototip
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {(subtitle || state.user) && (
              <div className="hidden md:flex flex-col items-end leading-tight max-w-[200px] mr-1">
                {subtitle && (
                  <p className="text-xs font-semibold text-[#1F2924] truncate max-w-full">
                    {subtitle}
                  </p>
                )}
                {state.user && (
                  <p className="text-[11px] text-[#5F6D66] truncate max-w-full">
                    {state.user.email}
                  </p>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                resetPrototypeData();
                navigate('/');
              }}
              title="Örnek Verileri Sıfırla"
              aria-label="Örnek Verileri Sıfırla"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#5F6D66] hover:bg-[#ECFDF3] hover:text-[#14532D] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Verileri Sıfırla</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              title="Çıkış Yap"
              aria-label="Çıkış Yap"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#B42318] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Çıkış Yap</span>
            </button>
          </div>
        </div>

        {/* Top Navigation Tab Bar */}
        <div className="border-t border-[#DCECE2] bg-[#FFFDF8]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav
              className="flex items-center gap-1.5 py-2 overflow-x-auto"
              aria-label="Ana menü"
            >
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#15803D] text-white shadow-xs'
                        : 'text-[#1F2924] hover:bg-[#ECFDF3] hover:text-[#15803D]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={isActive ? 'text-white' : 'text-[#5F6D66]'}
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                      {typeof item.badgeCount === 'number' &&
                        item.badgeCount > 0 && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-bold shrink-0 ${
                              isActive
                                ? 'bg-white text-[#15803D]'
                                : 'bg-[#ECFDF3] text-[#14532D] border border-[#BBE9CE]'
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
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-7">
        {children}
      </main>
    </div>
  );
};
