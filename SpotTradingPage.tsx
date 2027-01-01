import { ArrowRight } from 'lucide-react';
import { SPOT_FRAMEWORKS } from '../data/demoData';
import { formatCurrency, formatPrice } from '../lib/format';
import { PageRoute, TradeRecord } from '../types';

interface SpotTradingPageProps {
  trades: TradeRecord[];
  onNavigate: (route: PageRoute) => void;
}

export function SpotTradingPage({ trades, onNavigate }: SpotTradingPageProps) {
  const spotTrades = trades.filter((t) => t.market === 'Spot');
  const closedSpot = spotTrades.filter((t) => t.pnlUsd !== null);
  const netSpotPnl = closedSpot.reduce((acc, t) => acc + (t.pnlUsd ?? 0), 0);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-hairline">
        <div>
          <div className="text-xs font-mono text-lime-accent mb-2">
            Spot Trading · DEMO FRAMEWORK
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-ink">
            Unlevered Spot Allocation
          </h1>
          <p className="text-sm sm:text-base text-ink-muted mt-3 max-w-2xl">
            How Margin &amp; Co. structures spot accumulation logs with zero margin debt, explicit fee tracking, and multi-week structural invalidation.
          </p>
        </div>

        {/* Switch between Spot & Futures */}
        <div className="inline-flex bg-surface border border-hairline p-1 self-start lg:self-auto">
          <button
            onClick={() => onNavigate('spot')}
            className="px-4 py-2 text-xs font-semibold bg-lime-accent text-[#070809] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Spot Trading
          </button>
          <button
            onClick={() => onNavigate('futures')}
            className="px-4 py-2 text-xs font-medium text-ink-muted hover:text-ink whitespace-nowrap shrink-0 cursor-pointer"
          >
            Futures Trading
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-x border-hairline bg-surface divide-x divide-y lg:divide-y-0 divide-hairline">
        <div className="p-6">
          <div className="text-[11px] font-mono text-ink-subtle">Leverage Deployed</div>
          <div className="text-2xl font-semibold font-mono text-ink mt-2">1.0×</div>
          <div className="text-xs text-ink-muted mt-1">Fully funded spot only</div>
        </div>
        <div className="p-6">
          <div className="text-[11px] font-mono text-ink-subtle">Spot Journal Rows · DEMO</div>
          <div className="text-2xl font-semibold font-mono tabular-nums text-ink mt-2">
            {spotTrades.length}
          </div>
          <div className="text-xs text-ink-muted mt-1">Sample entries logged</div>
        </div>
        <div className="p-6">
          <div className="text-[11px] font-mono text-ink-subtle">Closed Spot P&amp;L · DEMO</div>
          <div className="text-2xl font-semibold font-mono tabular-nums text-lime-accent mt-2">
            {formatCurrency(netSpotPnl, true)}
          </div>
          <div className="text-xs text-ink-muted mt-1">Placeholder subset total</div>
        </div>
        <div className="p-6">
          <div className="text-[11px] font-mono text-ink-subtle">Annual Spot Win Rate · DEMO</div>
          <div className="text-2xl font-semibold font-mono tabular-nums text-ink mt-2">
            64.0%
          </div>
          <div className="text-xs text-ink-muted mt-1">12-month demo benchmark</div>
        </div>
      </div>

      {/* Methodology Grid */}
      <section className="py-16 border-b border-hairline">
        <div className="mb-10">
          <div className="text-xs font-mono text-ink-subtle mb-2">
            Execution Principles
          </div>
          <h2 className="text-2xl font-semibold text-ink">
            Four rules governing every logged spot position
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-hairline border border-hairline">
          {SPOT_FRAMEWORKS.map((item) => (
            <div key={item.number} className="bg-surface p-8">
              <div className="text-xs font-mono text-lime-accent tabular-nums">
                {item.number}
              </div>
              <h3 className="text-xl font-semibold text-ink mt-3">
                {item.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed mt-3">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Spot Demo Log */}
      <section className="pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono text-ink-subtle mb-1">
              Spot Ledger · DEMO DATA
            </div>
            <h2 className="text-2xl font-semibold text-ink">
              Sample spot positions
            </h2>
          </div>
          <button
            onClick={() => onNavigate('journal')}
            className="text-sm font-medium text-lime-accent hover:text-lime-accent-hover inline-flex items-center gap-1.5 cursor-pointer"
          >
            Filter full journal
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-surface border border-hairline overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-hairline bg-[#0a0c0f] text-[11px] font-mono text-ink-subtle whitespace-nowrap">
                <th className="text-left px-5 py-3 font-medium">ID / Date</th>
                <th className="text-left px-5 py-3 font-medium">Pair &amp; Exchange</th>
                <th className="text-left px-5 py-3 font-medium">Setup</th>
                <th className="text-right px-5 py-3 font-medium">Entry</th>
                <th className="text-right px-5 py-3 font-medium">Exit</th>
                <th className="text-right px-5 py-3 font-medium">P&amp;L (DEMO)</th>
                <th className="text-left px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline whitespace-nowrap">
              {spotTrades.map((trade) => (
                <tr key={trade.id} className="hover:bg-surface-elevated/60 transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-mono text-xs text-ink">{trade.id}</div>
                    <div className="font-mono text-[11px] text-ink-subtle">{trade.date}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-medium text-ink">{trade.pair}</div>
                    <div className="text-[11px] text-ink-subtle">{trade.exchange}</div>
                  </td>
                  <td className="px-5 py-4 text-xs text-ink-muted">{trade.setup}</td>
                  <td className="px-5 py-4 text-right font-mono tabular-nums text-xs text-ink">
                    {formatPrice(trade.entryPrice)}
                  </td>
                  <td className="px-5 py-4 text-right font-mono tabular-nums text-xs text-ink-muted">
                    {trade.exitPrice !== null ? formatPrice(trade.exitPrice) : 'Open'}
                  </td>
                  <td
                    className={`px-5 py-4 text-right font-mono tabular-nums text-xs font-medium ${
                      trade.pnlUsd === null
                        ? 'text-ink-subtle'
                        : trade.pnlUsd >= 0
                        ? 'text-lime-accent'
                        : 'text-loss'
                    }`}
                  >
                    {trade.pnlUsd !== null ? formatCurrency(trade.pnlUsd, true) : '—'}
                  </td>
                  <td className="px-5 py-4 text-xs text-ink-muted">{trade.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
