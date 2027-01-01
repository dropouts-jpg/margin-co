import { useMemo, useState } from 'react';
import { Download, RotateCcw, Search, X } from 'lucide-react';
import { formatCurrency, formatPercent, formatPrice } from '../lib/format';
import { ExchangeName, MarketType, TradeRecord, TradeSide, TradeStatus } from '../types';

interface JournalPageProps {
  trades: TradeRecord[];
}

export function JournalPage({ trades }: JournalPageProps) {
  const [search, setSearch] = useState('');
  const [exchangeFilter, setExchangeFilter] = useState<'All' | ExchangeName>('All');
  const [pairFilter, setPairFilter] = useState<string>('All');
  const [marketFilter, setMarketFilter] = useState<'All' | MarketType>('All');
  const [sideFilter, setSideFilter] = useState<'All' | TradeSide>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | TradeStatus>('All');
  const [selectedTrade, setSelectedTrade] = useState<TradeRecord | null>(null);

  const uniquePairs = useMemo(() => {
    const pairs = Array.from(new Set(trades.map((t) => t.pair))).sort();
    return ['All', ...pairs];
  }, [trades]);

  const filteredTrades = useMemo(() => {
    return trades.filter((t) => {
      if (exchangeFilter !== 'All' && t.exchange !== exchangeFilter) return false;
      if (pairFilter !== 'All' && t.pair !== pairFilter) return false;
      if (marketFilter !== 'All' && t.market !== marketFilter) return false;
      if (sideFilter !== 'All' && t.side !== sideFilter) return false;
      if (statusFilter !== 'All' && t.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.id.toLowerCase().includes(q) ||
          t.pair.toLowerCase().includes(q) ||
          t.setup.toLowerCase().includes(q) ||
          t.exchange.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [trades, exchangeFilter, pairFilter, marketFilter, sideFilter, statusFilter, search]);

  const closedFiltered = filteredTrades.filter((t) => t.pnlUsd !== null);
  const netPnlFiltered = closedFiltered.reduce((sum, t) => sum + (t.pnlUsd ?? 0), 0);
  const winsFiltered = closedFiltered.filter((t) => (t.pnlUsd ?? 0) > 0).length;
  const winRateFiltered =
    closedFiltered.length > 0 ? (winsFiltered / closedFiltered.length) * 100 : 0;

  const hasFilters =
    exchangeFilter !== 'All' ||
    pairFilter !== 'All' ||
    marketFilter !== 'All' ||
    sideFilter !== 'All' ||
    statusFilter !== 'All' ||
    search.trim() !== '';

  const resetFilters = () => {
    setSearch('');
    setExchangeFilter('All');
    setPairFilter('All');
    setMarketFilter('All');
    setSideFilter('All');
    setStatusFilter('All');
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Date',
      'Pair',
      'Exchange',
      'Market',
      'Side',
      'Leverage',
      'Entry',
      'Exit',
      'Position USD',
      'Fees USD',
      'PnL USD (DEMO)',
      'R-Multiple',
      'Status',
      'Setup',
    ];
    const rows = filteredTrades.map((t) => [
      t.id,
      t.date,
      t.pair,
      t.exchange,
      t.market,
      t.side,
      `${t.leverage}x`,
      t.entryPrice,
      t.exitPrice ?? '',
      t.positionSizeUsd,
      t.feesUsd,
      t.pnlUsd ?? '',
      t.rMultiple ?? '',
      t.status,
      `"${t.setup}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'margin-and-co-demo-journal.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline">
        <div>
          <div className="text-xs font-mono text-lime-accent mb-2">
            Trade Journal · DEMO RECORDS
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-ink">
            Structured Execution Log
          </h1>
          <p className="text-sm sm:text-base text-ink-muted mt-3 max-w-2xl">
            Filter demo trade entries by exchange, pair, market type, direction, and status. Click any row to inspect the full setup notes and risk parameters.
          </p>
        </div>
        <button
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-hairline-strong text-ink hover:border-lime-accent hover:text-lime-accent transition-colors self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Export Filtered CSV
        </button>
      </div>

      {/* Filtered Summary Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-x border-hairline bg-surface divide-x divide-y md:divide-y-0 divide-hairline">
        <div className="p-5">
          <div className="text-[11px] font-mono text-ink-subtle">Matching Rows</div>
          <div className="text-xl font-semibold font-mono tabular-nums text-ink mt-1">
            {filteredTrades.length}
          </div>
        </div>
        <div className="p-5">
          <div className="text-[11px] font-mono text-ink-subtle">Closed Sample · DEMO</div>
          <div className="text-xl font-semibold font-mono tabular-nums text-ink mt-1">
            {closedFiltered.length}
          </div>
        </div>
        <div className="p-5">
          <div className="text-[11px] font-mono text-ink-subtle">Filtered Win Rate · DEMO</div>
          <div className="text-xl font-semibold font-mono tabular-nums text-ink mt-1">
            {winRateFiltered.toFixed(1)}%
          </div>
        </div>
        <div className="p-5">
          <div className="text-[11px] font-mono text-ink-subtle">Filtered Net P&amp;L · DEMO</div>
          <div
            className={`text-xl font-semibold font-mono tabular-nums mt-1 ${
              netPnlFiltered > 0 ? 'text-lime-accent' : netPnlFiltered < 0 ? 'text-loss' : 'text-ink'
            }`}
          >
            {formatCurrency(netPnlFiltered, true)}
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-6 bg-surface border border-hairline p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          {/* Search */}
          <div className="relative sm:col-span-2 lg:col-span-1">
            <Search className="w-3.5 h-3.5 text-ink-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search setup or ID..."
              aria-label="Search trades"
              className="w-full h-10 pl-9 pr-3 bg-obsidian border border-hairline text-xs text-ink placeholder:text-ink-subtle focus:border-lime-accent focus:outline-none"
            />
          </div>

          {/* Exchange */}
          <select
            value={exchangeFilter}
            onChange={(e) => setExchangeFilter(e.target.value as 'All' | ExchangeName)}
            aria-label="Filter by exchange"
            className="h-10 px-3 bg-obsidian border border-hairline text-xs text-ink focus:border-lime-accent focus:outline-none cursor-pointer"
          >
            <option value="All">All Exchanges</option>
            <option value="Binance">Binance</option>
            <option value="Bybit">Bybit</option>
            <option value="OKX">OKX</option>
            <option value="Coinbase">Coinbase</option>
            <option value="Hyperliquid">Hyperliquid</option>
          </select>

          {/* Pair */}
          <select
            value={pairFilter}
            onChange={(e) => setPairFilter(e.target.value)}
            aria-label="Filter by pair"
            className="h-10 px-3 bg-obsidian border border-hairline text-xs text-ink focus:border-lime-accent focus:outline-none cursor-pointer"
          >
            {uniquePairs.map((pair) => (
              <option key={pair} value={pair}>
                {pair === 'All' ? 'All Pairs' : pair}
              </option>
            ))}
          </select>

          {/* Spot / Futures */}
          <select
            value={marketFilter}
            onChange={(e) => setMarketFilter(e.target.value as 'All' | MarketType)}
            aria-label="Filter by market type"
            className="h-10 px-3 bg-obsidian border border-hairline text-xs text-ink focus:border-lime-accent focus:outline-none cursor-pointer"
          >
            <option value="All">Spot &amp; Futures</option>
            <option value="Spot">Spot Only</option>
            <option value="Futures">Futures Only</option>
          </select>

          {/* Long / Short */}
          <select
            value={sideFilter}
            onChange={(e) => setSideFilter(e.target.value as 'All' | TradeSide)}
            aria-label="Filter by direction"
            className="h-10 px-3 bg-obsidian border border-hairline text-xs text-ink focus:border-lime-accent focus:outline-none cursor-pointer"
          >
            <option value="All">Long &amp; Short</option>
            <option value="Long">Long Only</option>
            <option value="Short">Short Only</option>
          </select>

          {/* Status */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'All' | TradeStatus)}
            aria-label="Filter by status"
            className="h-10 px-3 bg-obsidian border border-hairline text-xs text-ink focus:border-lime-accent focus:outline-none cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Closed">Closed</option>
            <option value="Open">Open</option>
            <option value="Stopped Out">Stopped Out</option>
            <option value="Breakeven">Breakeven</option>
          </select>
        </div>

        {hasFilters && (
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-mono text-ink-subtle">
              Showing {filteredTrades.length} of {trades.length} demo entries
            </span>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-lime-accent hover:text-lime-accent-hover cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="mt-4 bg-surface border border-hairline overflow-hidden">
        {filteredTrades.length === 0 ? (
          <div className="py-16 px-6 text-center">
            <p className="text-sm text-ink-muted">
              No demo trade entries match your selected filters.
            </p>
            <button
              onClick={resetFilters}
              className="mt-4 px-4 py-2 text-xs font-semibold bg-lime-accent text-[#070809] cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-hairline bg-[#0a0c0f] text-[11px] font-mono text-ink-subtle whitespace-nowrap">
                  <th className="text-left px-4 py-3 font-medium">ID / Date</th>
                  <th className="text-left px-4 py-3 font-medium">Pair &amp; Venue</th>
                  <th className="text-left px-4 py-3 font-medium">Type / Side</th>
                  <th className="text-right px-4 py-3 font-medium">Entry</th>
                  <th className="text-right px-4 py-3 font-medium">Exit</th>
                  <th className="text-right px-4 py-3 font-medium">Size (USD)</th>
                  <th className="text-right px-4 py-3 font-medium">P&amp;L (DEMO)</th>
                  <th className="text-right px-4 py-3 font-medium">R</th>
                  <th className="text-left px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {filteredTrades.map((trade) => {
                  const pnlColor =
                    trade.pnlUsd === null
                      ? 'text-ink-subtle'
                      : trade.pnlUsd > 0
                      ? 'text-lime-accent'
                      : trade.pnlUsd < 0
                      ? 'text-loss'
                      : 'text-ink-muted';

                  return (
                    <tr
                      key={trade.id}
                      onClick={() => setSelectedTrade(trade)}
                      className="hover:bg-surface-elevated transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <td className="px-4 py-3.5">
                        <div className="font-mono text-xs text-ink">{trade.id}</div>
                        <div className="font-mono text-[11px] text-ink-subtle">{trade.date}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-medium text-ink">{trade.pair}</div>
                        <div className="text-[11px] text-ink-subtle">{trade.exchange}</div>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs">
                        <span className="text-ink-muted">{trade.market}</span>
                        <span className="text-ink-subtle mx-1.5">·</span>
                        <span className={trade.side === 'Long' ? 'text-lime-accent' : 'text-loss'}>
                          {trade.side}
                        </span>
                        {trade.market === 'Futures' && (
                          <span className="text-ink-subtle ml-1.5">{trade.leverage}×</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono tabular-nums text-xs text-ink">
                        {formatPrice(trade.entryPrice)}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono tabular-nums text-xs text-ink-muted">
                        {trade.exitPrice !== null ? formatPrice(trade.exitPrice) : 'Open'}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono tabular-nums text-xs text-ink">
                        {formatCurrency(trade.positionSizeUsd)}
                      </td>
                      <td className={`px-4 py-3.5 text-right font-mono tabular-nums text-xs font-medium ${pnlColor}`}>
                        {trade.pnlUsd !== null ? formatCurrency(trade.pnlUsd, true) : '—'}
                      </td>
                      <td className={`px-4 py-3.5 text-right font-mono tabular-nums text-xs ${pnlColor}`}>
                        {trade.rMultiple !== null
                          ? `${trade.rMultiple > 0 ? '+' : ''}${trade.rMultiple.toFixed(2)}R`
                          : '—'}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-ink-muted">
                        {trade.status}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Trade Detail Drawer Modal */}
      {selectedTrade && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-end"
          onClick={() => setSelectedTrade(null)}
        >
          <div
            className="w-full max-w-lg h-full bg-[#0c0e11] border-l border-hairline-strong overflow-y-auto p-6 sm:p-8 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-hairline">
                <div>
                  <div className="text-xs font-mono text-lime-accent">
                    {selectedTrade.id} · DEMO ENTRY
                  </div>
                  <h2 className="text-2xl font-semibold text-ink mt-1">
                    {selectedTrade.pair}
                  </h2>
                  <div className="text-xs font-mono text-ink-muted mt-1">
                    {selectedTrade.exchange} · {selectedTrade.market} · {selectedTrade.side} · {selectedTrade.leverage}× Leverage
                  </div>
                </div>
                <button
                  onClick={() => setSelectedTrade(null)}
                  aria-label="Close trade details"
                  className="p-2 border border-hairline text-ink-muted hover:text-ink cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-y-5 gap-x-6 py-6 border-b border-hairline text-sm">
                <div>
                  <div className="text-[11px] font-mono text-ink-subtle">Date Logged</div>
                  <div className="font-mono text-ink mt-1">{selectedTrade.date}</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-ink-subtle">Status</div>
                  <div className="text-ink mt-1">{selectedTrade.status}</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-ink-subtle">Entry Price</div>
                  <div className="font-mono tabular-nums text-ink mt-1">
                    {formatPrice(selectedTrade.entryPrice)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-ink-subtle">Exit Price</div>
                  <div className="font-mono tabular-nums text-ink mt-1">
                    {selectedTrade.exitPrice !== null ? formatPrice(selectedTrade.exitPrice) : 'Position Open'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-ink-subtle">Stop Loss</div>
                  <div className="font-mono tabular-nums text-loss mt-1">
                    {formatPrice(selectedTrade.stopLoss)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-ink-subtle">Take Profit</div>
                  <div className="font-mono tabular-nums text-lime-accent mt-1">
                    {formatPrice(selectedTrade.takeProfit)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-ink-subtle">Notional Size</div>
                  <div className="font-mono tabular-nums text-ink mt-1">
                    {formatCurrency(selectedTrade.positionSizeUsd)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-ink-subtle">Est. Fees</div>
                  <div className="font-mono tabular-nums text-ink-muted mt-1">
                    {formatCurrency(selectedTrade.feesUsd)}
                  </div>
                </div>
              </div>

              <div className="py-6 border-b border-hairline">
                <div className="text-[11px] font-mono text-ink-subtle mb-2">
                  Simulated Outcome (DEMO)
                </div>
                <div className="flex items-baseline gap-4">
                  <span
                    className={`text-3xl font-semibold font-mono tabular-nums ${
                      selectedTrade.pnlUsd === null
                        ? 'text-ink-muted'
                        : selectedTrade.pnlUsd >= 0
                        ? 'text-lime-accent'
                        : 'text-loss'
                    }`}
                  >
                    {selectedTrade.pnlUsd !== null
                      ? formatCurrency(selectedTrade.pnlUsd, true)
                      : 'Open'}
                  </span>
                  {selectedTrade.pnlPercent !== null && (
                    <span className="text-sm font-mono tabular-nums text-ink-muted">
                      {formatPercent(selectedTrade.pnlPercent)}
                    </span>
                  )}
                  {selectedTrade.rMultiple !== null && (
                    <span className="text-sm font-mono tabular-nums text-ink">
                      {selectedTrade.rMultiple > 0 ? '+' : ''}
                      {selectedTrade.rMultiple.toFixed(2)}R
                    </span>
                  )}
                </div>
              </div>

              <div className="py-6 space-y-4">
                <div>
                  <div className="text-[11px] font-mono text-ink-subtle mb-1">Setup Tag</div>
                  <div className="text-sm font-medium text-ink">{selectedTrade.setup}</div>
                </div>
                <div>
                  <div className="text-[11px] font-mono text-ink-subtle mb-1">Execution Notes</div>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {selectedTrade.notes}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-hairline text-xs font-mono text-ink-subtle">
              Placeholder demo trade record created for frontend review. Never represents real investor performance.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
