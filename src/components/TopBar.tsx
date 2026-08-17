import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Wallet, 
  Plus, 
  Check, 
  ExternalLink, 
  Sparkles, 
  ShieldCheck, 
  X,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { UserProfile } from '../types';

interface TopBarProps {
  user: UserProfile;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCreateHedgeClick: () => void;
  onOpenWalletModal: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  user,
  searchQuery,
  onSearchChange,
  onCreateHedgeClick,
  onOpenWalletModal,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [copied, setCopied] = useState(false);

  const notifications = [
    {
      id: 1,
      title: 'Automated Delta Rebalance Executed',
      desc: 'sSOL position rebalanced at $198.15 to maintain 70% target delta.',
      time: '12m ago',
      type: 'success',
    },
    {
      id: 2,
      title: 'Chainlink Price Oracle Updated',
      desc: 'Multi-feed deviation is nominal (0.01%) across all synthetic pairs.',
      time: '1h ago',
      type: 'info',
    },
    {
      id: 3,
      title: 'Protected Margin Threshold Safe',
      desc: 'sETH hedge buffer is currently at +34.8% above liquidation line.',
      time: '3h ago',
      type: 'warning',
    },
  ];

  const handleCopyWallet = () => {
    navigator.clipboard.writeText(user.walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="h-20 border-b border-white/5 bg-[#0A0E17]/80 backdrop-blur-xl px-4 sm:px-8 flex items-center justify-between sticky top-0 z-20">
      {/* Search Input */}
      <div className="flex-1 max-w-md relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          id="topbar-search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search synthetic assets (sETH, sBTC), position IDs..."
          className="w-full pl-10 pr-4 py-2.5 bg-white/[0.04] border border-white/10 rounded-xl text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-teal-400/50 focus:bg-white/[0.07] transition-all font-sans"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3 sm:space-x-4 ml-4">
        {/* Network & Live Status Indicator */}
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Arbitrum • Pyth Live</span>
        </div>

        {/* Wallet Balance & Address Chip */}
        <button
          id="topbar-wallet-chip"
          onClick={handleCopyWallet}
          title="Click to copy wallet address"
          className="flex items-center space-x-2.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.08] border border-white/10 hover:border-teal-500/30 transition-all text-xs font-medium cursor-pointer"
        >
          <div className="w-5 h-5 rounded-md bg-gradient-to-br from-teal-400/20 to-purple-500/20 flex items-center justify-center text-teal-300">
            <Wallet className="w-3.5 h-3.5" />
          </div>
          <span className="font-mono text-white font-semibold">$276,880.00</span>
          <span className="text-slate-400 font-mono hidden md:inline">
            {user.walletAddress.slice(0, 4)}...{user.walletAddress.slice(-4)}
          </span>
          {copied ? (
            <Check className="w-3.5 h-3.5 text-teal-400 ml-1" />
          ) : (
            <span className="text-[10px] text-teal-400 font-mono hidden lg:inline">COPY</span>
          )}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            id="topbar-notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
            className="w-10 h-10 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span className="w-2 h-2 rounded-full bg-teal-400 absolute top-2.5 right-2.5 ring-2 ring-[#0A0E17]"></span>
          </button>

          {/* Notifications Dropdown Drawer */}
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl glass-panel shadow-2xl p-4 z-50 border border-white/10 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-teal-400" />
                  <h4 className="text-sm font-semibold text-white">Protocol Alerts</h4>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300">
                  3 unread
                </span>
              </div>

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 transition-all text-left"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-200">{n.title}</p>
                      <span className="text-[10px] text-slate-400 font-mono whitespace-nowrap">
                        {n.time}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{n.desc}</p>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 mt-3 flex items-center justify-between">
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-teal-400 hover:text-teal-300 font-medium"
                >
                  Mark all as read
                </button>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Quick New Hedge CTA Button */}
        <button
          id="topbar-new-hedge-btn"
          onClick={onCreateHedgeClick}
          className="gradient-btn px-4 py-2 text-xs sm:text-sm font-semibold flex items-center gap-1.5 cursor-pointer shadow-[0_0_20px_rgba(45,212,191,0.25)]"
        >
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">New Hedge</span>
        </button>
      </div>
    </header>
  );
};
