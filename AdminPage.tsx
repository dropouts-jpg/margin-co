import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  Menu,
  PlusCircle,
  Settings,
  Table2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AddTradeForm } from '../components/admin/AddTradeForm';
import { SafeImage } from '../components/SafeImage';
import { ASSETS, MONTHLY_PERFORMANCE } from '../data/demoData';
import { formatCurrency, formatPrice } from '../lib/format';
import {
  AdminSection,
  EducationModule,
  MediaAsset,
  PageRoute,
  ResearchArticle,
  TradeRecord,
} from '../types';

interface SiteSettingsState {
  siteName: string;
  brandAttribution: string;
  tagline: string;
  demoBannerEnabled: boolean;
  contactEmail: string;
  socialHandle: string;
  disclosureText: string;
}

interface AdminPageProps {
  trades: TradeRecord[];
  research: ResearchArticle[];
  education: EducationModule[];
  media: MediaAsset[];
  settings: SiteSettingsState;
  onAddTrade: (trade: TradeRecord) => void;
  onDeleteTrade: (id: string) => void;
  onAddResearch: (article: ResearchArticle) => void;
  onToggleResearchStatus: (id: string) => void;
  onUpdateSettings: (next: SiteSettingsState) => void;
  onNavigate: (route: PageRoute) => void;
}

const SIDEBAR_ITEMS: { id: AdminSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'add-trade', label: 'Add Trade', icon: PlusCircle },
  { id: 'journal', label: 'Trade Journal', icon: Table2 },
  { id: 'import-csv', label: 'Import CSV', icon: Upload },
  { id: 'research', label: 'Market Research', icon: FileText },
  { id: 'education', label: 'Education', icon: BookOpen },
  { id: 'media', label: 'Media Library', icon: ImageIcon },
  { id: 'settings', label: 'Website Settings', icon: Settings },
];

