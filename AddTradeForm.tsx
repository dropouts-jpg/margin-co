import { FormEvent, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { formatCurrency } from '../../lib/format';
import { ExchangeName, MarketType, TradeRecord, TradeSide, TradeStatus } from '../../types';

interface AddTradeFormProps {
  onAddTrade: (trade: TradeRecord) => void;
  existingCount: number;
}

export function AddTradeForm({ onAddTrade, existingCount }: AddTradeFormProps) {
  const [market, setMarket] = useState<MarketType>('Spot');
  const [pair, setPair] = useState('BTC/USDT');
  const [exchange, setExchange] = useState<ExchangeName>('Binance');
  const [side, setSide] = useState<TradeSide>('Long');
  const [leverage, setLeverage] = useState('3');
  const [date, setDate] = useState('2027-01-01');
  const [entryPrice, setEntryPrice] = useState('94000');
  const [exitPrice, setExitPrice] = useState('');
  const [stopLoss, setStopLoss] = useState('91800');
  const [takeProfit, setTakeProfit] = useState('98800');
  const [positionSizeUsd, setPositionSizeUsd] = useState('12000');
  const [feesUsd, setFeesUsd] = useState('12');
  const [status, setStatus] = useState<TradeStatus>('Open');
  const [setup, setSetup] = useState('Range Breakout Retest');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const preview = useMemo(() => {
    const entry = Number(entryPrice) || 0;
    const stop = Number(stopLoss) || 0;
    const tp = Number(takeProfit) || 0;
    const exit = exitPrice.trim() ? Number(exitPrice) : null;
    const size = Number(positionSizeUsd) || 0;
    const fees = Number(feesUsd) || 0;
    const lev = market === 'Spot' ? 1 : Math.max(1, Number(leverage) || 1);

    const stopDistPct = entry > 0 ? Math.abs(entry - stop) / entry : 0;
    const plannedRiskUsd = size * stopDistPct;
    const tpDistPct = entry > 0 ? Math.abs(tp - entry) / entry : 0;
    const plannedRR = stopDistPct > 0 ? tpDistPct / stopDistPct : 0;

    let pnlUsd: number | null = null;
    let pnlPct: number | null = null;
    let rMult: number | null = null;

    if (exit !== null && entry > 0) {
      const direction = side === 'Long' ? 1 : -1;
      const rawReturn = ((exit - entry) / entry) * direction;
      pnlUsd = Math.round((size * rawReturn - fees) * 100) / 100;
      pnlPct = Math.round(rawReturn * lev * 10000) / 100;
      rMult = plannedRiskUsd > 0 ? Math.round((pnlUsd / plannedRiskUsd) * 100) / 100 : null;
    }

    const marginUsed = size / lev;

    return { plannedRiskUsd, plannedRR, marginUsed, pnlUsd, pnlPct, rMult, lev };
  }, [entryPrice, stopLoss, takeProfit, exitPrice, positionSizeUsd, feesUsd, market, leverage, side]);

  const handleMarketSwitch = (next: MarketType) => {
    setMarket(next);
    if (next === 'Spot') {
      setSide('Long');
      setLeverage('1');
    } else if (leverage === '1') {
      setLeverage('3');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const entry = Number(entryPrice);
    const stop = Number(stopLoss);
    const tp = Number(takeProfit);
    const size = Number(positionSizeUsd);

    if (!pair.trim() || !entry || entry <= 0 || !size || size <= 0) {
      setError('Enter a valid trading pair, entry price, and position size.');
      return;
    }

    setError('');

    const newTrade: TradeRecord = {
      id: `DM-${1043 + existingCount}`,
      date,
      pair: pair.trim().toUpperCase(),
      exchange,
      market,
      side,
      leverage: preview.lev,
      entryPrice: entry,
      exitPrice: exitPrice.trim() ? Number(exitPrice) : null,
      stopLoss: stop || 0,
      takeProfit: tp || 0,
      positionSizeUsd: size,
      feesUsd: Number(feesUsd) || 0,
      pnlUsd: status === 'Open' ? null : preview.pnlUsd,
      pnlPercent: status === 'Open' ? null : preview.pnlPct,
      rMultiple: status === 'Open' ? null : preview.rMult,
      status,
      setup: setup.trim() || 'Manual Demo Log',
      notes: notes.trim() || 'Logged manually through Admin Dashboard preview form.',
      isDemo: true,
    };

    onAddTrade(newTrade);
    setSuccessMsg(`Added ${newTrade.id} (${newTrade.market} ${newTrade.pair}) to demo journal state.`);
    setExitPrice('');
    setNotes('');
  };

  const inputClass =
    'mt-1.5 w-full h-11 px-3 bg-obsidian border border-hairline text-sm font-mono text-ink placeholder:text-ink-subtle focus:border-lime-accent focus:outline-none';

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      <form onSubmit={handleSubmit} className="xl:col-span-8 bg-surface border border-hairline p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-hairline">
          <div>
            <h2 className="text-xl font-semibold text-ink">
              Log Manual Demo Trade
            </h2>
            <p className="text-xs font-mono text-ink-subtle mt-1">
              Local preview state only · Marked DEMO inside Trade Journal
            </p>
          </div>

          {/* Spot / Futures Segmented Toggle */}
          <div className="inline-flex bg-obsidian border border-hairline p-1 self-start sm:self-auto">
            {(['Spot', 'Futures'] as MarketType[]).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => handleMarketSwitch(type)}
                className={`px-5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  market === type
                    ? 'bg-lime-accent text-[#070809]'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <label className="block">
            <span className="text-xs font-mono text-ink-subtle">Trading Pair</span>
            <input
              type="text"
              value={pair}
              onChange={(e) => setPair(e.target.value)}
              placeholder="BTC/USDT"
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="text-xs font-mono text-ink-subtle">Exchange</span>
            <select
              value={exchange}
              onChange={(e) => setExchange(e.target.value as ExchangeName)}
              className={`${inputClass} cursor-pointer`}
            >
              <option value="Binance">Binance</option>
              <option value="Bybit">Bybit</option>
              <option value="OKX">OKX</option>
              <option value="Coinbase">Coinbase</option>
              <option value="Hyperliquid">Hyperliquid</option>
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-mono text-ink-subtle">Trade Date</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={inputClass}
            />
          </label>

          {market === 'Futures' && (
            <>
              <div className="block">
                <span className="text-xs font-mono text-ink-subtle">Direction</span>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {(['Long', 'Short'] as TradeSide[]).map((dir) => (
                    <button
                      key={dir}
                      type="button"
                      onClick={() => setSide(dir)}
                      className={`h-11 text-xs font-semibold border transition-colors cursor-pointer ${
                        side === dir
                          ? dir === 'Long'
                            ? 'bg-lime-accent/15 border-lime-accent text-lime-accent'
                            : 'bg-loss/15 border-loss text-loss'
                          : 'bg-obsidian border-hairline text-ink-muted hover:text-ink'
                      }`}
                    >
                      {dir}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="text-xs font-mono text-ink-subtle">Leverage (×)</span>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={leverage}
                  onChange={(e) => setLeverage(e.target.value)}
                  className={inputClass}
                />
              </label>
            </>
          )}

          <label className="block">
            <span className="text-xs font-mono text-ink-subtle">Status</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as TradeStatus)}
              className={`${inputClass} cursor-pointer`}
            >
              <option value="Open">Open</option>
              <option value="Closed">Closed</option>
              <option value="Stopped Out">Stopped Out</option>
              <option value="Breakeven">Breakeven</option>
            </select>
          </label>

          <label className="block">
            <span className="text-xs font-mono text-ink-subtle">Entry Price (USD)</span>
            <input
              type="number"
              step="any"
              value={entryPrice}
              onChange={(e) => setEntryPrice(e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="text-xs font-mono text-ink-subtle">Exit Price (Optional)</span>
            <input
              type="number"
              step="any"
              value={exitPrice}
              onChange={(e) => setExitPrice(e.target.value)}
              placeholder="Leave blank if open"
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="text-xs font-mono text-ink-subtle">Stop Loss (USD)</span>
            <input
              type="number"
              step="any"
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="text-xs font-mono text-ink-subtle">Take Profit (USD)</span>
            <input
              type="number"
              step="any"
              value={takeProfit}
              onChange={(e) => setTakeProfit(e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="text-xs font-mono text-ink-subtle">Notional Size (USD)</span>
            <input
              type="number"
              step="any"
              value={positionSizeUsd}
              onChange={(e) => setPositionSizeUsd(e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="text-xs font-mono text-ink-subtle">Estimated Fees (USD)</span>
            <input
              type="number"
              step="any"
              value={feesUsd}
              onChange={(e) => setFeesUsd(e.target.value)}
              className={inputClass}
            />
          </label>
        </div>

        <label className="block">
          <span className="text-xs font-mono text-ink-subtle">Setup Tag</span>
          <input
            type="text"
            value={setup}
            onChange={(e) => setSetup(e.target.value)}
            placeholder="e.g., Weekly Demand Retest"
            className="mt-1.5 w-full h-11 px-3 bg-obsidian border border-hairline text-sm text-ink placeholder:text-ink-subtle focus:border-lime-accent focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="text-xs font-mono text-ink-subtle">Execution Thesis &amp; Notes</span>
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Document why this entry met invalidation and structure criteria..."
            className="mt-1.5 w-full p-3 bg-obsidian border border-hairline text-sm text-ink placeholder:text-ink-subtle focus:border-lime-accent focus:outline-none resize-y"
          />
        </label>

        {error && (
          <p className="text-xs font-mono text-loss" role="alert">
            {error}
          </p>
        )}

        {successMsg && (
          <div className="flex items-center gap-2 text-xs font-mono text-lime-accent p-3 bg-lime-accent/10 border border-lime-accent/30">
            <Check className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            className="px-6 py-3 text-sm font-semibold bg-lime-accent text-[#070809] hover:bg-lime-accent-hover transition-colors cursor-pointer"
          >
            Save {market} Demo Trade
          </button>
        </div>
      </form>

      {/* Live Risk Preview Column */}
      <aside className="xl:col-span-4 bg-surface border border-hairline p-6 sm:p-8 self-start space-y-6">
        <div>
          <div className="text-xs font-mono text-lime-accent">Live Calculation Preview</div>
          <h3 className="text-lg font-semibold text-ink mt-1">
            {market} · {pair.toUpperCase() || 'PAIR'}
          </h3>
          <div className="text-xs font-mono text-ink-subtle mt-1">
            {side} · {preview.lev}× Margin · {exchange}
          </div>
        </div>

        <div className="space-y-4 pt-5 border-t border-hairline text-sm">
          <div className="flex items-center justify-between">
            <span className="text-ink-muted">Margin Required</span>
            <span className="font-mono tabular-nums text-ink">
              {formatCurrency(preview.marginUsed)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-ink-muted">Planned Risk (at Stop)</span>
            <span className="font-mono tabular-nums text-loss">
              {formatCurrency(preview.plannedRiskUsd)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-ink-muted">Planned R:R Ratio</span>
            <span className="font-mono tabular-nums text-ink">
              {preview.plannedRR.toFixed(2)}R
            </span>
          </div>
          {preview.pnlUsd !== null && (
            <div className="flex items-center justify-between pt-4 border-t border-hairline">
              <span className="text-ink-muted">Calculated Net P&amp;L</span>
              <span
                className={`font-mono tabular-nums font-semibold ${
                  preview.pnlUsd >= 0 ? 'text-lime-accent' : 'text-loss'
                }`}
              >
                {formatCurrency(preview.pnlUsd, true)}
              </span>
            </div>
          )}
        </div>

        <p className="text-xs font-mono text-ink-subtle leading-relaxed pt-4 border-t border-hairline">
          All manually submitted entries are added directly to your browser preview session and clearly marked DEMO. Reloading restores the initial sample dataset.
        </p>
      </aside>
    </div>
  );
}
