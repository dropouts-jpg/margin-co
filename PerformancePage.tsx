import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight } from 'lucide-react';
import { MONTHLY_PERFORMANCE, SPOT_VS_FUTURES_DATA } from '../data/demoData';
import { formatCurrency } from '../lib/format';
import { PageRoute, TradeRecord } from '../types';

interface PerformancePageProps {
  trades: TradeRecord[];
  onNavigate: (route: PageRoute) => void;
}

type ViewScope = 'combined' | 'spot' | 'futures';

export function PerformancePage({ trades, onNavigate }: PerformancePageProps) {
  const [scope, setScope] = useState<ViewScope>('combined');

  const summary = useMemo(() => {
    const totalPnl = MONTHLY_PERFORMANCE.reduce((acc, m) => {
      if (scope === 'spot') return acc + m.spotPnl;
      if (scope === 'futures') return acc + m.futuresPnl;
      return acc + m.pnlUsd;
    }, 0);

    const totalTrades =
      scope === 'spot'
        ? 108
        : scope === 'futures'
        ? 122
        : MONTHLY_PERFORMANCE.reduce((a, b) => a + b.trades, 0);

    const winRate =
      scope === 'spot'
        ? 64.0
        : scope === 'futures'
        ? 53.0
        : Math.round(
            (MONTHLY_PERFORMANCE.reduce((a, b) => a + b.winRate, 0) /
              MONTHLY_PERFORMANCE.length) *
              10
          ) / 10;

    const maxDrawdown =
      scope === 'spot' ? -3.4 : scope === 'futures' ? -6.9 : -5.8;

    const loggedDemoCount = trades.length;

    return { totalPnl, totalTrades, winRate, maxDrawdown, loggedDemoCount };
  }, [scope, trades.length]);

  const chartMonthlyData = useMemo(() => {
    return MONTHLY_PERFORMANCE.map((m) => ({
      ...m,
      activePnl:
        scope === 'spot'
          ? m.spotPnl
          : scope === 'futures'
          ? m.futuresPnl
          : m.pnlUsd,
    }));
  }, [scope]);

  const tooltipStyle = {
    backgroundColor: '#111419',
    border: '1px solid #2c313b',
    borderRadius: '0px',
    color: '#f4f6f8',
    fontSize: '12px',
    fontFamily: 'JetBrains Mono, monospace',
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-hairline">
        <div>
          <div className="text-xs font-mono text-lime-accent mb-2">
            Performance Dashboard · DEMO DATA
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-ink">
            Simulated 12-Month Performance Review
          </h1>
          <p className="text-sm sm:text-base text-ink-muted mt-3 max-w-2xl">
            Every figure and chart below uses placeholder demo data for interface preview only. Live broker or exchange records are not connected in this version.
          </p>
        </div>

        {/* Scope Segmented Control */}
        <div
          role="tablist"
          aria-label="Performance scope filter"
          className="inline-flex bg-surface border border-hairline p-1 self-start lg:self-auto"
        >
          {(
            [
              { id: 'combined', label: 'Combined' },
              { id: 'spot', label: 'Spot' },
              { id: 'futures', label: 'Futures' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={scope === item.id}
              onClick={() => setScope(item.id)}
              className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scope === item.id
                  ? 'bg-lime-accent text-[#070809] font-semibold'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-x border-hairline bg-surface divide-x divide-y lg:divide-y-0 divide-hairline">
        <div className="p-6">
          <div className="text-[11px] font-mono text-ink-subtle">
            Net P&amp;L · DEMO
          </div>
          <div className="text-2xl sm:text-3xl font-semibold font-mono tabular-nums text-lime-accent mt-2">
            {formatCurrency(summary.totalPnl, true)}
          </div>
          <div className="text-xs text-ink-muted mt-1">
            {scope === 'combined' ? 'Spot + Futures sample' : `${scope} ledger sample`}
          </div>
        </div>

        <div className="p-6">
          <div className="text-[11px] font-mono text-ink-subtle">
            Win Rate · DEMO
          </div>
          <div className="text-2xl sm:text-3xl font-semibold font-mono tabular-nums text-ink mt-2">
            {summary.winRate.toFixed(1)}%
          </div>
          <div className="text-xs text-ink-muted mt-1">
            Rolling 12-month placeholder
          </div>
        </div>

        <div className="p-6">
          <div className="text-[11px] font-mono text-ink-subtle">
            Max Drawdown · DEMO
          </div>
          <div className="text-2xl sm:text-3xl font-semibold font-mono tabular-nums text-loss mt-2">
            {summary.maxDrawdown.toFixed(1)}%
          </div>
          <div className="text-xs text-ink-muted mt-1">
            Peak-to-trough simulated decline
          </div>
        </div>

        <div className="p-6">
          <div className="text-[11px] font-mono text-ink-subtle">
            Total Trades · DEMO
          </div>
          <div className="text-2xl sm:text-3xl font-semibold font-mono tabular-nums text-ink mt-2">
            {summary.totalTrades}
          </div>
          <div className="text-xs text-ink-muted mt-1">
            {summary.loggedDemoCount} rows inside preview journal
          </div>
        </div>
      </div>

      {/* Primary Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-8">
        {/* Monthly P&L Bar Chart */}
        <div className="lg:col-span-7 bg-surface border border-hairline p-6">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-semibold text-ink">
                Monthly Net P&amp;L
              </h2>
              <div className="text-xs font-mono text-ink-subtle mt-1">
                DEMO USD figures · {scope.toUpperCase()} view
              </div>
            </div>
            <span className="text-xs font-mono text-ink-muted">
              Green = Gain · Red = Loss
            </span>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartMonthlyData}>
                <CartesianGrid stroke="#20242b" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#98a0ad', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: '#20242b' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#98a0ad', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <ReferenceLine y={0} stroke="#363c46" />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value: unknown) => [formatCurrency(Number(value), true), 'Demo P&L']}
                />
                <Bar dataKey="activePnl" maxBarSize={36}>
                  {chartMonthlyData.map((entry) => (
                    <Cell
                      key={entry.month}
                      fill={entry.activePnl >= 0 ? '#a5ff43' : '#f05252'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Win Rate Line Chart */}
        <div className="lg:col-span-5 bg-surface border border-hairline p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-ink">
              Monthly Win Rate
            </h2>
            <div className="text-xs font-mono text-ink-subtle mt-1">
              DEMO percentage · 50% baseline reference
            </div>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_PERFORMANCE}>
                <CartesianGrid stroke="#20242b" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#98a0ad', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: '#20242b' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[30, 80]}
                  tick={{ fill: '#98a0ad', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}%`}
                />
                <ReferenceLine y={50} stroke="#68707d" strokeDasharray="4 4" />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value: unknown) => [`${Number(value)}%`, 'Demo Win Rate']}
                />
                <Line
                  type="monotone"
                  dataKey="winRate"
                  stroke="#a5ff43"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#a5ff43', strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Drawdown Area Chart */}
        <div className="lg:col-span-6 bg-surface border border-hairline p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-ink">
              Drawdown Profile
            </h2>
            <div className="text-xs font-mono text-ink-subtle mt-1">
              DEMO peak-to-trough percentage · Max −5.8%
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_PERFORMANCE}>
                <defs>
                  <linearGradient id="ddGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f05252" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#f05252" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#20242b" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#98a0ad', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: '#20242b' }}
                  tickLine={false}
                />
                <YAxis
                  domain={[-8, 0]}
                  tick={{ fill: '#98a0ad', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value: unknown) => [`${Number(value)}%`, 'Demo Drawdown']}
                />
                <Area
                  type="monotone"
                  dataKey="drawdownPct"
                  stroke="#f05252"
                  strokeWidth={2}
                  fill="url(#ddGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Spot vs Futures Comparison */}
        <div className="lg:col-span-6 bg-surface border border-hairline p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-ink">
              Spot vs. Futures Breakdown
            </h2>
            <div className="text-xs font-mono text-ink-subtle mt-1">
              DEMO monthly P&amp;L comparison (USD)
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_PERFORMANCE}>
                <CartesianGrid stroke="#20242b" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#98a0ad', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: '#20242b' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#98a0ad', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <ReferenceLine y={0} stroke="#363c46" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend
                  wrapperStyle={{ fontSize: '12px', fontFamily: 'JetBrains Mono', color: '#98a0ad' }}
                />
                <Bar dataKey="spotPnl" name="Spot (Demo)" fill="#a5ff43" maxBarSize={18} />
                <Bar dataKey="futuresPnl" name="Futures (Demo)" fill="#586375" maxBarSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Total Trades & Summary Table */}
      <div className="mt-8 bg-surface border border-hairline overflow-hidden">
        <div className="p-6 border-b border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-ink">
              Spot vs. Futures Metric Summary
            </h2>
            <p className="text-xs font-mono text-ink-subtle mt-1">
              DEMO placeholders illustrating comparative reporting columns
            </p>
          </div>
          <button
            onClick={() => onNavigate('journal')}
            className="text-sm font-medium text-lime-accent hover:text-lime-accent-hover inline-flex items-center gap-1.5 cursor-pointer"
          >
            Open Trade Journal
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-hairline text-xs font-mono text-ink-subtle bg-[#0a0c0f]">
                <th className="text-left px-6 py-3 font-medium">Metric (DEMO)</th>
                <th className="text-right px-6 py-3 font-medium">Spot Ledger</th>
                <th className="text-right px-6 py-3 font-medium">Futures Ledger</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {SPOT_VS_FUTURES_DATA.map((row) => (
                <tr key={row.metric} className="hover:bg-surface-elevated/50 transition-colors">
                  <td className="px-6 py-4 text-ink font-medium">{row.metric}</td>
                  <td className="px-6 py-4 text-right font-mono tabular-nums text-ink">
                    {row.metric.includes('R-Multiple') ? `${row.spot.toFixed(2)}R` : row.metric.includes('%') ? `${row.spot}%` : row.spot}
                  </td>
                  <td className="px-6 py-4 text-right font-mono tabular-nums text-ink-muted">
                    {row.metric.includes('R-Multiple') ? `${row.futures.toFixed(2)}R` : row.metric.includes('%') ? `${row.futures}%` : row.futures}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Explicit Demo Equity Curve */}
      <div className="mt-8 bg-surface border border-hairline p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-ink">
              Simulated Equity Curve
            </h2>
            <div className="text-xs font-mono text-ink-subtle mt-1">
              DEMO starting base: $50,000 · Ending preview: $67,940
            </div>
          </div>
          <span className="text-xs font-mono text-ink-muted">
            Illustration only · Not audited returns
          </span>
        </div>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={MONTHLY_PERFORMANCE}>
              <defs>
                <linearGradient id="eqGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a5ff43" stopOpacity={0.22} />
                  <stop offset="100%" stopColor="#a5ff43" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#20242b" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: '#98a0ad', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={{ stroke: '#20242b' }}
                tickLine={false}
              />
              <YAxis
                domain={[48000, 72000]}
                tick={{ fill: '#98a0ad', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value: unknown) => [formatCurrency(Number(value)), 'Demo Equity']}
              />
              <Area
                type="monotone"
                dataKey="equity"
                stroke="#a5ff43"
                strokeWidth={2}
                fill="url(#eqGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
