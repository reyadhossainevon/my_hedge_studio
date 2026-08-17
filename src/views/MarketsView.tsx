import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Shield, 
  Search, 
  Plus, 
  Activity, 
  Zap, 
  Lock, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { SyntheticAsset } from '../types';
import { SYNTHETIC_ASSETS } from '../data/mockData';

interface MarketsViewProps {
  onSelectAssetToHedge: (symbol: string) => void;
}

export const MarketsView: React.FC<MarketsViewProps> = ({ onSelectAssetToHedge }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Layer 1' | 'DeFi' | 'Commodity'>('All');

  const filteredAssets = SYNTHETIC_ASSETS.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(search.toLowerCase()) ||
      asset.symbol.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || asset.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-white tracking-tight">
            Synthetic Asset Markets
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time oracle-verified synthetic tokens available for non-custodial hedging vaults
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search pairs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
            />
          </div>

          <div className="flex items-center bg-white/[0.04] p-1 rounded-xl border border-white/10 text-xs">
            {(['All', 'Layer 1', 'DeFi', 'Commodity'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg transition-all ${
                  selectedCategory === cat
                    ? 'bg-teal-500/20 text-teal-300 font-semibold border border-teal-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Markets Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAssets.map((asset) => {
          const isUp = asset.change24h >= 0;
          return (
            <div
              key={asset.symbol}
              className="glass-card-interactive p-5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center font-bold text-teal-300 font-mono text-sm">
                      {asset.symbol.slice(1, 4)}
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-white group-hover:text-teal-300 transition-colors">
                        {asset.name}
                      </h4>
                      <span className="text-[11px] font-mono text-slate-400 uppercase">
                        {asset.symbol} • {asset.category}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono font-medium ${
                      isUp
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/20'
                        : 'bg-red-500/15 text-red-300 border border-red-500/20'
                    }`}
                  >
                    {isUp ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                    {isUp ? '+' : ''}{asset.change24h.toFixed(2)}%
                  </span>
                </div>

                <div className="my-4 p-3 rounded-xl bg-white/[0.02] border border-white/5 space-y-2 font-mono text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Oracle Synthetic Price:</span>
                    <span className="text-white font-bold text-sm">
                      ${asset.syntheticPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-slate-400">Underlying Spot:</span>
                    <span className="text-slate-300">
                      ${asset.underlyingPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-slate-400">Peg Deviation:</span>
                    <span className={asset.pegDelta >= 0 ? 'text-teal-300' : 'text-purple-300'}>
                      {asset.pegDelta >= 0 ? '+' : ''}{asset.pegDelta}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-slate-400">Available Hedge Vault Capacity:</span>
                    <span className="text-slate-200">
                      ${(asset.availableLiquidity / 1000000).toFixed(1)}M USDC
                    </span>
                  </div>
                </div>
              </div>

              <button
                id={`market-hedge-btn-${asset.symbol.toLowerCase()}`}
                onClick={() => onSelectAssetToHedge(asset.symbol)}
                className="w-full gradient-btn py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(45,212,191,0.2)]"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Open {asset.symbol} Hedge Vault</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
