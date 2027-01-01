import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  disclosureText: string;
  contactEmail: string;
  socialHandle: string;
}

export function Footer({
  onNavigate,
  disclosureText,
  contactEmail,
  socialHandle,
}: FooterProps) {
  const linkClass =
    'text-sm text-ink-muted hover:text-ink transition-colors text-left cursor-pointer';

  return (
    <footer className="border-t border-hairline bg-[#070809] mt-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-hairline">
          <div className="md:col-span-5">
            <div className="text-xl font-bold tracking-tight text-ink">
              Margin &amp; Co.
            </div>
            <div className="text-xs font-mono text-ink-subtle mt-1">
              By Danny Crypto Life
            </div>
            <p className="text-sm text-ink-muted leading-relaxed mt-4 max-w-md">
              Independent crypto research, structured demo trading journals, and disciplined risk education built for clarity over noise.
            </p>
            <div className="mt-6 text-xs font-mono text-ink-subtle space-y-1">
              <div>{contactEmail}</div>
              <div>{socialHandle}</div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-mono text-ink-subtle mb-4">Records</div>
            <div className="flex flex-col space-y-2.5">
              <button onClick={() => onNavigate('home')} className={linkClass}>Home</button>
              <button onClick={() => onNavigate('performance')} className={linkClass}>Performance Dashboard</button>
              <button onClick={() => onNavigate('journal')} className={linkClass}>Trade Journal</button>
              <button onClick={() => onNavigate('spot')} className={linkClass}>Spot Trading</button>
              <button onClick={() => onNavigate('futures')} className={linkClass}>Futures Trading</button>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="text-xs font-mono text-ink-subtle mb-4">Editorial</div>
            <div className="flex flex-col space-y-2.5">
              <button onClick={() => onNavigate('research')} className={linkClass}>Market Research</button>
              <button onClick={() => onNavigate('learn')} className={linkClass}>Learn Crypto</button>
              <button onClick={() => onNavigate('about')} className={linkClass}>About Danny</button>
              <button onClick={() => onNavigate('contact')} className={linkClass}>Contact</button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono text-ink-subtle mb-4">Workspace</div>
            <p className="text-sm text-ink-muted leading-relaxed">
              Manage demo trades, CSV imports, research drafts, and media assets in the preview console.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('admin')}
                className="text-sm font-medium text-lime-accent hover:text-lime-accent-hover transition-colors cursor-pointer"
              >
                Open Admin Dashboard →
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <p className="lg:col-span-9 text-xs text-ink-subtle leading-relaxed">
            Risk &amp; Demo Disclosure: {disclosureText} Digital asset trading carries substantial risk of loss. Nothing published on Margin &amp; Co. constitutes financial, legal, or investment advice.
          </p>
          <div className="lg:col-span-3 lg:text-right text-xs font-mono text-ink-subtle">
            © 2027 Margin &amp; Co. · Danny Crypto Life
          </div>
        </div>
      </div>
    </footer>
  );
}
