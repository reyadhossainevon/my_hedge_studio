import React, { useState } from 'react';
import { 
  Shield, 
  TrendingUp, 
  TrendingDown, 
  Sliders, 
  ExternalLink, 
  MoreHorizontal, 
  ArrowUpRight, 
  CheckCircle,
  Filter,
  Plus
} from 'lucide-react';
import { HedgePosition } from '../types';

interface ActivePositionsTableProps {
  positions: HedgePosition[];
  onManagePosition: (position: HedgePosition) => void;
  onCreateHedgeClick: () => void;
  searchFilter?: string;
}

export const ActivePositionsTable: React.FC<ActivePositionsTableProps> = ({
  positions,
  onManagePosition,
  onCreateHedgeClick,
  searchFilter = '',
}) => {
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Protected' | 'Settling'>('All');

  const filteredPositions = positions.filter((pos) => {
    const matchesSearch =
      pos.assetSymbol.toLowerCase().includes(searchFilter.toLowerCase()) ||
      pos.assetName.toLowerCase().includes(searchFilter.toLowerCase()) ||
      pos.id.toLowerCase().includes(searchFilter.toLowerCase());

    const matchesStatus = statusFilter === 'All' || pos.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="glass-card overflow-hidden">
      {/* Table Header Controls */}
      <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="font-heading text-lg font-bold text-white tracking-tight">
              Active Synthetic Hedge Positions
            </h3>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-teal-500/10 text-teal-300 border border-teal-500/20">
              {positions.length} Live
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time oracle-monitored synthetic hedging vaults with automated delta balancing
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center bg-white/[0.04] p-1 rounded-xl border border-white/10 text-xs">
            {(['All', 'Active', 'Protected'] as const).map((filter) => (
              <button
                key={filter}
                id={`filter-pos-${filter.toLowerCase()}`}
                onClick={() => setStatusFilter(filter)}
                className={`px-3 py-1 rounded-lg font-medium transition-all ${
                  statusFilter === filter
                    ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <button
            id="table-new-hedge-cta"
            onClick={onCreateHedgeClick}
            className="gradient-btn px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Hedge</span>
          </button>
        </div>
      </div>

      {/* Table Element */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.01] text-[11px] font-mono uppercase tracking-wider text-slate-400">
              <th className="py-3.5 px-6 font-semibold">Asset / Vault</th>
              <th className="py-3.5 px-4 font-semibold">Collateral</th>
              <th className="py-3.5 px-4 font-semibold">Hedge Ratio</th>
              <th className="py-3.5 px-4 font-semibold">Entry / Oracle Price</th>
              <th className="py-3.5 px-4 font-semibold">Net P&L</th>
              <th className="py-3.5 px-4 font-semibold">Status</th>
              <th className="py-3.5 px-6 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-sm">
            {filteredPositions.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <Shield className="w-8 h-8 text-slate-400/50" />
                    <p className="text-sm font-medium">No matching hedge positions found</p>
                    <button
                      onClick={onCreateHedgeClick}
                      className="text-xs text-teal-400 hover:underline pt-1"
                    >
                      Mint a new synthetic hedge position
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              filteredPositions.map((pos) => {
                const isProfitable = pos.pnlUsd >= 0;
                return (
                  <tr
                    key={pos.id}
                    className="hover:bg-white/[0.03] transition-colors group"
                  >
                    {/* Asset / Vault */}
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400/10 to-purple-500/10 border border-teal-500/20 flex items-center justify-center font-bold text-teal-300 font-mono text-xs">
                          {pos.assetSymbol.slice(1, 4)}
                        </div>
                        <div>
                          <div className="font-heading font-bold text-white flex items-center gap-1.5">
                            {pos.assetSymbol}
                            <span className="text-[10px] font-mono text-slate-400 uppercase font-normal">
                              {pos.id}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400">
                            {pos.mechanism === 'delta-neutral'
                              ? 'Delta Neutral'
                              : pos.mechanism === 'synthetic-put'
                              ? 'Synthetic Put Option'
                              : pos.mechanism === 'auto-rebalance'
                              ? 'Auto Rebalance'
                              : 'Inverse Perpetual'}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Collateral */}
                    <td className="py-4 px-4 font-mono">
                      <div className="text-white font-medium">
                        ${pos.collateralUsd.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Protected: ${pos.protectedCapital.toLocaleString()}
                      </div>
                    </td>

                    {/* Hedge Ratio */}
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-16 bg-white/10 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-teal-400 to-purple-400 h-full rounded-full"
                            style={{ width: `${pos.hedgeRatio}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs font-semibold text-teal-300">
                          {pos.hedgeRatio}%
                        </span>
                      </div>
                    </td>

                    {/* Entry / Oracle Price */}
                    <td className="py-4 px-4 font-mono">
                      <div className="text-white font-semibold">
                        ${pos.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Entry: ${pos.entryPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </div>
                    </td>

                    {/* Net P&L */}
                    <td className="py-4 px-4 font-mono">
                      <div className={`font-semibold flex items-center gap-1 ${
                        isProfitable ? 'text-emerald-400' : 'text-red-400'
                      }`}>
                        {isProfitable ? '+' : ''}${pos.pnlUsd.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </div>
                      <div className={`text-[11px] ${
                        isProfitable ? 'text-emerald-400/80' : 'text-red-400/80'
                      }`}>
                        {isProfitable ? '+' : ''}{pos.pnlPercent.toFixed(2)}%
                      </div>
                    </td>

                    {/* Status badge */}
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono font-medium ${
                          pos.status === 'Active'
                            ? 'bg-teal-500/10 text-teal-300 border border-teal-500/30'
                            : pos.status === 'Protected'
                            ? 'bg-purple-500/10 text-purple-300 border border-purple-500/30'
                            : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse" />
                        {pos.status}
                      </span>
                    </td>

                    {/* Manage button */}
                    <td className="py-4 px-6 text-right">
                      <button
                        id={`btn-manage-${pos.id}`}
                        onClick={() => onManagePosition(pos)}
                        className="px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-teal-500/40 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer inline-flex items-center gap-1"
                      >
                        <Sliders className="w-3.5 h-3.5 text-teal-400" />
                        <span>Manage</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
