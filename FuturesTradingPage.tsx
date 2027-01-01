import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FUTURES_GUARDRAILS } from '../data/demoData';
import { formatCurrency, formatPrice } from '../lib/format';
import { PageRoute, TradeRecord } from '../types';

interface FuturesTradingPageProps {
  trades: TradeRecord[];
  onNavigate: (route: PageRoute) => void;
}

export function FuturesTradingPage({ trades, onNavigate }: FuturesTradingPageProps) {
  const futuresTrades = trades.filter((t) => t.market === 'Futures');

  // Educational Position Sizing Calculator (local client math)
  const [accountSize, setAccountSize] = useState('25000');
  const [riskPct, setRiskPct] = useState('1');
  const [entryPrice, setEntryPrice] = useState('92000');
  const [stopPrice, setStopPrice] = useState('89800');
  const [leverage, setLeverage] = useState('3');

  const calc = useMemo(() => {
    const acct = Math.max(0, Number(accountSize) || 0);
    const rPct = Math.max(0, Number(riskPct) || 0);
    const entry = Math.max(0, Number(entryPrice) || 0);
    const stop = Math.max(0, Number(stopPrice) || 0);
    const lev = Math.max(1, Number(leverage) || 1);

    const riskDollars = acct * (rPct / 100);
    const priceDiff = Math.abs(entry - stop);
    const stopPct = entry > 0 ? (priceDiff / entry) * 100 : 0;
    const units = priceDiff > 0 ? riskDollars / priceDiff : 0;
    const notional = units * entry;
    const marginRequired = notional / lev;
    const direction = entry >= stop ? 'Long' : 'Short';

    return { riskDollars, stopPct, units, notional, marginRequired, direction };
  }, [accountSize, riskPct, entryPrice, stopPrice, leverage]);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-hairline">
        <div>
          <div className="text-xs font-mono text-lime-accent mb-2">
            Futures Trading · DEMO GUARDRAILS
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-ink">
            Perpetual Futures &amp; Risk Control
          </h1>
          <p className="text-sm sm:text-base text-ink-muted mt-3 max-w-2xl">
            Derivatives amplify both outcome and error. Margin &amp; Co. documents hard stop invalidation, isolated margin limits, and funding awareness across every demo futures trade.
          </p>
        </div>

        <div className="inline-flex bg-surface border border-hairline p-1 self-start lg:self-auto">
          <button
            onClick={() => onNavigate('spot')}
            className="px-4 py-2 text-xs font-medium text-ink-muted hover:text-ink whitespace-nowrap shrink-0 cursor-pointer"
          >
            Spot Trading
          </button>
          <button
            onClick={() => onNavigate('futures')}
            className="px-4 py-2 text-xs font-semibold bg-lime-accent text-[#070809] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Futures Trading
          </button>
        </div>
      </div>

      {/* Risk Guardrails */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-x border-hairline bg-surface divide-y sm:divide-y-0 sm:divide-x divide-hairline">
        {FUTURES_GUARDRAILS.map((item) => (
          <div key={item.label} className="p-6">
            <div className="text-[11px] font-mono text-ink-subtle">{item.label}</div>
            <div className="text-2xl font-semibold font-mono text-ink mt-2">
              {item.value}
            </div>
            <p className="text-xs text-ink-muted leading-relaxed mt-2">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Educational Position Sizing Calculator */}
      <section className="py-16 border-b border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs font-mono text-ink-subtle mb-2">
              Educational Tool
            </div>
            <h2 className="text-2xl font-semibold text-ink">
              Position Sizing Calculator
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed mt-3">
              Size every trade backwards from maximum acceptable dollar loss. Adjusting leverage only changes required margin—it should never alter your stop-loss risk.
            </p>
            <div className="mt-6 p-4 bg-surface border border-hairline text-xs font-mono text-ink-muted">
              Formula: Units = (Equity × Risk %) ÷ |Entry − Stop|
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface border border-hairline p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs font-mono text-ink-subtle">Account Equity (USD)</span>
                <input
                  type="number"
                  value={accountSize}
                  onChange={(e) => setAccountSize(e.target.value)}
                  className="mt-1.5 w-full h-11 px-3 bg-obsidian border border-hairline text-sm font-mono tabular-nums text-ink focus:border-lime-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-mono text-ink-subtle">Risk Per Trade (%)</span>
                <input
                  type="number"
                  step="0.25"
                  value={riskPct}
                  onChange={(e) => setRiskPct(e.target.value)}
                  className="mt-1.5 w-full h-11 px-3 bg-obsidian border border-hairline text-sm font-mono tabular-nums text-ink focus:border-lime-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-mono text-ink-subtle">Entry Price (USD)</span>
                <input
                  type="number"
                  value={entryPrice}
                  onChange={(e) => setEntryPrice(e.target.value)}
                  className="mt-1.5 w-full h-11 px-3 bg-obsidian border border-hairline text-sm font-mono tabular-nums text-ink focus:border-lime-accent focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-mono text-ink-subtle">Stop-Loss Price (USD)</span>
                <input
                  type="number"
                  value={stopPrice}
                  onChange={(e) => setStopPrice(e.target.value)}
                  className="mt-1.5 w-full h-11 px-3 bg-obsidian border border-hairline text-sm font-mono tabular-nums text-ink focus:border-lime-accent focus:outline-none"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="text-xs font-mono text-ink-subtle">Margin Leverage (×)</span>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={leverage}
                  onChange={(e) => setLeverage(e.target.value)}
                  className="mt-3 w-full accent-[#a5ff43] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-ink-subtle mt-1">
                  <span>1× (Conservative)</span>
                  <span className="text-lime-accent">{leverage}× Selected</span>
                  <span>10× (High risk)</span>
                </div>
              </label>
            </div>

            <div className="mt-8 pt-6 border-t border-hairline grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <div className="text-[11px] font-mono text-ink-subtle">Max Dollar Risk</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-loss mt-1">
                  {formatCurrency(calc.riskDollars)}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-ink-subtle">Stop Distance ({calc.direction})</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-ink mt-1">
                  {calc.stopPct.toFixed(2)}%
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-ink-subtle">Notional Size</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-ink mt-1">
                  {formatCurrency(calc.notional)}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-mono text-ink-subtle">Est. Margin Needed</div>
                <div className="text-lg font-semibold font-mono tabular-nums text-lime-accent mt-1">
                  {formatCurrency(calc.marginRequired)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Futures Demo Log */}
      <section className="pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono text-ink-subtle mb-1">
              Futures Ledger · DEMO DATA
            </div>
            <h2 className="text-2xl font-semibold text-ink">
              Sample perpetual futures entries
            </h2>
          </div>
          <button
            onClick={() => onNavigate('journal')}
            className="text-sm font-medium text-lime-accent hover:text-lime-accent-hover inline-flex items-center gap-1.5 cursor-pointer"
          >
            Open full journal
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-surface border border-hairline overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-hairline bg-[#0a0c0f] text-[11px] font-mono text-ink-subtle whitespace-nowrap">
                <th className="text-left px-5 py-3 font-medium">ID / Date</th>
                <th className="text-left px-5 py-3 font-medium">Pair &amp; Exchange</th>
                <th className="text-left px-5 py-3 font-medium">Side / Lev</th>
                <th className="text-right px-5 py-3 font-medium">Entry</th>
                <th className="text-right px-5 py-3 font-medium">Stop</th>
                <th className="text-right px-5 py-3 font-medium">P&amp;L (DEMO)</th>
                <th className="text-right px-5 py-3 font-medium">R</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline whitespace-nowrap">
              {futuresTrades.map((trade) => (
                <tr key={trade.id} className="hover:bg-surface-elevated/60 transition-colors">
                  <td className="px-5 py-4">
                    <div className="font-mono text-xs text-ink">{trade.id}</div>
                    <div className="font-mono text-[11px] text-ink-subtle">{trade.date}</div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-medium text-ink">{trade.pair}</div>
                    <div className="text-[11px] text-ink-subtle">{trade.exchange}</div>
                  </td>
                  <td className="px-5 py-4 font-mono text-xs">
                    <span className={trade.side === 'Long' ? 'text-lime-accent' : 'text-loss'}>
                      {trade.side}
                    </span>
                    <span className="text-ink-subtle ml-1.5">{trade.leverage}×</span>
                  </td>
                  <td className="px-5 py-4 text-right font-mono tabular-nums text-xs text-ink">
                    {formatPrice(trade.entryPrice)}
                  </td>
                  <td className="px-5 py-4 text-right font-mono tabular-nums text-xs text-loss">
                    {formatPrice(trade.stopLoss)}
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
                    {trade.pnlUsd !== null ? formatCurrency(trade.pnlUsd, true) : 'Open'}
                  </td>
                  <td
                    className={`px-5 py-4 text-right font-mono tabular-nums text-xs ${
                      trade.rMultiple === null
                        ? 'text-ink-subtle'
                        : trade.rMultiple >= 0
                        ? 'text-lime-accent'
                        : 'text-loss'
                    }`}
                  >
                    {trade.rMultiple !== null
                      ? `${trade.rMultiple > 0 ? '+' : ''}${trade.rMultiple.toFixed(2)}R`
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
