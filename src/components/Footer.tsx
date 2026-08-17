import React from 'react';
import { Shield, Sparkles } from 'lucide-react';
import { AppPage } from '../types';

interface FooterProps {
  onNavigate?: (page: AppPage) => void;
  onOpenDocs?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDocs }) => {
  return (
    <footer className="border-t border-white/5 bg-[#0F1420]/60 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-purple-500 p-[1px] flex items-center justify-center">
                <div className="w-full h-full bg-[#0A0E17] rounded-[7px] flex items-center justify-center">
                  <Shield className="w-4 h-4 text-teal-300" />
                </div>
              </div>
              <span className="font-heading text-lg font-bold text-white tracking-tight">
                Hedge Studio
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              The next-generation non-custodial risk mitigation layer for synthetic crypto assets. Protect token value, maintain delta-neutral yield, and eliminate market downside without losing asset ownership.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-teal-500/10 text-teal-300 border border-teal-500/20">
                <Sparkles className="w-3 h-3 text-teal-400" />
                100% Non-Custodial Smart Contracts
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4 font-mono">
              Synthetics & Markets
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  onClick={() => onNavigate?.('markets')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Synthetic Ethereum (sETH)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('markets')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Synthetic Bitcoin (sBTC)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('markets')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Synthetic Solana (sSOL)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('markets')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Synthetic Commodities (sGOLD)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4 font-mono">
              Resources & Protocol
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  onClick={onOpenDocs}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Documentation & Architecture
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenDocs}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Multi-Oracle Settlement
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenDocs}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Smart Contract Audits
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate?.('auth')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Studio Access
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Hedge Studio. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <span className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer">
              Terms of Protocol
            </span>
            <span className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer">
              Security Disclosures
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
