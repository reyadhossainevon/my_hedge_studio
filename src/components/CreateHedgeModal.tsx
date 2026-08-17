import React, { useState } from 'react';
import { 
  X, 
  Shield, 
  Sparkles, 
  Check, 
  Info, 
  ArrowRight, 
  Zap, 
  Lock, 
  Sliders,
  DollarSign
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SyntheticAsset, HedgeMechanism, HedgePosition } from '../types';
import { SYNTHETIC_ASSETS } from '../data/mockData';

interface CreateHedgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onHedgeCreated: (newPosition: HedgePosition) => void;
  preselectedAsset?: string;
}

export const CreateHedgeModal: React.FC<CreateHedgeModalProps> = ({
  isOpen,
  onClose,
  onHedgeCreated,
  preselectedAsset,
}) => {
  const [selectedSymbol, setSelectedSymbol] = useState<string>(preselectedAsset || 'sETH');
  const [collateralAmount, setCollateralAmount] = useState<string>('25000');
  const [hedgeRatio, setHedgeRatio] = useState<number>(85);
  const [mechanism, setMechanism] = useState<HedgeMechanism>('delta-neutral');
  const [isMinting, setIsMinting] = useState<boolean>(false);
  const [mintSuccess, setMintSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentAsset = SYNTHETIC_ASSETS.find((a) => a.symbol === selectedSymbol) || SYNTHETIC_ASSETS[0];
  const numCollateral = parseFloat(collateralAmount) || 0;
  const protectedCapital = (numCollateral * (hedgeRatio / 100));
  const estimatedCost = (numCollateral * 0.0012); // 0.12% protocol minting fee

  const handleMintHedge = (e: React.FormEvent) => {
    e.preventDefault();
    if (numCollateral <= 0) return;

    setIsMinting(true);

    setTimeout(() => {
      setIsMinting(false);
      setMintSuccess(true);

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#2DD4BF', '#A78BFA', '#34D399'],
      });

      const newId = `HDG-${Math.floor(1000 + Math.random() * 9000)}`;
      const newPos: HedgePosition = {
        id: newId,
        assetSymbol: currentAsset.symbol,
        assetName: currentAsset.name,
        collateralUsd: numCollateral,
        hedgeRatio,
        entryPrice: currentAsset.syntheticPrice,
        currentPrice: currentAsset.syntheticPrice,
        pnlUsd: 0,
        pnlPercent: 0,
        status: 'Active',
        mechanism,
        liquidationPrice: currentAsset.syntheticPrice * 1.35,
        oracleSource: 'Chainlink + Pyth Decentralized Feeds',
        createdAt: new Date().toISOString().split('T')[0],
        protectedCapital: Math.round(protectedCapital),
      };

      setTimeout(() => {
        onHedgeCreated(newPos);
        setMintSuccess(false);
        onClose();
      }, 1400);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-2xl glass-panel rounded-2xl border border-white/10 shadow-2xl p-6 sm:p-8 relative overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-5 border-b border-white/10 relative z-10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-purple-500 p-[1px] flex items-center justify-center">
              <div className="w-full h-full bg-[#0A0E17] rounded-[11px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-teal-300" />
              </div>
            </div>
            <div>
              <h2 className="font-heading text-xl font-bold text-white tracking-tight">
                Mint Synthetic Hedge
              </h2>
              <p className="text-xs text-slate-400 font-mono">
                Hedge Studio Smart Contract Vault
              </p>
            </div>
          </div>

          <button
            id="close-create-hedge-modal"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {mintSuccess ? (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4 relative z-10">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 animate-bounce">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="font-heading text-2xl font-bold text-white">
              Hedge Position Minted!
            </h3>
            <p className="text-sm text-slate-300 max-w-sm">
              Your non-custodial synthetic hedge for <span className="text-teal-300 font-bold">{currentAsset.symbol}</span> has been deployed on-chain and verified by oracle feeds.
            </p>
            <div className="font-mono text-xs text-teal-400 bg-teal-500/10 px-3 py-1.5 rounded-full border border-teal-500/20">
              Transaction Hash: 0x9b4f...3e21
            </div>
          </div>
        ) : (
          <form onSubmit={handleMintHedge} className="mt-6 space-y-6 relative z-10">
            {/* Asset Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono mb-2">
                1. Select Synthetic Asset
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {SYNTHETIC_ASSETS.map((asset) => (
                  <button
                    type="button"
                    key={asset.symbol}
                    onClick={() => setSelectedSymbol(asset.symbol)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                      selectedSymbol === asset.symbol
                        ? 'border-teal-400 bg-teal-500/15 shadow-[0_0_15px_rgba(45,212,191,0.25)]'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20'
                    }`}
                  >
                    <div className="text-xs font-bold font-heading text-white">{asset.symbol}</div>
                    <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                      ${asset.syntheticPrice > 1000 ? `${(asset.syntheticPrice / 1000).toFixed(1)}k` : asset.syntheticPrice.toFixed(0)}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Collateral Amount */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                  2. Input Collateral (USDC Vault)
                </label>
                <span className="text-xs text-slate-400 font-mono">
                  Wallet Balance: <strong className="text-teal-300">$142,850.00</strong>
                </span>
              </div>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-base">
                  $
                </div>
                <input
                  id="collateral-input"
                  type="number"
                  min="100"
                  step="100"
                  value={collateralAmount}
                  onChange={(e) => setCollateralAmount(e.target.value)}
                  placeholder="25000"
                  className="w-full pl-9 pr-20 py-3 bg-white/[0.04] border border-white/10 rounded-xl text-base font-mono text-white placeholder-slate-400 focus:outline-none focus:border-teal-400/50"
                  required
                />
                <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center space-x-1">
                  <button
                    type="button"
                    onClick={() => setCollateralAmount('10000')}
                    className="px-2 py-1 text-[11px] font-mono rounded bg-white/10 hover:bg-white/20 text-slate-300"
                  >
                    10k
                  </button>
                  <button
                    type="button"
                    onClick={() => setCollateralAmount('50000')}
                    className="px-2 py-1 text-[11px] font-mono rounded bg-white/10 hover:bg-white/20 text-slate-300"
                  >
                    50k
                  </button>
                  <button
                    type="button"
                    onClick={() => setCollateralAmount('100000')}
                    className="px-2 py-1 text-[11px] font-mono rounded bg-white/10 hover:bg-white/20 text-slate-300"
                  >
                    MAX
                  </button>
                </div>
              </div>
            </div>

            {/* Hedge Strategy & Ratio */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono mb-2">
                  3. Hedge Strategy
                </label>
                <select
                  value={mechanism}
                  onChange={(e) => setMechanism(e.target.value as HedgeMechanism)}
                  className="w-full px-3.5 py-2.5 bg-[#0F1420] border border-white/10 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-teal-400"
                >
                  <option value="delta-neutral">Delta-Neutral Synthetic Hedge</option>
                  <option value="synthetic-put">Synthetic Put Option</option>
                  <option value="auto-rebalance">Automated Dynamic Rebalance</option>
                  <option value="inverse-perpetual">Inverse Perpetual Pool</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
                    4. Hedge Ratio: <span className="text-teal-300">{hedgeRatio}%</span>
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {hedgeRatio >= 85 ? 'High Protection' : 'Partial Delta'}
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={hedgeRatio}
                  onChange={(e) => setHedgeRatio(Number(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal-400 mt-2"
                />
              </div>
            </div>

            {/* Calculation Preview Card */}
            <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 space-y-2.5 text-xs font-mono">
              <div className="flex justify-between items-center text-slate-300">
                <span>Protected Downside Capital:</span>
                <span className="font-bold text-white text-sm">
                  ${protectedCapital.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span>Oracle Feed Multi-Source:</span>
                <span className="text-teal-300">Chainlink + Pyth (0.01% max dev)</span>
              </div>
              <div className="flex justify-between items-center text-slate-400">
                <span>Estimated Protocol Minting Fee (0.12%):</span>
                <span>${estimatedCost.toFixed(2)} USDC</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 text-sm text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                id="submit-mint-hedge-btn"
                disabled={isMinting || numCollateral <= 0}
                className="gradient-btn px-6 py-2.5 text-sm font-semibold flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(45,212,191,0.3)] disabled:opacity-50"
              >
                {isMinting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#0A0E17] border-t-transparent rounded-full animate-spin" />
                    <span>Minting Smart Contract...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Mint Hedge Position</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
