import React, { useState } from 'react';
import { X, Shield, Sliders, ArrowRight, Check, AlertTriangle, RefreshCw, Trash2 } from 'lucide-react';
import { HedgePosition } from '../types';

interface ManagePositionModalProps {
  position: HedgePosition | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdatePosition: (updated: HedgePosition) => void;
  onClosePosition: (positionId: string) => void;
}

export const ManagePositionModal: React.FC<ManagePositionModalProps> = ({
  position,
  isOpen,
  onClose,
  onUpdatePosition,
  onClosePosition,
}) => {
  if (!isOpen || !position) return null;

  const [hedgeRatio, setHedgeRatio] = useState<number>(position.hedgeRatio);
  const [collateralToAdd, setCollateralToAdd] = useState<string>('');
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSaveAdjustments = () => {
    setIsUpdating(true);
    setTimeout(() => {
      const added = parseFloat(collateralToAdd) || 0;
      const updatedCollateral = position.collateralUsd + added;
      const updated: HedgePosition = {
        ...position,
        hedgeRatio,
        collateralUsd: updatedCollateral,
        protectedCapital: Math.round(updatedCollateral * (hedgeRatio / 100)),
      };
      onUpdatePosition(updated);
      setIsUpdating(false);
      setFeedback('Position updated successfully');
      setTimeout(() => {
        setFeedback(null);
        onClose();
      }, 900);
    }, 700);
  };

  const handleSettle = () => {
    if (window.confirm(`Are you sure you want to close and settle hedge position ${position.id}? All collateral and P&L will be credited to your wallet.`)) {
      setIsUpdating(true);
      setTimeout(() => {
        onClosePosition(position.id);
        setIsUpdating(false);
        onClose();
      }, 700);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-lg glass-panel rounded-2xl border border-white/10 shadow-2xl p-6 relative overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-500/30 flex items-center justify-center font-mono font-bold text-teal-300">
              {position.assetSymbol.slice(1, 4)}
            </div>
            <div>
              <h3 className="font-heading text-lg font-bold text-white">
                Manage {position.assetSymbol} Hedge
              </h3>
              <p className="text-xs text-slate-400 font-mono">Vault ID: {position.id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {feedback ? (
          <div className="py-8 text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <p className="text-sm font-semibold text-white">{feedback}</p>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            {/* Position Stat Overview */}
            <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-white/[0.03] border border-white/5 font-mono text-xs">
              <div>
                <span className="text-slate-400">Current Collateral:</span>
                <p className="text-white font-bold text-sm mt-0.5">
                  ${position.collateralUsd.toLocaleString()}
                </p>
              </div>
              <div>
                <span className="text-slate-400">Net Position P&L:</span>
                <p className={`font-bold text-sm mt-0.5 ${position.pnlUsd >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {position.pnlUsd >= 0 ? '+' : ''}${position.pnlUsd.toLocaleString()} ({position.pnlPercent.toFixed(2)}%)
                </p>
              </div>
              <div>
                <span className="text-slate-400">Oracle Settlement Price:</span>
                <p className="text-slate-200 font-medium mt-0.5">
                  ${position.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div>
                <span className="text-slate-400">Liquidation Threshold:</span>
                <p className="text-slate-200 font-medium mt-0.5">
                  ${position.liquidationPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </p>
              </div>
            </div>

            {/* Adjust Hedge Ratio */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-300 uppercase font-mono">
                  Adjust Target Hedge Ratio: <span className="text-teal-300">{hedgeRatio}%</span>
                </label>
                <span className="text-[11px] text-slate-400 font-mono">
                  Protected: ${Math.round(position.collateralUsd * (hedgeRatio / 100)).toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={hedgeRatio}
                onChange={(e) => setHedgeRatio(Number(e.target.value))}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal-400"
              />
            </div>

            {/* Add More Collateral */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase font-mono mb-2">
                Deposit Additional Collateral (USDC)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono">$</span>
                <input
                  type="number"
                  placeholder="0.00"
                  value={collateralToAdd}
                  onChange={(e) => setCollateralToAdd(e.target.value)}
                  className="w-full pl-8 pr-4 py-2.5 bg-white/[0.04] border border-white/10 rounded-xl text-sm font-mono text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={handleSettle}
                disabled={isUpdating}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-red-500/20 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Settle & Close</span>
              </button>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 text-xs text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveAdjustments}
                  disabled={isUpdating}
                  className="gradient-btn px-4 py-2 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  {isUpdating ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
