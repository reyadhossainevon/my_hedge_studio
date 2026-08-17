import React, { useState } from 'react';
import { 
  History, 
  ExternalLink, 
  Copy, 
  Check, 
  Download, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock 
} from 'lucide-react';
import { TransactionRecord } from '../types';
import { INITIAL_TRANSACTIONS } from '../data/mockData';

export const TransactionsView: React.FC = () => {
  const [transactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const handleCopy = (hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2000);
  };

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['TxHash,Type,Asset,AmountUsd,Timestamp,Status,GasFee,Block']
        .concat(
          transactions.map(
            (t) => `${t.txHash},${t.type},${t.asset},${t.amountUsd},${t.timestamp},${t.status},${t.gasFee},${t.blockNumber}`
          )
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'hedge_studio_transactions.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filtered = transactions.filter((t) => {
    const matchesSearch =
      t.txHash.toLowerCase().includes(search.toLowerCase()) ||
      t.asset.toLowerCase().includes(search.toLowerCase()) ||
      t.type.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'All' || t.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-white tracking-tight">
            Protocol Transactions & Ledger
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Complete cryptographic audit trail of all mints, settlements, and rebalances
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1.5 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV Ledger</span>
        </button>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search hash, asset, type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-white/[0.04] border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-teal-400"
          />
        </div>

        <div className="flex items-center space-x-1.5 bg-white/[0.04] p-1 rounded-xl border border-white/10 text-xs w-full sm:w-auto overflow-x-auto">
          {['All', 'Mint Hedge', 'Add Collateral', 'Rebalance', 'Settle Hedge'].map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`px-3 py-1 rounded-lg font-medium whitespace-nowrap transition-all ${
                typeFilter === type
                  ? 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse font-sans text-xs">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.01] font-mono text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-6">Transaction Hash</th>
                <th className="py-3.5 px-4">Action Type</th>
                <th className="py-3.5 px-4">Synthetic Vault Asset</th>
                <th className="py-3.5 px-4">Collateral Value</th>
                <th className="py-3.5 px-4">Time (UTC)</th>
                <th className="py-3.5 px-4">Gas / Block</th>
                <th className="py-3.5 px-6 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-mono">
              {filtered.map((t) => (
                <tr key={t.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <span className="text-teal-300 font-semibold">{t.txHash}</span>
                      <button
                        onClick={() => handleCopy(t.txHash)}
                        className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/10"
                        title="Copy Tx Hash"
                      >
                        {copiedHash === t.txHash ? <Check className="w-3 h-3 text-teal-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] bg-white/[0.06] text-slate-200 border border-white/10">
                      {t.type}
                    </span>
                  </td>

                  <td className="py-4 px-4 font-sans font-medium text-white">
                    {t.asset}
                  </td>

                  <td className="py-4 px-4 font-semibold text-white">
                    ${t.amountUsd.toLocaleString()}
                  </td>

                  <td className="py-4 px-4 text-slate-400 text-[11px]">
                    {t.timestamp}
                  </td>

                  <td className="py-4 px-4 text-slate-400 text-[11px]">
                    <div>{t.gasFee}</div>
                    <div className="text-[10px] text-slate-400/80">#{t.blockNumber}</div>
                  </td>

                  <td className="py-4 px-6 text-right">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-400" />
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
