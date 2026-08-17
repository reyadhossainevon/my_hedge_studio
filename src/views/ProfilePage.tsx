import React, { useState } from 'react';
import { 
  User, 
  Copy, 
  Check, 
  CheckCircle2, 
  ShieldCheck, 
  Lock, 
  LogOut, 
  Sparkles, 
  Camera, 
  DollarSign, 
  Activity, 
  Bell, 
  RefreshCw,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { UserProfile, AppPage } from '../types';

interface ProfilePageProps {
  user: UserProfile;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  onSignOut: () => void;
  onNavigate: (page: AppPage) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  user,
  onUpdateUser,
  onSignOut,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);
  const [twoFactor, setTwoFactor] = useState(user.twoFactorEnabled);
  const [currency, setCurrency] = useState(user.preferredCurrency);
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const handleCopyWallet = () => {
    navigator.clipboard.writeText(user.walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggle2FA = () => {
    const nextVal = !twoFactor;
    setTwoFactor(nextVal);
    onUpdateUser({ twoFactorEnabled: nextVal });
  };

  const handleCurrencyChange = (newCurr: any) => {
    setCurrency(newCurr);
    onUpdateUser({ preferredCurrency: newCurr });
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      fullName,
      email,
      twoFactorEnabled: twoFactor,
      preferredCurrency: currency,
    });
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      {/* Header with Avatar, Name, Truncated Wallet, KYC Badge */}
      <div className="glass-card p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-teal-500/10 via-purple-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
          {/* Avatar with Edit Icon */}
          <div className="relative group cursor-pointer">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-400 via-purple-500 to-teal-300 p-[2px] shadow-[0_0_25px_rgba(45,212,191,0.3)]">
              <div className="w-full h-full rounded-full bg-[#0A0E17] flex items-center justify-center text-2xl font-bold font-mono text-white">
                AV
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#0F1420] border border-teal-500/40 text-teal-300 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Camera className="w-4 h-4" />
            </div>
          </div>

          {/* User Info & Badges */}
          <div className="text-center sm:text-left flex-1 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {user.fullName}
              </h2>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                {user.kycVerified && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-teal-500/15 text-teal-300 border border-teal-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                    KYC Verified
                  </span>
                )}
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-medium bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  {user.accountType}
                </span>
              </div>
            </div>

            {/* Truncated Wallet with Copy Icon */}
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-slate-400 font-mono">
              <span className="text-slate-300">Connected Wallet:</span>
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-slate-200">
                {user.walletAddress.slice(0, 6)}...{user.walletAddress.slice(-4)}
              </span>
              <button
                id="profile-copy-wallet-btn"
                onClick={handleCopyWallet}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-teal-400 hover:text-teal-300 transition-colors"
                title="Copy full wallet address"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-teal-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Small Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 space-y-1">
          <span className="text-xs font-mono uppercase text-slate-400">Total Hedges Created</span>
          <div className="text-2xl font-bold font-mono text-white">
            {user.totalHedgesCreated} Positions
          </div>
          <p className="text-[11px] text-teal-400">Across 6 Synthetic Asset Pools</p>
        </div>

        <div className="glass-card p-5 space-y-1">
          <span className="text-xs font-mono uppercase text-slate-400">Total Volume Hedged</span>
          <div className="text-2xl font-bold font-mono text-white">
            ${user.totalVolumeHedged.toLocaleString()}
          </div>
          <p className="text-[11px] text-emerald-400">Cumulative on-chain protection</p>
        </div>

        <div className="glass-card p-5 space-y-1">
          <span className="text-xs font-mono uppercase text-slate-400">Institutional Risk Tier</span>
          <div className="text-2xl font-bold font-mono text-teal-300">
            {user.riskTier}
          </div>
          <p className="text-[11px] text-slate-400">Lowest collateral fee bracket</p>
        </div>
      </div>

      {/* Details Card */}
      <div className="glass-card p-6 sm:p-8">
        <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-6">
          <div>
            <h3 className="font-heading text-lg font-bold text-white">
              Account & Security Details
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Manage your personal settings and cryptographic authorization
            </p>
          </div>
          {savedFeedback && (
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1">
              <Check className="w-3 h-3" /> Saved!
            </span>
          )}
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 font-mono uppercase mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/[0.04] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-teal-400"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 font-mono uppercase mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/[0.04] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-teal-400"
              />
            </div>

            {/* Account Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 font-mono uppercase mb-2">
                Account Type
              </label>
              <input
                type="text"
                disabled
                value={user.accountType}
                className="w-full px-4 py-2.5 bg-white/[0.02] border border-white/5 rounded-xl text-sm text-slate-400 cursor-not-allowed font-mono"
              />
            </div>

            {/* Member Since */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 font-mono uppercase mb-2">
                Member Since
              </label>
              <input
                type="text"
                disabled
                value={user.memberSince}
                className="w-full px-4 py-2.5 bg-white/[0.02] border border-white/5 rounded-xl text-sm text-slate-400 cursor-not-allowed font-mono"
              />
            </div>

            {/* Connected Wallet (Full) */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-300 font-mono uppercase mb-2">
                Connected Web3 Wallet Address
              </label>
              <input
                type="text"
                disabled
                value={user.walletAddress}
                className="w-full px-4 py-2.5 bg-white/[0.02] border border-white/5 rounded-xl text-xs font-mono text-slate-300 cursor-not-allowed"
              />
            </div>

            {/* Preferred Currency Dropdown */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 font-mono uppercase mb-2">
                Preferred Display Currency
              </label>
              <select
                value={currency}
                onChange={(e) => handleCurrencyChange(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#0F1420] border border-white/10 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-teal-400"
              >
                <option value="USD">USD ($) - US Dollar</option>
                <option value="EUR">EUR (€) - Euro</option>
                <option value="GBP">GBP (£) - British Pound</option>
                <option value="JPY">JPY (¥) - Japanese Yen</option>
                <option value="CHF">CHF (Fr) - Swiss Franc</option>
              </select>
            </div>

            {/* Two-Factor Authentication Toggle */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 font-mono uppercase mb-2">
                Two-Factor Authentication (2FA)
              </label>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="flex items-center space-x-2.5">
                  <Lock className="w-4 h-4 text-teal-400" />
                  <span className="text-xs text-slate-200">
                    {twoFactor ? 'Hardware / TOTP Enabled' : 'Disabled'}
                  </span>
                </div>
                <button
                  type="button"
                  id="toggle-2fa-btn"
                  onClick={handleToggle2FA}
                  className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                    twoFactor ? 'bg-teal-500' : 'bg-slate-700'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                      twoFactor ? 'right-1' : 'left-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              id="save-profile-btn"
              className="gradient-btn px-6 py-2.5 text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(45,212,191,0.25)]"
            >
              <span>Save Profile Preferences</span>
            </button>
          </div>
        </form>
      </div>

      {/* Visually separated bordered section: Red outline "Sign Out" button */}
      <div className="p-6 rounded-2xl border border-red-500/20 bg-red-500/[0.02] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-heading text-base font-bold text-white">
            Session & Authentication
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Disconnect your current wallet session and return to the Hedge Studio landing page.
          </p>
        </div>

        <button
          id="profile-sign-out-btn"
          onClick={onSignOut}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-red-500/50 hover:bg-red-500/10 text-red-400 hover:text-red-300 font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(248,113,113,0.1)]"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
};
