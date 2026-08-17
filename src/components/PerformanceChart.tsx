import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts';
import { Shield, ShieldAlert, Sliders, ArrowUpRight, TrendingUp, Info } from 'lucide-react';
import { Timeframe } from '../types';
import { TIMEFRAME_PERFORMANCE } from '../data/mockData';

export const PerformanceChart: React.FC = () => {
  const [timeframe, setTimeframe] = useState<Timeframe>('1M');
  const [simulatedDrop, setSimulatedDrop] = useState<number>(0); // 0% to -40% market shock simulation

  const baseData = TIMEFRAME_PERFORMANCE[timeframe] || TIMEFRAME_PERFORMANCE['1M'];

  // Apply simulated shock to visualizer if slider moved
  const chartData = baseData.map((pt) => {
    const shockMultiplier = 1 + (simulatedDrop / 100);
    const unhedgedAdjusted = Math.round(pt.unhedged * shockMultiplier);
    // Hedged portfolio preserves 85% of downside
    const hedgedLoss = (pt.unhedged - unhedgedAdjusted) * 0.15;
    const hedgedAdjusted = Math.round(pt.hedged - hedgedLoss);

    return {
      ...pt,
      hedged: hedgedAdjusted,
      unhedged: unhedgedAdjusted,
    };
  });

  const latestPt = chartData[chartData.length - 1];
  const deltaProtection = latestPt.hedged - latestPt.unhedged;
  const isOutperforming = deltaProtection >= 0;

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const hedgedVal = payload.find((p: any) => p.dataKey === 'hedged')?.value || 0;
      const unhedgedVal = payload.find((p: any) => p.dataKey === 'unhedged')?.value || 0;
      const diff = hedgedVal - unhedgedVal;

      return (
        <div className="glass-panel p-3.5 rounded-xl border border-white/10 shadow-2xl space-y-2 text-xs">
          <div className="flex items-center justify-between pb-1.5 border-b border-white/10 gap-4">
            <span className="font-mono text-slate-300 font-semibold">{label}</span>
            <span className="text-[10px] text-teal-400 font-mono">Hedge Studio Feed</span>
          </div>

          <div className="space-y-1.5 font-mono">
            <div className="flex items-center justify-between gap-6">
              <span className="flex items-center gap-1.5 text-teal-300">
                <span className="w-2 h-2 rounded-full bg-teal-400" />
                Hedged Value:
              </span>
              <span className="font-bold text-white">${hedgedVal.toLocaleString()}</span>
            </div>

            <div className="flex items-center justify-between gap-6">
              <span className="flex items-center gap-1.5 text-purple-400">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                Unhedged Benchmark:
              </span>
              <span className="font-medium text-slate-300">${unhedgedVal.toLocaleString()}</span>
            </div>

            <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Capital Protected:</span>
              <span className={`font-bold ${diff >= 0 ? 'text-emerald-400' : 'text-slate-300'}`}>
                {diff >= 0 ? `+$${diff.toLocaleString()}` : `-$${Math.abs(diff).toLocaleString()}`}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-6 relative overflow-hidden">
      {/* Top Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/5">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="font-heading text-lg font-bold text-white tracking-tight">
              Portfolio Defense Curve
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-teal-500/15 text-teal-300 border border-teal-500/20">
              Live Comparison
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time comparison: Active Synthetic Hedges vs. Unhedged Market Exposure
          </p>
        </div>

        {/* Timeframe selector */}
        <div className="flex items-center space-x-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/10 self-start sm:self-auto">
          {(['1D', '1W', '1M', '1Y'] as Timeframe[]).map((tf) => (
            <button
              key={tf}
              id={`timeframe-btn-${tf}`}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 text-xs font-mono font-medium rounded-lg transition-all cursor-pointer ${
                timeframe === tf
                  ? 'bg-gradient-to-r from-teal-500 to-purple-600 text-white font-bold shadow-[0_0_12px_rgba(45,212,191,0.3)]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Summary Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5 p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-mono uppercase">Current Hedged Vault</div>
            <div className="text-base font-bold font-mono text-white">
              ${latestPt.hedged.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-mono uppercase">Unhedged Synthetic Base</div>
            <div className="text-base font-bold font-mono text-slate-300">
              ${latestPt.unhedged.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-mono uppercase">Downside Preserved</div>
            <div className="text-base font-bold font-mono text-emerald-400">
              +${deltaProtection.toLocaleString()} ({((deltaProtection / latestPt.unhedged) * 100).toFixed(1)}%)
            </div>
          </div>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="w-full h-72 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="hedgedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="unhedgedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#A78BFA" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            
            <XAxis
              dataKey="time"
              stroke="#64748B"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              fontFamily="JetBrains Mono"
            />
            <YAxis
              stroke="#64748B"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              fontFamily="JetBrains Mono"
              tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`}
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="hedged"
              name="Hedged Portfolio"
              stroke="#2DD4BF"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#hedgedGradient)"
            />

            <Area
              type="monotone"
              dataKey="unhedged"
              name="Unhedged Exposure"
              stroke="#A78BFA"
              strokeWidth={2}
              strokeDasharray="4 4"
              fillOpacity={1}
              fill="url(#unhedgedGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Interactive Stress Test Simulator Tool */}
      <div className="mt-4 pt-4 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-2 text-xs text-slate-300">
          <Sliders className="w-4 h-4 text-teal-400" />
          <span className="font-semibold">Interactive Stress Test Simulator:</span>
          <span className="text-slate-400 font-mono">
            {simulatedDrop === 0 ? 'Normal Market' : `Simulating ${simulatedDrop}% Flash Crash`}
          </span>
        </div>

        <div className="flex items-center space-x-3 w-full md:w-72">
          <span className="text-[11px] font-mono text-slate-400">-40%</span>
          <input
            type="range"
            min="-40"
            max="0"
            step="5"
            value={simulatedDrop}
            onChange={(e) => setSimulatedDrop(Number(e.target.value))}
            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-teal-400"
          />
          <span className="text-[11px] font-mono text-slate-400">0%</span>
          {simulatedDrop !== 0 && (
            <button
              onClick={() => setSimulatedDrop(0)}
              className="text-[10px] font-mono text-teal-300 hover:text-white px-2 py-0.5 rounded bg-white/10"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
