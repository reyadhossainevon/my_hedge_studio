import React, { useState } from 'react';
import { X, Shield, Check, ExternalLink, Sparkles, Wallet } from 'lucide-react';

interface WalletConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConnectSuccess: (address: string) => void;
}

export const WalletConnectModal: React.FC<WalletConnectModalProps> = ({
  isOpen,
  onClose,
  onConnectSuccess,
}) => {
  const [connectingWallet, setConnectingWallet] = useState<string | null>(null);

  if (!isOpen) return null;

  const wallets = [
    { name: 'MetaMask', icon: '🦊', desc: 'Popular Ethereum browser extension' },
    { name: 'Phantom', icon: '👻', desc: 'Solana & multi-chain synthetic support' },
    { name: 'Coinbase Wallet', icon: '🔵', desc: 'Self-custody mobile and extension' },
    { name: 'WalletConnect', icon: '🔗', desc: 'Scan with 300+ mobile crypto wallets' },
    { name: 'Ledger Hardware', icon: '🔐', desc: 'Cold storage physical hardware vault' },
  ];

  const handleSelectWallet = (walletName: string) => {
    setConnectingWallet(walletName);
    setTimeout(() => {
      setConnectingWallet(null);
      // generate or use connected address
      const randomAddr = '0x71C3a987d6928e44FCb8A387015a93D6b79Bf3A9';
      onConnectSuccess(randomAddr);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md glass-panel rounded-2xl border border-white/10 shadow-2xl p-6 relative">
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-300 flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white">Connect Wallet</h3>
              <p className="text-[11px] text-slate-400 font-mono">Hedge Studio Secure Gateway</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-400 my-4 leading-relaxed">
          Connect your Web3 self-custody wallet to authorize non-custodial synthetic hedging contracts. Private keys never leave your custody.
        </p>

        <div className="space-y-2">
          {wallets.map((w) => (
            <button
              key={w.name}
              onClick={() => handleSelectWallet(w.name)}
              disabled={connectingWallet !== null}
              className="w-full p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-teal-500/30 flex items-center justify-between transition-all group text-left cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{w.icon}</span>
                <div>
                  <div className="text-sm font-semibold text-white group-hover:text-teal-300 transition-colors">
                    {w.name}
                  </div>
                  <div className="text-[11px] text-slate-400">{w.desc}</div>
                </div>
              </div>

              {connectingWallet === w.name ? (
                <div className="w-4 h-4 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <span className="text-xs text-slate-400 group-hover:text-teal-400 font-mono">Connect</span>
              )}
            </button>
          ))}
        </div>

        <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-center space-x-2 text-[11px] text-slate-400">
          <Shield className="w-3.5 h-3.5 text-teal-400" />
          <span>Non-Custodial • Verified Smart Contracts</span>
        </div>
      </div>
    </div>
  );
};
