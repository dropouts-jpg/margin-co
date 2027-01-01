import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ASSETS } from '../data/demoData';
import { PageRoute } from '../types';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  disclosureText: string;
}

export function AboutPage({ onNavigate, disclosureText }: AboutPageProps) {
  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 border-b border-hairline">
        <div className="lg:col-span-5">
          <div className="aspect-[3/4] border border-hairline overflow-hidden bg-surface">
            <SafeImage
              src={ASSETS.dannyPortrait}
              alt="Danny, creator of Danny Crypto Life and Margin & Co."
              className="w-full h-full object-cover object-top"
              fallbackLabel="Danny Crypto Life"
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-xs font-mono text-ink-subtle">
            <span>Danny Crypto Life</span>
            <span>Founder · Margin &amp; Co.</span>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-4">
          <div className="text-xs font-mono text-lime-accent mb-3">
            About Danny
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-ink leading-tight">
            Built to replace loud crypto hype with structured transparency.
          </h1>

          <div className="mt-6 space-y-5 text-base text-ink-muted leading-relaxed">
            <p>
              Margin &amp; Co. is the research and journaling workspace behind <span className="text-ink font-medium">Danny Crypto Life</span>. After years of watching retail traders get burned by selective screenshot wins, hidden leverage, and unverified signal groups, this platform was designed around one principle: treat risk documentation as seriously as upside.
            </p>
            <p>
              Every section separates unlevered Spot thesis logs from short-term Futures execution, tracks realistic exchange fees alongside drawdowns, and pairs quantitative logs with readable macro and structural research memos.
            </p>
            <p>
              Whether someone is learning how perpetual funding works or auditing their own R-multiple distribution, the goal is calmer, repeatable decision making.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-hairline">
            <div>
              <div className="text-xs font-mono text-ink-subtle">Focus</div>
              <div className="text-sm font-medium text-ink mt-1">
                BTC, ETH &amp; liquid majors
              </div>
            </div>
            <div>
              <div className="text-xs font-mono text-ink-subtle">Core Lens</div>
              <div className="text-sm font-medium text-ink mt-1">
                Risk-first execution &amp; macro liquidity
              </div>
            </div>
            <div>
              <div className="text-xs font-mono text-ink-subtle">Standard</div>
              <div className="text-sm font-medium text-ink mt-1">
                Full wins, losses &amp; fee logs
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-lime-accent text-[#070809] hover:bg-lime-accent-hover transition-colors cursor-pointer"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('performance')}
              className="px-5 py-2.5 text-sm font-medium text-ink border border-hairline-strong hover:border-ink-muted transition-colors cursor-pointer"
            >
              Inspect Demo Performance
            </button>
          </div>
        </div>
      </div>

      {/* Scope & Disclosure Charter */}
      <section className="pt-16">
        <div className="mb-8">
          <div className="text-xs font-mono text-ink-subtle mb-2">
            Platform Charter
          </div>
          <h2 className="text-2xl font-semibold text-ink">
            What Margin &amp; Co. does—and explicitly does not do
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface border border-hairline p-8">
            <div className="text-xs font-mono text-lime-accent mb-4">
              Included Scope
            </div>
            <ul className="space-y-3 text-sm text-ink-muted leading-relaxed">
              <li>— Publicly reviewable research memos and educational frameworks</li>
              <li>— Structured Spot and Futures journal formatting with fee accounting</li>
              <li>— Interactive risk sizing tools and drawdown visualization previews</li>
              <li>— Clearly labelled demo-only datasets until verified feeds connect</li>
            </ul>
          </div>

          <div className="bg-surface border border-hairline p-8">
            <div className="text-xs font-mono text-loss mb-4">
              Strictly Excluded
            </div>
            <ul className="space-y-3 text-sm text-ink-muted leading-relaxed">
              <li>— No customer deposits, pooled capital, or investment solicitation</li>
              <li>— No trade execution, custody, or automated copy-trading access</li>
              <li>— No paid signal channels, leverage groups, or guaranteed returns</li>
              <li>— No third-party portfolio management or personalized financial advice</li>
            </ul>
          </div>
        </div>

        <p className="mt-8 text-xs font-mono text-ink-subtle leading-relaxed max-w-4xl">
          Current build note: {disclosureText}
        </p>
      </section>
    </div>
  );
}
