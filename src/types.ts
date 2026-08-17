export type AppPage = 'landing' | 'auth' | 'dashboard' | 'create-hedge' | 'markets' | 'transactions' | 'profile';

export type Timeframe = '1D' | '1W' | '1M' | '1Y';

export type HedgeMechanism = 'delta-neutral' | 'synthetic-put' | 'auto-rebalance' | 'inverse-perpetual';

export interface SyntheticAsset {
  symbol: string;
  name: string;
  underlyingPrice: number;
  syntheticPrice: number;
  change24h: number;
  pegDelta: number; // e.g. +0.02%
  availableLiquidity: number;
  volatility30d: number;
  iconColor: string;
  category: 'Layer 1' | 'DeFi' | 'Commodity' | 'Ecosystem';
}

export interface HedgePosition {
  id: string;
  assetSymbol: string;
  assetName: string;
  collateralUsd: number;
  hedgeRatio: number; // percentage, e.g. 75%
  entryPrice: number;
  currentPrice: number;
  pnlUsd: number;
  pnlPercent: number;
  status: 'Active' | 'Protected' | 'Settling' | 'Closed';
  mechanism: HedgeMechanism;
  expiryDate?: string;
  liquidationPrice: number;
  oracleSource: string;
  createdAt: string;
  protectedCapital: number;
}

export interface ChartDataPoint {
  time: string;
  hedged: number;
  unhedged: number;
  rawPrice: number;
}

export interface TransactionRecord {
  id: string;
  txHash: string;
  type: 'Mint Hedge' | 'Add Collateral' | 'Adjust Ratio' | 'Settle Hedge' | 'Rebalance';
  asset: string;
  amountUsd: number;
  timestamp: string;
  status: 'Confirmed' | 'Pending' | 'Settled';
  gasFee: string;
  blockNumber: number;
}

export interface UserProfile {
  fullName: string;
  email: string;
  walletAddress: string;
  accountType: 'Institutional Pro' | 'DAO Treasury' | 'DeFi Active Trader';
  memberSince: string;
  twoFactorEnabled: boolean;
  preferredCurrency: 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CHF';
  kycVerified: boolean;
  totalHedgesCreated: number;
  totalVolumeHedged: number;
  riskTier: 'Low Risk (A+)' | 'Moderate (B+)' | 'Aggressive (AA)';
  emailAlerts: boolean;
  autoRebalanceAlerts: boolean;
}
