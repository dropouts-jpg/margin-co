import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import {
  INITIAL_EDUCATION,
  INITIAL_MEDIA,
  INITIAL_RESEARCH,
  INITIAL_SITE_SETTINGS,
  INITIAL_TRADES,
} from './data/demoData';
import { useLiveMarkets } from './hooks/useLiveMarkets';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { FuturesTradingPage } from './pages/FuturesTradingPage';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { LearnPage } from './pages/LearnPage';
import { PerformancePage } from './pages/PerformancePage';
import { ResearchPage } from './pages/ResearchPage';
import { SpotTradingPage } from './pages/SpotTradingPage';
import { PageRoute, ResearchArticle, TradeRecord } from './types';

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>('home');
  const [trades, setTrades] = useState<TradeRecord[]>(INITIAL_TRADES);
  const [research, setResearch] = useState<ResearchArticle[]>(INITIAL_RESEARCH);
  const [activeArticle, setActiveArticle] = useState<ResearchArticle | null>(null);
  const [settings, setSettings] = useState(INITIAL_SITE_SETTINGS);
  const liveMarkets = useLiveMarkets();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeRoute, activeArticle]);

  const handleNavigate = (route: PageRoute) => {
    setActiveRoute(route);
    if (route !== 'research') {
      setActiveArticle(null);
    }
  };

  const handleSelectResearchFromHome = (article: ResearchArticle) => {
    setActiveArticle(article);
    setActiveRoute('research');
  };

  const handleAddTrade = (trade: TradeRecord) => {
    setTrades((prev) => [trade, ...prev]);
  };

  const handleDeleteTrade = (id: string) => {
    setTrades((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddResearch = (article: ResearchArticle) => {
    setResearch((prev) => [article, ...prev]);
  };

  const handleToggleResearchStatus = (id: string) => {
    setResearch((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: a.status === 'Published' ? 'Draft' : 'Published' }
          : a
      )
    );
  };

  if (activeRoute === 'admin') {
    return (
      <AdminPage
        trades={trades}
        research={research}
        education={INITIAL_EDUCATION}
        media={INITIAL_MEDIA}
        settings={settings}
        onAddTrade={handleAddTrade}
        onDeleteTrade={handleDeleteTrade}
        onAddResearch={handleAddResearch}
        onToggleResearchStatus={handleToggleResearchStatus}
        onUpdateSettings={setSettings}
        onNavigate={handleNavigate}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-obsidian text-ink">
      <Navbar
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        demoBannerEnabled={settings.demoBannerEnabled}
      />

      <main className="flex-1">
        {activeRoute === 'home' && (
          <HomePage
            liveMarkets={liveMarkets}
            research={research.filter((r) => r.status === 'Published')}
            onNavigate={handleNavigate}
            onSelectResearch={handleSelectResearchFromHome}
          />
        )}

        {activeRoute === 'performance' && (
          <PerformancePage trades={trades} onNavigate={handleNavigate} />
        )}

        {activeRoute === 'journal' && <JournalPage trades={trades} />}

        {activeRoute === 'spot' && (
          <SpotTradingPage trades={trades} onNavigate={handleNavigate} />
        )}

        {activeRoute === 'futures' && (
          <FuturesTradingPage trades={trades} onNavigate={handleNavigate} />
        )}

        {activeRoute === 'research' && (
          <ResearchPage
            articles={research}
            activeArticle={activeArticle}
            onSelectArticle={setActiveArticle}
          />
        )}

        {activeRoute === 'learn' && <LearnPage modules={INITIAL_EDUCATION} />}

        {activeRoute === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            disclosureText={settings.disclosureText}
          />
        )}

        {activeRoute === 'contact' && (
          <ContactPage
            contactEmail={settings.contactEmail}
            socialHandle={settings.socialHandle}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        disclosureText={settings.disclosureText}
        contactEmail={settings.contactEmail}
        socialHandle={settings.socialHandle}
      />
    </div>
  );
}
