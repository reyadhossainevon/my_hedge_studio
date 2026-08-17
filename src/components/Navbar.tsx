import React from 'react';
import { Shield, ArrowRight, BookOpen, Layers } from 'lucide-react';
import { AppPage } from '../types';

interface NavbarProps {
  onNavigate: (page: AppPage) => void;
  onOpenDocs: () => void;
  onOpenWalletModal: () => void;
  isLoggedIn?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenDocs, onOpenWalletModal, isLoggedIn }) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#0A0E17]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <button
          id="nav-brand-btn"
          onClick={() => onNavigate('landing')}
          className="flex items-center space-x-3 text-left group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-purple-500 p-[1px] flex items-center justify-center shadow-[0_0_20px_rgba(45,212,191,0.3)] transition-transform group-hover:scale-105">
            <div className="w-full h-full bg-[#0A0E17] rounded-[11px] flex items-center justify-center">
              <Shield className="w-5 h-5 text-teal-300" />
            </div>
          </div>
          <div>
            <span className="font-heading text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              Hedge Studio
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase block -mt-1">
              Synthetic Web3 Hedging
            </span>
          </div>
        </button>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          <a
            href="#product"
            id="nav-link-product"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Product
          </a>
          <a
            href="#how-it-works"
            id="nav-link-how-it-works"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            How it Works
          </a>
          <a
            href="#who-its-for"
            id="nav-link-who-its-for"
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Solutions
          </a>
          <button
            id="nav-link-docs"
            onClick={onOpenDocs}
            className="text-sm font-medium text-slate-300 hover:text-teal-300 transition-colors flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4" />
            Docs
          </button>
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center space-x-3">
          {isLoggedIn ? (
            <button
              id="nav-enter-dashboard-btn"
              onClick={() => onNavigate('dashboard')}
              className="gradient-btn px-5 py-2.5 text-sm flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(45,212,191,0.25)]"
            >
              <Layers className="w-4 h-4" />
              <span>Go to Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <>
              <button
                id="nav-connect-wallet-btn"
                onClick={onOpenWalletModal}
                className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
              >
                Connect Wallet
              </button>
              <button
                id="nav-launch-app-btn"
                onClick={() => onNavigate('auth')}
                className="gradient-btn px-5 py-2.5 text-sm flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(45,212,191,0.25)]"
              >
                <span>Launch App</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
