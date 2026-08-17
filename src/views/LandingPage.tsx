import React, { useState } from 'react';
import { 
  Shield, 
  ArrowRight, 
  BookOpen, 
  Sparkles, 
  Zap, 
  Building2, 
  Layers, 
  CheckCircle2, 
  TrendingUp, 
  Activity, 
  Lock, 
  ArrowUpRight,
  Sliders,
  Cpu
} from 'lucide-react';
import { AppPage } from '../types';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WHO_ITS_FOR_CARDS, HOW_IT_WORKS_STEPS, SYNTHETIC_ASSETS } from '../data/mockData';

interface LandingPageProps {
  onNavigate: (page: AppPage) => void;
  onOpenDocs: () => void;
  onOpenWalletModal: () => void;
  isLoggedIn?: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  onOpenDocs,
  onOpenWalletModal,
  isLoggedIn,
}) => {
  const [simulatedAsset, setSimulatedAsset] = useState('sETH');
  const [simulatedRatio, setSimulatedRatio] = useState(85);
  const [simulatedCapital, setSimulatedCapital] = useState(50000);

  const selectedAssetData = SYNTHETIC_ASSETS.find((a) => a.symbol === simulatedAsset) || SYNTHETIC_ASSETS[0];
  const protectedVal = simulatedCapital * (simulatedRatio / 100);

  return (
    <div className="min-h-screen bg-[#0A0E17] text-slate-100 flex flex-col selection:bg-teal-500/30 selection:text-teal-200">
      {/* Navbar */}
      <Navbar
        onNavigate={onNavigate}
        onOpenDocs={onOpenDocs}
        onOpenWalletModal={onOpenWalletModal}
        isLoggedIn={isLoggedIn}
      />

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
        {/* Background glow flares */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-teal-500/20 via-purple-500/15 to-transparent rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute top-10 left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-[90px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/10 rounded-full blur-[90px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Tag badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md mb-8 shadow-[0_0_20px_rgba(45,212,191,0.15)]">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
            <span className="text-xs font-mono font-medium text-teal-300">
              Next-Gen Non-Custodial Synthetic Risk Protocol
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.1]">
            Hedge Synthetic Crypto Assets{' '}
            <span className="gradient-text block mt-1 sm:mt-2">
              Without Losing Custody.
            </span>
          </h1>

          {/* Subheadline explaining the problem */}
          <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            Traditional hedging forces you to sell native tokens, bridge to centralized exchanges, or risk liquidation. <strong className="text-white font-semibold">Hedge Studio</strong> lets you lock in capital floors and execute automated delta-neutral vaults directly from your Web3 wallet.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="hero-launch-studio-btn"
              onClick={() => onNavigate('auth')}
              className="w-full sm:w-auto gradient-btn px-8 py-4 text-base font-semibold flex items-center justify-center gap-2.5 shadow-[0_0_30px_rgba(45,212,191,0.35)] cursor-pointer"
            >
              <Zap className="w-5 h-5" />
              <span>Launch Studio</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              id="hero-view-docs-btn"
              onClick={onOpenDocs}
              className="w-full sm:w-auto px-7 py-4 text-base font-semibold text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-teal-500/30 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-5 h-5 text-teal-300" />
              <span>View Docs</span>
            </button>
          </div>

          {/* Interactive Live Mini Simulator Preview Card */}
          <div className="mt-16 max-w-4xl mx-auto glass-card p-6 sm:p-8 text-left relative overflow-hidden border border-white/10 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-300">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    Live Interactive Hedge Simulator
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    Test portfolio downside lock before deploying on-chain
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  ● Pyth Oracle Synced
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              {/* Inputs */}
              <div className="lg:col-span-2 space-y-5">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-2">
                    Select Synthetic Asset:
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {SYNTHETIC_ASSETS.map((asset) => (
                      <button
                        key={asset.symbol}
                        onClick={() => setSimulatedAsset(asset.symbol)}
                        className={`p-2 rounded-xl text-center border text-xs transition-all ${
                          simulatedAsset === asset.symbol
                            ? 'bg-teal-500/20 border-teal-400 text-white font-bold shadow-[0_0_12px_rgba(45,212,191,0.2)]'
                            : 'bg-white/[0.02] border-white/10 text-slate-400 hover:text-white'
                        }`}
                      >
                        {asset.symbol}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                      Collateral Allocation:
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-xs">$</span>
                      <input
                        type="number"
                        value={simulatedCapital}
                        onChange={(e) => setSimulatedCapital(Number(e.target.value))}
                        className="w-full pl-7 pr-3 py-2 bg-white/[0.04] border border-white/10 rounded-xl text-sm font-mono text-white focus:outline-none focus:border-teal-400"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-xs font-mono uppercase text-slate-400">
                        Hedge Ratio: <strong className="text-teal-300">{simulatedRatio}%</strong>
                      </label>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      step="5"
                      value={simulatedRatio}
                      onChange={(e) => setSimulatedRatio(Number(e.target.value))}
                      className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal-400 mt-2"
                    />
                  </div>
                </div>
              </div>

              {/* Live Preview Card */}
              <div className="p-4 rounded-xl bg-gradient-to-br from-teal-500/10 via-purple-500/5 to-transparent border border-teal-500/20 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-[11px] font-mono text-teal-300 uppercase font-semibold">
                    Simulated Protection
                  </div>
                  <div className="text-2xl font-bold font-mono text-white mt-1">
                    ${protectedVal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    Floor locked at <strong className="text-white">${(selectedAssetData.syntheticPrice * 0.98).toFixed(2)}</strong>
                  </div>
                </div>

                <div className="space-y-1.5 text-[11px] font-mono text-slate-400 pt-2 border-t border-white/10">
                  <div className="flex justify-between">
                    <span>Drawdown Max:</span>
                    <span className="text-emerald-400">{(100 - simulatedRatio).toFixed(0)}% exposure</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Custody State:</span>
                    <span className="text-teal-300">100% Self-Custodial</span>
                  </div>
                </div>

                <button
                  onClick={() => onNavigate('auth')}
                  className="w-full py-2 text-xs font-bold gradient-btn flex items-center justify-center gap-1.5"
                >
                  <span>Mint This Hedge</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Protocol Metrics Strip */}
      <section className="border-y border-white/5 bg-[#0F1420]/40 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="font-heading text-2xl sm:text-3xl font-bold text-white font-mono">$1.84B+</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider font-mono mt-1">Total Hedged Volume</div>
          </div>
          <div>
            <div className="font-heading text-2xl sm:text-3xl font-bold text-teal-300 font-mono">100%</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider font-mono mt-1">Self-Custodial Architecture</div>
          </div>
          <div>
            <div className="font-heading text-2xl sm:text-3xl font-bold text-white font-mono">&lt; 400ms</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider font-mono mt-1">Oracle Settlement Latency</div>
          </div>
          <div>
            <div className="font-heading text-2xl sm:text-3xl font-bold text-purple-300 font-mono">0</div>
            <div className="text-xs text-slate-400 uppercase tracking-wider font-mono mt-1">Custodial Exploits</div>
          </div>
        </div>
      </section>

      {/* "Who it's for" Section */}
      <section id="who-its-for" className="py-20 md:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-teal-400 font-semibold">
              Tailored Risk Architectures
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-2">
              Who Hedge Studio Is Built For
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Purpose-built tools for capital preservation across every layer of the decentralized economy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHO_ITS_FOR_CARDS.map((card, idx) => (
              <div
                key={card.title}
                className="glass-card-interactive p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-teal-500/10 text-teal-300 border border-teal-500/20">
                      {card.badge}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-center text-slate-300 group-hover:text-teal-300 transition-colors">
                      {idx === 0 ? (
                        <Zap className="w-5 h-5" />
                      ) : idx === 1 ? (
                        <Shield className="w-5 h-5" />
                      ) : (
                        <Building2 className="w-5 h-5" />
                      )}
                    </div>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-white">
                    {card.title}
                  </h3>
                  <div className="text-xs font-mono text-teal-400 mt-1 mb-3">
                    {card.subtitle}
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 space-y-2.5">
                  {card.metrics.map((metric) => (
                    <div key={metric} className="flex items-center space-x-2 text-xs text-slate-300 font-mono">
                      <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                      <span>{metric}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* "How it Works" Section */}
      <section id="how-it-works" className="py-20 md:py-28 bg-[#0F1420]/30 border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-teal-400 font-semibold">
              Execution Architecture
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mt-2">
              How Hedge Studio Works
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Four streamlined steps from wallet connection to cryptographic oracle-settled protection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {HOW_IT_WORKS_STEPS.map((step, idx) => (
              <div
                key={step.step}
                className="glass-card p-6 relative flex flex-col justify-between group hover:border-teal-400/40 transition-all"
              >
                <div>
                  <div className="font-mono text-3xl font-bold gradient-text mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-teal-400/80">
                  <span>Phase {step.step}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-teal-500/30 text-center relative overflow-hidden shadow-[0_0_50px_rgba(45,212,191,0.15)]">
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight">
                Ready to Secure Your Synthetic Positions?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Join institutional funds, DAO treasuries, and leading DeFi traders executing delta-neutral risk control on <strong className="text-teal-300">Hedge Studio</strong>.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  id="bottom-cta-launch-btn"
                  onClick={() => onNavigate('auth')}
                  className="w-full sm:w-auto gradient-btn px-8 py-3.5 text-sm sm:text-base font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_25px_rgba(45,212,191,0.3)]"
                >
                  <Zap className="w-4 h-4" />
                  <span>Launch Hedge Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onOpenDocs}
                  className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
                >
                  Read Architecture Whitepaper
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer onNavigate={onNavigate} onOpenDocs={onOpenDocs} />
    </div>
  );
};
