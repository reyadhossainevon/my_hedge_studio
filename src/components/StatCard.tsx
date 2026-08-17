import React from 'react';
import { TrendingUp, TrendingDown, ShieldAlert, Sparkles, LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  isPositive?: boolean;
  isNeutral?: boolean;
  icon?: LucideIcon;
  subtext?: string;
  sparklineData: number[];
  colorTheme?: 'teal' | 'purple' | 'emerald' | 'amber';
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  isNeutral = false,
  icon: Icon,
  subtext,
  sparklineData,
  colorTheme = 'teal',
}) => {
  // Generate SVG path for sparkline
  const min = Math.min(...sparklineData);
  const max = Math.max(...sparklineData);
  const range = max - min || 1;
  const width = 120;
  const height = 36;
  const points = sparklineData
    .map((val, idx) => {
      const x = (idx / (sparklineData.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 8) - 4;
      return `${x},${y}`;
    })
    .join(' ');

  const strokeColor = isNeutral
    ? '#38BDF8'
    : isPositive
    ? '#34D399'
    : '#F87171';

  return (
    <div className="glass-card-interactive p-5 flex flex-col justify-between relative overflow-hidden group">
      {/* Background soft ambient gradient on hover */}
      <div className="absolute -right-8 -top-8 w-24 h-24 bg-gradient-to-br from-teal-500/10 to-purple-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

      <div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-mono">
            {title}
          </span>
          {Icon && (
            <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-center text-slate-300 group-hover:text-teal-300 transition-colors">
              <Icon className="w-4 h-4" />
            </div>
          )}
        </div>

        <div className="mt-3 flex items-baseline justify-between">
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white tracking-tight">
            {value}
          </h3>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-white/5 flex items-end justify-between">
        <div className="flex items-center space-x-1.5">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono font-medium ${
              isNeutral
                ? 'bg-sky-500/15 text-sky-300 border border-sky-500/20'
                : isPositive
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/20'
                : 'bg-red-500/15 text-red-300 border border-red-500/20'
            }`}
          >
            {!isNeutral && (
              isPositive ? (
                <TrendingUp className="w-3 h-3 mr-1" />
              ) : (
                <TrendingDown className="w-3 h-3 mr-1" />
              )
            )}
            {change}
          </span>
          {subtext && <span className="text-[11px] text-slate-400">{subtext}</span>}
        </div>

        {/* Mini SVG Sparkline */}
        <div className="w-[100px] h-[30px] opacity-80 group-hover:opacity-100 transition-opacity">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
            <polyline
              fill="none"
              stroke={strokeColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
