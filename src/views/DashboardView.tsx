import React from 'react';
import { 
  Shield, 
  PlusCircle, 
  ArrowUpRight, 
  DollarSign, 
  Activity, 
  ShieldAlert, 
  TrendingUp, 
  Layers, 
  Sparkles, 
  Lock,
  ArrowRight
} from 'lucide-react';
import { HedgePosition, UserProfile } from '../types';
import { StatCard } from '../components/StatCard';
import { PerformanceChart } from '../components/PerformanceChart';
import { ActivePositionsTable } from '../components/ActivePositionsTable';

interface DashboardViewProps {
  positions: HedgePosition[];
  user: UserProfile;
  searchFilter: string;
  onManagePosition: (position: HedgePosition) => void;
  onCreateHedgeClick: () => void;
  onNavigateToMarkets: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  positions,
  user,
  searchFilter,
  onManagePosition,
  onCreateHedgeClick,
  onNavigateToMarkets,
}) => {
  // Calculate dynamic stats
  const totalCollateral = positions.reduce((acc, p) => acc + p.collateralUsd, 0);
  const totalPnl = positions.reduce((acc, p) => acc + p.pnlUsd, 0);
  const totalProtected = positions.reduce((acc, p) => acc + p.protectedCapital, 0);
  const pnlPercent = totalCollateral > 0 ? (totalPnl / totalCollateral) * 100 : 0;

  return (
    <div className="space-y-8 pb-16">
      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* 1. Total Portfolio Value */}
        <StatCard
          title="Total Portfolio Value"
          value={`$${(276880 + totalPnl).toLocaleString()}`}
          change="+4.82%"
          isPositive={true}
          icon={DollarSign}
          subtext="vs last month"
          sparklineData={[260, 264, 262, 269, 271, 274, 276.8]}
          colorTheme="teal"
        />

        {/* 2. Active Hedge Positions */}
        <StatCard
          title="Active Hedge Positions"
          value={`${positions.length} Vaults`}
          change="+2 new"
          isPositive={true}
          icon={Layers}
          subtext="85% avg ratio"
          sparklineData={[3, 3, 4, 4, 5, 5, positions.length]}
          colorTheme="purple"
        />

        {/* 3. Net P&L */}
        <StatCard
          title="Net Protocol P&L"
          value={`${totalPnl >= 0 ? '+' : ''}$${totalPnl.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
          change={`${pnlPercent >= 0 ? '+' : ''}${pnlPercent.toFixed(2)}%`}
          isPositive={totalPnl >= 0}
          icon={TrendingUp}
          subtext="Net synthetic delta"
          sparklineData={[2.1, 3.4, -0.8, 1.2, 4.5, 5.8, pnlPercent]}
          colorTheme="emerald"
        />

        {/* 4. Risk Score */}
        <StatCard
          title="Portfolio Risk Score"
          value="94 / 100"
          change="A+ Safe"
          isNeutral={true}
          icon={ShieldAlert}
          subtext="Low liquidation risk"
          sparklineData={[88, 89, 91, 92, 90, 93, 94]}
          colorTheme="amber"
        />
      </div>

      {/* Large Performance Chart */}
      <PerformanceChart />

      {/* Active Hedge Positions Table */}
      <ActivePositionsTable
        positions={positions}
        onManagePosition={onManagePosition}
        onCreateHedgeClick={onCreateHedgeClick}
        searchFilter={searchFilter}
      />

      {/* "Create New Hedge" Call-to-Action Card */}
      <div className="glass-card p-6 sm:p-8 border border-teal-500/20 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-teal-500/10 via-purple-500/10 to-transparent rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              <span>Capital Preservation Engine</span>
            </div>
            <h3 className="font-heading text-2xl font-bold text-white tracking-tight">
              Create a New Synthetic Hedge Position
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Deploy automated non-custodial protection for sETH, sBTC, sSOL, or tokenized commodities in seconds. Set your target hedge ratio and let multi-source oracles manage continuous risk balancing.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              onClick={onNavigateToMarkets}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm font-semibold text-slate-300 hover:text-white transition-all text-center cursor-pointer"
            >
              Explore Markets
            </button>
            <button
              id="cta-create-hedge-btn"
              onClick={onCreateHedgeClick}
              className="w-full sm:w-auto gradient-btn px-6 py-3 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(45,212,191,0.3)]"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create New Hedge</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
