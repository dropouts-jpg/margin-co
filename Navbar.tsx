import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { PageRoute } from '../types';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  demoBannerEnabled: boolean;
}

export function Navbar({ activeRoute, onNavigate, demoBannerEnabled }: NavbarProps) {
  const [marketsOpen, setMarketsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMarketsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSelect = (route: PageRoute) => {
    onNavigate(route);
    setMarketsOpen(false);
    setMobileOpen(false);
  };

  const isMarketsActive = activeRoute === 'spot' || activeRoute === 'futures';

  return (
    <header className="sticky top-0 z-40 bg-[#070809]/92 backdrop-blur-md border-b border-hairline">
      {demoBannerEnabled && (
        <div className="hidden sm:block border-b border-hairline bg-[#0a0c0f]">
          <div className="max-w-[1320px] mx-auto px-6 h-8 flex items-center justify-between text-[11px] font-mono text-ink-muted">
            <span className="truncate">
              Demo preview · Placeholder figures for layout only · Not live trading performance
            </span>
            <button
              onClick={() => handleSelect('about')}
              className="text-ink-subtle hover:text-lime-accent transition-colors whitespace-nowrap shrink-0 ml-4"
            >
              Read disclosure
            </button>
          </div>
        </div>
      )}

      {/* Strict 3-zone Top Bar Contract */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          onClick={() => handleSelect('home')}
          className="text-lg font-bold tracking-tight text-ink hover:text-lime-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Margin &amp; Co.
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium">
          <button
            onClick={() => handleSelect('performance')}
            className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeRoute === 'performance'
                ? 'text-ink after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-lime-accent'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Performance
          </button>

          <button
            onClick={() => handleSelect('journal')}
            className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeRoute === 'journal'
                ? 'text-ink after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-lime-accent'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Journal
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setMarketsOpen((v) => !v)}
              aria-expanded={marketsOpen}
              className={`relative py-1 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isMarketsActive
                  ? 'text-ink after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-lime-accent'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              Markets
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${marketsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {marketsOpen && (
              <div className="absolute left-0 top-full mt-3 w-52 bg-surface border border-hairline-strong py-2 shadow-2xl">
                <button
                  onClick={() => handleSelect('spot')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                    activeRoute === 'spot'
                      ? 'text-lime-accent bg-surface-elevated'
                      : 'text-ink-muted hover:text-ink hover:bg-surface-elevated'
                  }`}
                >
                  <div className="font-medium">Spot Trading</div>
                  <div className="text-[11px] text-ink-subtle mt-0.5">Unlevered allocation rules</div>
                </button>
                <button
                  onClick={() => handleSelect('futures')}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                    activeRoute === 'futures'
                      ? 'text-lime-accent bg-surface-elevated'
                      : 'text-ink-muted hover:text-ink hover:bg-surface-elevated'
                  }`}
                >
                  <div className="font-medium">Futures Trading</div>
                  <div className="text-[11px] text-ink-subtle mt-0.5">Leverage &amp; risk guardrails</div>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleSelect('research')}
            className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeRoute === 'research'
                ? 'text-ink after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-lime-accent'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Research
          </button>

          <button
            onClick={() => handleSelect('learn')}
            className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeRoute === 'learn'
                ? 'text-ink after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-lime-accent'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            Learn
          </button>
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleSelect('admin')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-tight bg-lime-accent text-[#070809] hover:bg-lime-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Admin Portal
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-hairline text-ink hover:border-hairline-strong cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-hairline bg-[#0a0c0f] max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
            {[
              { id: 'home' as PageRoute, label: 'Home' },
              { id: 'performance' as PageRoute, label: 'Performance Dashboard' },
              { id: 'journal' as PageRoute, label: 'Trade Journal' },
              { id: 'spot' as PageRoute, label: 'Spot Trading' },
              { id: 'futures' as PageRoute, label: 'Futures Trading' },
              { id: 'research' as PageRoute, label: 'Market Research' },
              { id: 'learn' as PageRoute, label: 'Learn Crypto' },
              { id: 'about' as PageRoute, label: 'About Danny' },
              { id: 'contact' as PageRoute, label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-3 py-3 text-sm font-medium border-b border-hairline/60 transition-colors cursor-pointer ${
                  activeRoute === item.id ? 'text-lime-accent' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4">
              <button
                onClick={() => handleSelect('admin')}
                className="w-full py-3 px-4 text-sm font-semibold bg-lime-accent text-[#070809] hover:bg-lime-accent-hover transition-colors cursor-pointer"
              >
                Admin Portal
              </button>
            </div>
            <p className="pt-4 text-[11px] font-mono text-ink-subtle leading-relaxed">
              DEMO PREVIEW: All performance figures and trade logs on this interface are placeholder data for layout verification only.
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}
