import React from 'react';
import { X, BookOpen, Shield, Code, Cpu, Layers, ExternalLink, CheckCircle } from 'lucide-react';

interface DocsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DocsModal: React.FC<DocsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-3xl glass-panel rounded-2xl border border-white/10 shadow-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto relative">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 sticky top-0 bg-[#0F1420]/95 backdrop-blur-lg z-10">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-teal-500/20 text-teal-300 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-white">
                Hedge Studio Protocol Docs
              </h2>
              <p className="text-xs text-slate-400 font-mono">Architecture & Synthetic Risk Primer</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-slate-300 text-sm leading-relaxed">
          <section className="space-y-2">
            <h3 className="text-base font-bold font-heading text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-teal-400" />
              1. Non-Custodial Synthetic Hedging
            </h3>
            <p className="text-xs text-slate-400">
              Hedge Studio enables DeFi traders, DAO treasuries, and institutions to preserve synthetic asset values without selling underlying tokens or relinquishing custody. By locking margin in decentralized vaults, our automated delta-neutral algorithms counterbalance market downside with sub-second precision.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-base font-bold font-heading text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-purple-400" />
              2. Multi-Oracle Decentralized Settlement
            </h3>
            <p className="text-xs text-slate-400">
              All price feeds and settlement triggers rely on redundant Chainlink and Pyth Network oracle data streams. Flash crash anomalies and single-source oracle manipulation vectors are completely eliminated through programmatic cross-validation.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-base font-bold font-heading text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400" />
              3. Available Hedge Mechanisms
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                <div className="font-bold text-teal-300">Delta-Neutral Minting</div>
                <p className="text-[11px] text-slate-400">Mints programmatic short synthetics against your collateral to lock target dollar value.</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                <div className="font-bold text-purple-300">Synthetic Put Options</div>
                <p className="text-[11px] text-slate-400">Preserves upside rally potential while establishing a firm, unbreachable floor price.</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                <div className="font-bold text-emerald-300">Automated Dynamic Rebalance</div>
                <p className="text-[11px] text-slate-400">Adjusts leverage and hedge ratios dynamically as asset volatility shifts.</p>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                <div className="font-bold text-amber-300">Inverse Perpetual Pool</div>
                <p className="text-[11px] text-slate-400">Decentralized liquidity pools tailored for high-volatility tokenized commodities.</p>
              </div>
            </div>
          </section>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
            <span className="text-slate-400">Audited by OpenZeppelin & CertiK</span>
            <button
              onClick={onClose}
              className="gradient-btn px-4 py-2 text-xs font-semibold"
            >
              Got it, Close Docs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