export function AdminPage({
  trades,
  research,
  education,
  media,
  settings,
  onAddTrade,
  onDeleteTrade,
  onAddResearch,
  onToggleResearchStatus,
  onUpdateSettings,
  onNavigate,
}: AdminPageProps) {
  const [activeSection, setActiveSection] = useState<AdminSection>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // CSV Import state
  const [csvText, setCsvText] = useState(
    'date,pair,exchange,market,side,entry,exit,size\n2026-12-29,BTC/USDT,Binance,Spot,Long,92500,94800,10000\n2026-12-30,ETH/USDT,Bybit,Futures,Short,3480,3390,8000'
  );
  const [csvMessage, setCsvMessage] = useState('');

  // Quick add research draft state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ResearchArticle['category']>('Macro');
  const [newSummary, setNewSummary] = useState('');

  // Settings local feedback
  const [settingsSaved, setSettingsSaved] = useState(false);

  const handleSelectSection = (id: AdminSection) => {
    setActiveSection(id);
    setMobileSidebarOpen(false);
  };

  const parsedCsvRows = csvText
    .trim()
    .split('\n')
    .slice(1)
    .filter(Boolean)
    .map((line) => line.split(',').map((c) => c.trim()));

  const handleImportPreview = () => {
    if (parsedCsvRows.length === 0) return;
    parsedCsvRows.forEach((cols, idx) => {
      const entry = Number(cols[5]) || 100;
      const exit = cols[6] ? Number(cols[6]) : null;
      const size = Number(cols[7]) || 5000;
      const side = (cols[4] === 'Short' ? 'Short' : 'Long') as TradeRecord['side'];
      const dir = side === 'Long' ? 1 : -1;
      const pnlUsd = exit ? Math.round(size * ((exit - entry) / entry) * dir * 100) / 100 : null;

      onAddTrade({
        id: `CSV-${100 + trades.length + idx}`,
        date: cols[0] || '2027-01-01',
        pair: (cols[1] || 'BTC/USDT').toUpperCase(),
        exchange: (['Binance', 'Bybit', 'OKX', 'Coinbase', 'Hyperliquid'].includes(cols[2])
          ? cols[2]
          : 'Binance') as TradeRecord['exchange'],
        market: cols[3] === 'Futures' ? 'Futures' : 'Spot',
        side,
        leverage: cols[3] === 'Futures' ? 2 : 1,
        entryPrice: entry,
        exitPrice: exit,
        stopLoss: Math.round(entry * 0.96 * 100) / 100,
        takeProfit: Math.round(entry * 1.08 * 100) / 100,
        positionSizeUsd: size,
        feesUsd: 10,
        pnlUsd,
        pnlPercent: exit ? Math.round(((exit - entry) / entry) * dir * 10000) / 100 : null,
        rMultiple: pnlUsd !== null ? Math.round((pnlUsd / (size * 0.04)) * 100) / 100 : null,
        status: exit ? 'Closed' : 'Open',
        setup: 'CSV Demo Import',
        notes: 'Imported into browser preview state via Admin CSV tool.',
        isDemo: true,
      });
    });
    setCsvMessage(`Imported ${parsedCsvRows.length} demo rows into the Trade Journal preview.`);
  };

  const handleCreateDraft = () => {
    if (!newTitle.trim() || !newSummary.trim()) return;
    onAddResearch({
      id: `res-${Date.now()}`,
      slug: newTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: newTitle.trim(),
      category: newCategory,
      publishedDate: 'Jan 01, 2027',
      readTime: '5 min read',
      summary: newSummary.trim(),
      keyTakeaways: ['Draft note created inside Admin Dashboard preview.'],
      body: [newSummary.trim()],
      imagePath: ASSETS.macroTower,
      author: 'Danny',
      status: 'Draft',
    });
    setNewTitle('');
    setNewSummary('');
  };

  const currentLabel = SIDEBAR_ITEMS.find((i) => i.id === activeSection)?.label ?? 'Overview';

  return (
    <div className="min-h-screen bg-obsidian flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-hairline bg-[#0a0c0f]">
        <div className="h-16 px-6 flex items-center justify-between border-b border-hairline">
          <button
            onClick={() => onNavigate('home')}
            className="text-base font-bold tracking-tight text-ink hover:text-lime-accent transition-colors cursor-pointer"
          >
            Margin &amp; Co.
          </button>
          <span className="text-[10px] font-mono text-ink-subtle">ADMIN</span>
        </div>

        <nav aria-label="Admin sidebar" className="flex-1 py-4 px-3 space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectSection(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-lime-accent text-[#070809] font-semibold'
                    : 'text-ink-muted hover:text-ink hover:bg-surface-elevated'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-hairline space-y-3">
          <button
            onClick={() => onNavigate('home')}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-medium text-ink-muted border border-hairline hover:text-ink hover:border-hairline-strong transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return to Public Site
          </button>
          <div className="text-[10px] font-mono text-ink-subtle leading-relaxed px-1">
            Frontend preview mode · Changes stay in browser session only.
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        >
          <aside
            className="w-64 max-w-[85vw] h-full bg-[#0a0c0f] border-r border-hairline flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-16 px-5 flex items-center justify-between border-b border-hairline">
              <span className="text-base font-bold text-ink">Admin Console</span>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                aria-label="Close admin navigation"
                className="p-1.5 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectSection(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium cursor-pointer ${
                      active
                        ? 'bg-lime-accent text-[#070809] font-semibold'
                        : 'text-ink-muted hover:text-ink hover:bg-surface-elevated'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="p-4 border-t border-hairline">
              <button
                onClick={() => onNavigate('home')}
                className="w-full py-2.5 text-xs font-medium text-ink-muted border border-hairline hover:text-ink cursor-pointer"
              >
                Return to Public Site
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Admin Top Header */}
        <header className="h-16 px-4 sm:px-8 border-b border-hairline bg-[#070809] flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 border border-hairline text-ink cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="text-xs font-mono text-ink-subtle truncate">
              Admin Workspace <span className="mx-1.5">/</span>{' '}
              <span className="text-ink font-medium">{currentLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline text-[11px] font-mono text-ink-subtle">
              DEMO PREVIEW MODE
            </span>
            <button
              onClick={() => handleSelectSection('add-trade')}
              className="px-3.5 py-2 text-xs font-semibold bg-lime-accent text-[#070809] hover:bg-lime-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Add Trade
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-[1280px] w-full">
          {/* 1. OVERVIEW */}
          {activeSection === 'overview' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl sm:text-3xl font-semibold text-ink">
                  Workspace Overview
                </h1>
                <p className="text-sm text-ink-muted mt-1">
                  Manage clearly labelled demo records, research drafts, educational tracks, and preview site settings.
                </p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 border border-hairline bg-surface divide-x divide-y lg:divide-y-0 divide-hairline">
                <div className="p-5">
                  <div className="text-[11px] font-mono text-ink-subtle">Journal Entries</div>
                  <div className="text-2xl font-semibold font-mono tabular-nums text-ink mt-2">
                    {trades.length}
                  </div>
                  <div className="text-xs text-ink-muted mt-1">DEMO records</div>
                </div>
                <div className="p-5">
                  <div className="text-[11px] font-mono text-ink-subtle">Research Memos</div>
                  <div className="text-2xl font-semibold font-mono tabular-nums text-ink mt-2">
                    {research.length}
                  </div>
                  <div className="text-xs text-ink-muted mt-1">
                    {research.filter((r) => r.status === 'Published').length} published
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-[11px] font-mono text-ink-subtle">Education Modules</div>
                  <div className="text-2xl font-semibold font-mono tabular-nums text-ink mt-2">
                    {education.length}
                  </div>
                  <div className="text-xs text-ink-muted mt-1">Across 4 tracks</div>
                </div>
                <div className="p-5">
                  <div className="text-[11px] font-mono text-ink-subtle">Media Assets</div>
                  <div className="text-2xl font-semibold font-mono tabular-nums text-ink mt-2">
                    {media.length}
                  </div>
                  <div className="text-xs text-ink-muted mt-1">Verified local images</div>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-7 bg-surface border border-hairline p-6">
                  <div className="text-sm font-semibold text-ink mb-1">
                    Recent Monthly P&amp;L Preview (DEMO)
                  </div>
                  <div className="text-xs font-mono text-ink-subtle mb-5">
                    Placeholder 6-month snapshot
                  </div>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={MONTHLY_PERFORMANCE.slice(-6)}>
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
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#111419',
                            border: '1px solid #2c313b',
                            borderRadius: '0px',
                            fontSize: '12px',
                            fontFamily: 'JetBrains Mono',
                          }}
                        />
                        <Bar dataKey="pnlUsd" name="Demo P&L ($)" fill="#a5ff43" maxBarSize={32} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="xl:col-span-5 bg-surface border border-hairline p-6 flex flex-col justify-between">
                  <div>
                    <div className="text-sm font-semibold text-ink mb-4">Quick Actions</div>
                    <div className="space-y-2.5">
                      {[
                        { label: 'Manually Add Spot or Futures Trade', sec: 'add-trade' as AdminSection },
                        { label: 'Import Trade CSV Batch', sec: 'import-csv' as AdminSection },
                        { label: 'Draft New Research Memo', sec: 'research' as AdminSection },
                        { label: 'Update Demo Disclosure Settings', sec: 'settings' as AdminSection },
                      ].map((act) => (
                        <button
                          key={act.label}
                          onClick={() => handleSelectSection(act.sec)}
                          className="w-full text-left px-4 py-3 bg-obsidian border border-hairline text-xs font-medium text-ink hover:border-lime-accent hover:text-lime-accent transition-colors cursor-pointer"
                        >
                          {act.label} →
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] font-mono text-ink-subtle mt-6">
                    No database or API keys required for this frontend preview.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 2. ADD TRADE */}
          {activeSection === 'add-trade' && (
            <AddTradeForm onAddTrade={onAddTrade} existingCount={trades.length} />
          )}

          {/* 3. ADMIN TRADE JOURNAL */}
          {activeSection === 'journal' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-semibold text-ink">Manage Trade Journal</h1>
                  <p className="text-xs font-mono text-ink-subtle mt-1">
                    {trades.length} demo entries currently loaded in session
                  </p>
                </div>
                <button
                  onClick={() => handleSelectSection('add-trade')}
                  className="px-4 py-2 text-xs font-semibold bg-lime-accent text-[#070809] self-start cursor-pointer"
                >
                  New Trade Entry
                </button>
              </div>

              <div className="bg-surface border border-hairline overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-hairline bg-[#0a0c0f] text-[11px] font-mono text-ink-subtle whitespace-nowrap">
                      <th className="text-left px-4 py-3 font-medium">ID</th>
                      <th className="text-left px-4 py-3 font-medium">Pair / Venue</th>
                      <th className="text-left px-4 py-3 font-medium">Market / Side</th>
                      <th className="text-right px-4 py-3 font-medium">Entry</th>
                      <th className="text-right px-4 py-3 font-medium">P&amp;L (DEMO)</th>
                      <th className="text-left px-4 py-3 font-medium">Status</th>
                      <th className="text-right px-4 py-3 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline whitespace-nowrap">
                    {trades.map((trade) => (
                      <tr key={trade.id} className="hover:bg-surface-elevated/50 transition-colors">
                        <td className="px-4 py-3 font-mono text-xs text-ink">{trade.id}</td>
                        <td className="px-4 py-3">
                          <span className="font-medium text-ink">{trade.pair}</span>
                          <span className="text-xs text-ink-subtle ml-2">{trade.exchange}</span>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-ink-muted">
                          {trade.market} · {trade.side}
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-xs text-ink">
                          {formatPrice(trade.entryPrice)}
                        </td>
                        <td
                          className={`px-4 py-3 text-right font-mono tabular-nums text-xs ${
                            trade.pnlUsd === null
                              ? 'text-ink-subtle'
                              : trade.pnlUsd >= 0
                              ? 'text-lime-accent'
                              : 'text-loss'
                          }`}
                        >
                          {trade.pnlUsd !== null ? formatCurrency(trade.pnlUsd, true) : 'Open'}
                        </td>
                        <td className="px-4 py-3 text-xs text-ink-muted">{trade.status}</td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => onDeleteTrade(trade.id)}
                            aria-label={`Remove trade ${trade.id}`}
                            className="p-1.5 text-ink-subtle hover:text-loss transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. IMPORT CSV */}
          {activeSection === 'import-csv' && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h1 className="text-2xl font-semibold text-ink">Import CSV Preview</h1>
                <p className="text-sm text-ink-muted mt-1">
                  Paste exchange export rows matching the template columns to preview how CSV batch ingestion will populate the Trade Journal.
                </p>
              </div>

              <div className="bg-surface border border-hairline p-6 space-y-5">
                <div className="text-xs font-mono text-ink-subtle">
                  Columns: date, pair, exchange, market, side, entry, exit, size
                </div>
                <textarea
                  rows={6}
                  value={csvText}
                  onChange={(e) => setCsvText(e.target.value)}
                  className="w-full p-4 bg-obsidian border border-hairline text-xs font-mono text-ink focus:border-lime-accent focus:outline-none"
                />

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono text-ink-muted">
                    Detected rows ready to preview: <span className="text-ink">{parsedCsvRows.length}</span>
                  </span>
                  <button
                    onClick={handleImportPreview}
                    className="px-5 py-2.5 text-xs font-semibold bg-lime-accent text-[#070809] hover:bg-lime-accent-hover transition-colors cursor-pointer"
                  >
                    Import Rows into Demo Journal
                  </button>
                </div>

                {csvMessage && (
                  <div className="text-xs font-mono text-lime-accent pt-2">
                    {csvMessage}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 5. MARKET RESEARCH MANAGER */}
          {activeSection === 'research' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-semibold text-ink">Market Research Manager</h1>
                <p className="text-sm text-ink-muted mt-1">
                  Toggle publication status or draft a new research memo preview.
                </p>
              </div>

              <div className="bg-surface border border-hairline p-6 space-y-4">
                <div className="text-sm font-semibold text-ink">Create Research Draft</div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Memo headline..."
                    className="md:col-span-2 h-11 px-3 bg-obsidian border border-hairline text-sm text-ink placeholder:text-ink-subtle focus:border-lime-accent focus:outline-none"
                  />
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ResearchArticle['category'])}
                    className="h-11 px-3 bg-obsidian border border-hairline text-sm text-ink focus:border-lime-accent focus:outline-none cursor-pointer"
                  >
                    <option value="Macro">Macro</option>
                    <option value="Bitcoin">Bitcoin</option>
                    <option value="Ethereum">Ethereum</option>
                    <option value="Derivatives">Derivatives</option>
                    <option value="Risk">Risk</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Concise summary for card preview..."
                  className="w-full p-3 bg-obsidian border border-hairline text-sm text-ink placeholder:text-ink-subtle focus:border-lime-accent focus:outline-none"
                />
                <button
                  onClick={handleCreateDraft}
                  className="px-5 py-2.5 text-xs font-semibold bg-lime-accent text-[#070809] cursor-pointer"
                >
                  Save Draft Memo
                </button>
              </div>

              <div className="bg-surface border border-hairline divide-y divide-hairline">
                {research.map((art) => (
                  <div
                    key={art.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs font-mono text-ink-subtle">
                        {art.category} · {art.publishedDate} · {art.status}
                      </div>
                      <div className="text-base font-medium text-ink mt-1">
                        {art.title}
                      </div>
                    </div>
                    <button
                      onClick={() => onToggleResearchStatus(art.id)}
                      className="px-4 py-2 text-xs font-medium border border-hairline-strong text-ink hover:border-lime-accent hover:text-lime-accent transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {art.status === 'Published' ? 'Move to Draft' : 'Publish Preview'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. EDUCATION MANAGER */}
          {activeSection === 'education' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold text-ink">Education Curriculum</h1>
                <p className="text-sm text-ink-muted mt-1">
                  Overview of the six active curriculum modules published on Learn Crypto.
                </p>
              </div>
              <div className="bg-surface border border-hairline divide-y divide-hairline">
                {education.map((mod) => (
                  <div
                    key={mod.id}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs font-mono text-ink-subtle">
                        {mod.number} · {mod.track} · {mod.level} · {mod.lessonsCount} lessons ({mod.duration})
                      </div>
                      <div className="text-base font-medium text-ink mt-1">
                        {mod.title}
                      </div>
                    </div>
                    <button
                      onClick={() => onNavigate('learn')}
                      className="text-xs font-medium text-lime-accent hover:text-lime-accent-hover self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View on site →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. MEDIA LIBRARY */}
          {activeSection === 'media' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-semibold text-ink">Media Library</h1>
                <p className="text-sm text-ink-muted mt-1">
                  Visual assets currently linked across the Margin &amp; Co. pages.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {media.map((asset) => (
                  <div key={asset.id} className="bg-surface border border-hairline overflow-hidden">
                    <div className="aspect-[4/3] bg-surface-elevated border-b border-hairline overflow-hidden">
                      <SafeImage
                        src={asset.url}
                        alt={asset.label}
                        className="w-full h-full object-cover"
                        fallbackLabel={asset.label}
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-sm font-medium text-ink">{asset.label}</div>
                      <div className="text-[11px] font-mono text-ink-subtle mt-1">
                        {asset.filename}
                      </div>
                      <div className="text-[11px] font-mono text-ink-muted mt-2 flex items-center justify-between">
                        <span>{asset.dimensions}</span>
                        <span>{asset.usedIn}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. WEBSITE SETTINGS */}
          {activeSection === 'settings' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h1 className="text-2xl font-semibold text-ink">Website Settings</h1>
                <p className="text-sm text-ink-muted mt-1">
                  Update preview site configuration. Changes apply immediately across the navigation bar and footer.
                </p>
              </div>

              <div className="bg-surface border border-hairline p-6 sm:p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block">
                    <span className="text-xs font-mono text-ink-subtle">Contact Email</span>
                    <input
                      type="email"
                      value={settings.contactEmail}
                      onChange={(e) => {
                        setSettingsSaved(false);
                        onUpdateSettings({ ...settings, contactEmail: e.target.value });
                      }}
                      className="mt-1.5 w-full h-11 px-3 bg-obsidian border border-hairline text-sm font-mono text-ink focus:border-lime-accent focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-mono text-ink-subtle">Social Handle</span>
                    <input
                      type="text"
                      value={settings.socialHandle}
                      onChange={(e) => {
                        setSettingsSaved(false);
                        onUpdateSettings({ ...settings, socialHandle: e.target.value });
                      }}
                      className="mt-1.5 w-full h-11 px-3 bg-obsidian border border-hairline text-sm font-mono text-ink focus:border-lime-accent focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-mono text-ink-subtle">Demo &amp; Risk Disclosure Text</span>
                  <textarea
                    rows={3}
                    value={settings.disclosureText}
                    onChange={(e) => {
                      setSettingsSaved(false);
                      onUpdateSettings({ ...settings, disclosureText: e.target.value });
                    }}
                    className="mt-1.5 w-full p-3 bg-obsidian border border-hairline text-sm text-ink focus:border-lime-accent focus:outline-none"
                  />
                </label>

                <label className="flex items-center justify-between py-3 border-t border-hairline cursor-pointer">
                  <div>
                    <div className="text-sm font-medium text-ink">Top Demo Notice Bar</div>
                    <div className="text-xs text-ink-muted">
                      Display subtle demo disclaimer strip above the main navigation bar
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.demoBannerEnabled}
                    onChange={(e) => {
                      setSettingsSaved(false);
                      onUpdateSettings({ ...settings, demoBannerEnabled: e.target.checked });
                    }}
                    className="w-5 h-5 accent-[#a5ff43] cursor-pointer"
                  />
                </label>

                <div className="pt-2 flex items-center gap-4">
                  <button
                    onClick={() => setSettingsSaved(true)}
                    className="px-5 py-2.5 text-xs font-semibold bg-lime-accent text-[#070809] hover:bg-lime-accent-hover transition-colors cursor-pointer"
                  >
                    Apply Preview Settings
                  </button>
                  {settingsSaved && (
                    <span className="text-xs font-mono text-lime-accent">
                      Settings synced across preview UI.
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
