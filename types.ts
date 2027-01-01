export type PageRoute =
  | 'home'
  | 'performance'
  | 'journal'
  | 'spot'
  | 'futures'
  | 'research'
  | 'learn'
  | 'about'
  | 'contact'
  | 'admin';

export type AdminSection =
  | 'overview'
  | 'add-trade'
  | 'journal'
  | 'import-csv'
  | 'research'
  | 'education'
  | 'media'
  | 'settings';

export type MarketType = 'Spot' | 'Futures';
export type TradeSide = 'Long' | 'Short';
export type TradeStatus = 'Closed' | 'Open' | 'Stopped Out' | 'Breakeven';
export type ExchangeName = 'Binance' | 'Bybit' | 'OKX' | 'Coinbase' | 'Hyperliquid';

export interface TradeRecord {
  id: string;
  date: string;
  pair: string;
  exchange: ExchangeName;
  market: MarketType;
  side: TradeSide;
  leverage: number;
  entryPrice: number;
  exitPrice: number | null;
  stopLoss: number;
  takeProfit: number;
  positionSizeUsd: number;
  feesUsd: number;
  pnlUsd: number | null;
  pnlPercent: number | null;
  rMultiple: number | null;
  status: TradeStatus;
  setup: string;
  notes: string;
  isDemo: true;
}

export interface MarketSnapshot {
  id: string;
  symbol: string;
  name: string;
  price: number;
  priceChange24hUsd: number;
  priceChange24hPct: number;
  high24h: number;
  low24h: number;
  volume24hUsd: number;
  marketCapUsd: number | null;
  sparkline: number[] | null;
  source: 'CoinGecko' | 'Kraken';
}

export interface MonthlyPerformance {
  month: string;
  pnlUsd: number;
  returnPct: number;
  spotPnl: number;
  futuresPnl: number;
  trades: number;
  winRate: number;
  drawdownPct: number;
  equity: number;
}

export interface ResearchArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Macro' | 'Bitcoin' | 'Ethereum' | 'Derivatives' | 'Risk';
  publishedDate: string;
  readTime: string;
  summary: string;
  keyTakeaways: string[];
  body: string[];
  imagePath: string;
  author: string;
  status: 'Published' | 'Draft';
}

export interface EducationModule {
  id: string;
  track: 'Foundations' | 'Spot Execution' | 'Derivatives' | 'Risk Management';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  number: string;
  title: string;
  duration: string;
  lessonsCount: number;
  summary: string;
  objectives: string[];
  keyFormula?: string;
}

export interface MediaAsset {
  id: string;
  filename: string;
  label: string;
  type: 'Image' | 'Chart Export' | 'Report Cover';
  dimensions: string;
  uploadedAt: string;
  url: string;
  usedIn: string;
}
