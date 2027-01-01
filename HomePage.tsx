import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
} from 'recharts';
import { SafeImage } from '../components/SafeImage';
import { ASSETS } from '../data/demoData';
import { formatPercent, formatPrice } from '../lib/format';
import { MarketSnapshot, PageRoute, ResearchArticle } from '../types';

interface HomePageProps {
  markets: MarketSnapshot[];
  research: ResearchArticle[];
  onNavigate: (route: PageRoute) => void;
  onSelectResearch: (article: ResearchArticle) => void;
}

export function HomePage({
  markets,
  research,
  onNavigate,
  onSelectResearch,
}: HomePageProps) {
  const featuredResearch = research.slice(0, 3);

  return (
    <div className="bg-obsidian">
      {/* Hero Section */}
      <section className="relative border-b border-hairline overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[560px] lg:min-h-[620px]">
            <div className="lg:col-span-6 py-16 lg:py-24 flex flex-col justify-center lg:pr-12 relative z-10">
              <div className="text-xs font-mono text-ink-muted mb-6 flex items-center gap-2">
                <span>Danny Crypto Life</span>
                <span aria-hidden="true">·</span>
                <span className="text-lime-accent">Research &amp; Records</span>
              </div>

              <h1 className="text-[clamp(2.5rem,4.6vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink max-w-xl">
                See the Market. Understand the Risk.
              </h1>

              <p className="text-base sm:text-lg text-ink-muted leading-relaxed mt-6 max-w-lg">
                Transparent trading records, independent crypto research and practical market education.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onNavigate('performance')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-lime-accent text-[#070809] hover:bg-lime-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Performance
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('learn')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-ink border border-hairline-strong hover:border-ink-muted transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Learn Crypto
                </button>
              </div>

              <p className="mt-10 text-xs font-mono text-ink-subtle max-w-md leading-relaxed">
                Preview notice: All market quotes, journal entries, and analytics below are clearly labelled demo data. Margin &amp; Co. does not accept deposits, manage funds, or execute trades.
              </p>
            </div>

            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-full -mx-4 sm:-mx-6 lg:mx-0">
              <SafeImage
                src={ASSETS.heroSculpture}
                alt="Dark obsidian architectural planes representing disciplined market structure"
                className="w-full h-full object-cover object-center"
                fallbackLabel="Margin & Co. Market Architecture"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#070809] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#070809] lg:via-[#070809]/25 lg:to-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full-width Demo Summary Metrics Strip */}
      <section className="border-b border-hairline bg-[#0a0c0f]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-hairline">
            {[
              { label: 'Demo Trades Logged', value: '230', note: '12-month sample' },
              { label: 'Demo Win Rate', value: '58.2%', note: 'Combined Spot & Futures' },
              { label: 'Demo Max Drawdown', value: '−5.8%', note: 'Peak-to-trough preview' },
              { label: 'Demo Avg R-Multiple', value: '+1.49R', note: 'Net of modeled fees' },
            ].map((stat) => (
              <div key={stat.label} className="px-4 sm:px-6 py-7">
                <div className="text-[11px] font-mono text-ink-subtle">
                  {stat.label} · DEMO
                </div>
                <div className="text-2xl sm:text-3xl font-semibold font-mono tabular-nums text-ink mt-2">
                  {stat.value}
                </div>
                <div className="text-xs text-ink-muted mt-1">{stat.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Overview: BTC, ETH, SOL */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-mono text-ink-subtle mb-2">
              Market Overview · DEMO DATA
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
              Major liquid pairs under review
            </h2>
          </div>
          <p className="text-xs font-mono text-ink-muted max-w-sm sm:text-right">
            Simulated snapshot prices displayed until live exchange feeds are connected.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {markets.map((coin) => {
            const isPositive = coin.change24h >= 0;
            const sparkData = coin.sparkline.map((v, idx) => ({ idx, val: v }));
            const strokeColor = isPositive ? '#a5ff43' : '#f05252';

            return (
              <div
                key={coin.symbol}
                className="bg-surface border border-hairline p-6 flex flex-col justify-between hover:border-hairline-strong transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-base font-semibold text-ink">
                        {coin.symbol}
                        <span className="text-ink-subtle font-normal ml-2 text-sm">
                          {coin.name}
                        </span>
                      </div>
                      <div className="text-[11px] font-mono text-ink-subtle mt-1">
                        DEMO · Static preview
                      </div>
                    </div>
                    <span
                      className={`text-xs font-mono tabular-nums font-medium ${
                        isPositive ? 'text-lime-accent' : 'text-loss'
                      }`}
                    >
                      {formatPercent(coin.change24h)}
                    </span>
                  </div>

                  <div className="text-3xl font-semibold font-mono tabular-nums text-ink mt-6">
                    {formatPrice(coin.price)}
                  </div>
                </div>

                <div className="h-16 my-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={sparkData}>
                      <defs>
                        <linearGradient id={`spark-${coin.symbol}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={strokeColor} stopOpacity={0.2} />
                          <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="val"
                        stroke={strokeColor}
                        strokeWidth={1.75}
                        fill={`url(#spark-${coin.symbol})`}
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="pt-4 border-t border-hairline grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="text-ink-subtle font-mono">24h Vol (Demo)</div>
                    <div className="text-ink font-mono tabular-nums mt-0.5">{coin.volume24h}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-ink-subtle font-mono">Funding (Demo)</div>
                    <div className="text-ink font-mono tabular-nums mt-0.5">{coin.fundingRate}</div>
                  </div>
                </div>

                <div className="mt-4 text-xs text-ink-muted">
                  Structure note: {coin.bias}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Methodology Asymmetric Split */}
      <section className="border-y border-hairline bg-[#0a0c0f]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="text-xs font-mono text-ink-subtle mb-3">
                Operating Standard
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-ink leading-tight">
                Built around verifiable process, not headline promises.
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed mt-5">
                Every view on Margin &amp; Co. separates Spot allocation from leveraged Futures execution so drawdowns, fees, and invalidation errors are never blurred behind selective screenshots.
              </p>
              <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium">
                <button
                  onClick={() => onNavigate('journal')}
                  className="text-lime-accent hover:text-lime-accent-hover inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Inspect Trade Journal
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('spot')}
                  className="text-ink-muted hover:text-ink inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Spot Framework
                </button>
                <button
                  onClick={() => onNavigate('futures')}
                  className="text-ink-muted hover:text-ink inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Futures Guardrails
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-hairline border-t border-b border-hairline">
              {[
                {
                  num: '01',
                  title: 'Timestamped Trade Logging',
                  desc: 'Entry price, stop loss, fees, venue, and pre-trade thesis are recorded side by side—including stopped-out positions.',
                  route: 'journal' as PageRoute,
                },
                {
                  num: '02',
                  title: 'Spot vs. Futures Separation',
                  desc: 'Dedicated views isolate unlevered spot thesis execution from short-term perpetual futures risk budgets.',
                  route: 'performance' as PageRoute,
                },
                {
                  num: '03',
                  title: 'Independent Macro & Structural Research',
                  desc: 'Long-form memos explaining liquidity conditions, funding regimes, and downside scenarios in plain language.',
                  route: 'research' as PageRoute,
                },
              ].map((item) => (
                <button
                  key={item.num}
                  onClick={() => onNavigate(item.route)}
                  className="w-full text-left py-7 flex items-start justify-between gap-6 group cursor-pointer"
                >
                  <div className="flex items-start gap-6">
                    <span className="text-sm font-mono text-lime-accent tabular-nums pt-0.5">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-ink group-hover:text-lime-accent transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-ink-muted leading-relaxed mt-2 max-w-xl">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink-subtle group-hover:text-lime-accent shrink-0 mt-1 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Market Research */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-mono text-ink-subtle mb-2">
              Market Research
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink">
              Recent independent memos
            </h2>
          </div>
          <button
            onClick={() => onNavigate('research')}
            className="text-sm font-medium text-ink-muted hover:text-lime-accent transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          >
            View all research
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredResearch.map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectResearch(article)}
              className="group bg-surface border border-hairline hover:border-hairline-strong transition-colors flex flex-col cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-hairline bg-surface-elevated">
                <SafeImage
                  src={article.imagePath}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  fallbackLabel={article.category}
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="text-xs font-mono text-ink-subtle flex items-center gap-2">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold text-ink leading-snug mt-3 group-hover:text-lime-accent transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mt-3 flex-1">
                  {article.summary}
                </p>
                <div className="pt-5 mt-5 border-t border-hairline text-xs font-medium text-ink group-hover:text-lime-accent inline-flex items-center gap-1.5 transition-colors">
                  Read memo
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education + About Preview */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-surface border border-hairline p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="text-xs font-mono text-ink-subtle mb-3">
                Practical Education
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-ink max-w-lg">
                Learn market mechanics and position sizing before risking capital.
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed mt-4 max-w-xl">
                Six structured tracks covering order books, spot accumulation, perpetual funding math, R-multiple journaling, and drawdown recovery—free of hype or paid signal upsells.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('learn')}
                className="px-5 py-2.5 text-sm font-semibold bg-lime-accent text-[#070809] hover:bg-lime-accent-hover transition-colors cursor-pointer"
              >
                Explore Curriculum
              </button>
              <button
                onClick={() => onNavigate('about')}
                className="px-5 py-2.5 text-sm font-medium text-ink border border-hairline-strong hover:border-ink-muted transition-colors cursor-pointer"
              >
                About Danny
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] border border-hairline overflow-hidden bg-surface-elevated">
            <SafeImage
              src={ASSETS.dannyPortrait}
              alt="Portrait of Danny, founder of Danny Crypto Life and Margin & Co."
              className="w-full h-full object-cover object-top"
              fallbackLabel="Danny Crypto Life"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#070809]/90 via-[#070809]/20 to-transparent"
            />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-xs font-mono text-lime-accent">Danny Crypto Life</div>
              <div className="text-sm text-ink mt-1">
                Independent analyst &amp; educator documenting crypto market risk without promotional shortcuts.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
