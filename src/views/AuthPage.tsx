import React, { useState } from 'react';
import { 
  Shield, 
  Wallet, 
  ArrowRight, 
  Lock, 
  Mail, 
  User, 
  Sparkles, 
  Check, 
  ChevronLeft 
} from 'lucide-react';
import { AppPage } from '../types';

interface AuthPageProps {
  onSuccess: () => void;
  onNavigate: (page: AppPage) => void;
  onOpenWalletModal: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({
  onSuccess,
  onNavigate,
  onOpenWalletModal,
}) => {
  const [tab, setTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('alex.vance@hedgestudio.vault');
  const [password, setPassword] = useState('••••••••••••');
  const [fullName, setFullName] = useState('Alex Vance');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onSuccess();
    }, 700);
  };

  return (
    <div className="min-h-screen bg-[#0A0E17] flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-teal-500/30 selection:text-teal-200">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-teal-500/15 via-purple-500/15 to-transparent rounded-full blur-[100px] pointer-events-none" />

      {/* Top back button */}
      <button
        id="auth-back-to-home"
        onClick={() => onNavigate('landing')}
        className="absolute top-6 left-6 text-xs text-slate-400 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to Overview</span>
      </button>

      {/* Main Container */}
      <div className="w-full max-w-md relative z-10">
        {/* Title and Logo above the card */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-400 to-purple-600 p-[1px] shadow-[0_0_25px_rgba(45,212,191,0.3)] mb-3">
            <div className="w-full h-full bg-[#0A0E17] rounded-[15px] flex items-center justify-center">
              <Shield className="w-7 h-7 text-teal-300" />
            </div>
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-white">
            Hedge Studio
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Institutional Synthetic Risk Gateway
          </p>
        </div>

        {/* Centered Glass Card */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl backdrop-blur-2xl relative overflow-hidden">
          {/* Sign In / Sign Up Tab Toggle */}
          <div className="flex bg-white/[0.04] p-1 rounded-xl border border-white/5 mb-6">
            <button
              id="tab-signin-btn"
              type="button"
              onClick={() => setTab('signin')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                tab === 'signin'
                  ? 'bg-gradient-to-r from-teal-500 to-purple-600 text-white shadow-[0_0_15px_rgba(45,212,191,0.25)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              id="tab-signup-btn"
              type="button"
              onClick={() => setTab('signup')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                tab === 'signup'
                  ? 'bg-gradient-to-r from-teal-500 to-purple-600 text-white shadow-[0_0_15px_rgba(45,212,191,0.25)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Primary Connect Wallet Button */}
          <button
            id="auth-connect-wallet-btn"
            type="button"
            onClick={onOpenWalletModal}
            className="w-full py-3 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 hover:border-teal-500/40 text-sm font-semibold text-white flex items-center justify-center gap-2.5 transition-all shadow-[0_0_15px_rgba(45,212,191,0.1)] cursor-pointer group"
          >
            <Wallet className="w-4 h-4 text-teal-400 group-hover:scale-110 transition-transform" />
            <span>Connect Web3 Wallet</span>
          </button>

          {/* Divider */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <span className="relative px-3 text-[11px] font-mono uppercase bg-[#0F1420] text-slate-400">
              or continue with
            </span>
          </div>

          {/* Email & Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 font-mono uppercase mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Vance"
                    className="w-full pl-10 pr-4 py-2.5 bg-white/[0.04] border border-white/10 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-300 font-mono uppercase mb-1.5">
                Work / Vault Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.vance@hedgestudio.vault"
                  className="w-full pl-10 pr-4 py-2.5 bg-white/[0.04] border border-white/10 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300 font-mono uppercase">
                  Password
                </label>
                {tab === 'signin' && (
                  <span className="text-[11px] text-teal-400 hover:underline cursor-pointer">
                    Forgot?
                  </span>
                )}
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-white/[0.04] border border-white/10 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-teal-400 font-mono"
                />
              </div>
            </div>

            <button
              id="auth-submit-btn"
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 gradient-btn py-3 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(45,212,191,0.25)] disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#0A0E17] border-t-transparent rounded-full animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>{tab === 'signin' ? 'Sign In to Hedge Studio' : 'Create Hedge Studio Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer Text */}
          <div className="mt-6 pt-4 border-t border-white/5 text-center text-[11px] text-slate-400 leading-relaxed">
            By proceeding, you accept the{' '}
            <span className="text-slate-300 hover:text-teal-300 cursor-pointer underline">Terms of Service</span> and{' '}
            <span className="text-slate-300 hover:text-teal-300 cursor-pointer underline">Privacy Policy</span> of Hedge Studio.
          </div>
        </div>
      </div>
    </div>
  );
};
