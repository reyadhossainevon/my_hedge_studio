import React from 'react';
import { 
  Shield, 
  LayoutDashboard, 
  PlusCircle, 
  TrendingUp, 
  History, 
  Settings, 
  User, 
  CheckCircle2, 
  ChevronRight,
  LogOut,
  Sliders
} from 'lucide-react';
import { AppPage, UserProfile } from '../types';

interface SidebarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  user: UserProfile;
  onSignOut: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  user,
  onSignOut,
}) => {
  const navItems = [
    { id: 'dashboard' as AppPage, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'create-hedge' as AppPage, label: 'Create Hedge', icon: PlusCircle, highlight: true },
    { id: 'markets' as AppPage, label: 'Markets', icon: TrendingUp },
    { id: 'transactions' as AppPage, label: 'Transactions', icon: History },
    { id: 'profile' as AppPage, label: 'Profile & Settings', icon: Sliders },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-[#0F1420]/90 backdrop-blur-2xl border-r border-white/5 h-screen sticky top-0 shrink-0 z-30 justify-between">
        <div className="p-6 space-y-6">
          {/* Top Logo & Name */}
          <button
            id="sidebar-logo-btn"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center space-x-3 text-left w-full group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-purple-500 p-[1px] flex items-center justify-center shadow-[0_0_15px_rgba(45,212,191,0.25)] transition-transform group-hover:scale-105">
              <div className="w-full h-full bg-[#0A0E17] rounded-[11px] flex items-center justify-center">
                <Shield className="w-4 h-4 text-teal-300" />
              </div>
            </div>
            <div>
              <span className="font-heading text-lg font-bold tracking-tight text-white block">
                Hedge Studio
              </span>
              <span className="text-[10px] text-teal-400 font-mono tracking-wider uppercase block">
                v2.4 • Mainnet
              </span>
            </div>
          </button>

          {/* Navigation Links */}
          <nav className="space-y-1.5 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`sidebar-nav-${item.id}`}
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-teal-500/15 to-purple-500/15 text-white border border-teal-500/30 shadow-[0_0_15px_rgba(45,212,191,0.1)]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
                  } ${item.highlight && !isActive ? 'text-teal-300' : ''}`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-teal-300' : item.highlight ? 'text-teal-400' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.highlight && (
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-teal-400/20 text-teal-300 border border-teal-400/30">
                      New
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Card Pinned at Bottom */}
        <div className="p-4 border-t border-white/5 space-y-3">
          <button
            id="sidebar-user-card-btn"
            onClick={() => onNavigate('profile')}
            className={`w-full p-3 rounded-xl glass-card-interactive flex items-center justify-between text-left transition-all group ${
              currentPage === 'profile' ? 'border-teal-400/40 bg-white/10' : ''
            }`}
          >
            <div className="flex items-center space-x-3 truncate">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-purple-600 p-[1px] flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-[#0A0E17] flex items-center justify-center text-xs font-bold text-white font-mono">
                    AV
                  </div>
                </div>
                {user.kycVerified && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 bg-[#0A0E17] rounded-full absolute -bottom-0.5 -right-0.5" />
                )}
              </div>
              <div className="truncate">
                <p className="text-sm font-semibold text-white group-hover:text-teal-300 transition-colors truncate">
                  {user.fullName}
                </p>
                <p className="text-xs text-slate-400 font-mono truncate">
                  {user.walletAddress.slice(0, 6)}...{user.walletAddress.slice(-4)}
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
          </button>

          <button
            id="sidebar-signout-btn"
            onClick={onSignOut}
            className="w-full py-2 px-3 text-xs text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors flex items-center justify-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Tab Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0F1420]/95 backdrop-blur-xl border-t border-white/10 px-2 py-2 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              id={`mobile-nav-${item.id}`}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all ${
                isActive ? 'text-teal-300' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] mt-1 font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};
