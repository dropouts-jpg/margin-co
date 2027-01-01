import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ResearchArticle } from '../types';

interface ResearchPageProps {
  articles: ResearchArticle[];
  activeArticle: ResearchArticle | null;
  onSelectArticle: (article: ResearchArticle | null) => void;
}

const CATEGORIES = ['All', 'Macro', 'Bitcoin', 'Ethereum', 'Derivatives', 'Risk'] as const;

export function ResearchPage({
  articles,
  activeArticle,
  onSelectArticle,
}: ResearchPageProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const published = useMemo(
    () => articles.filter((a) => a.status === 'Published'),
    [articles]
  );

  const filtered = useMemo(() => {
    if (category === 'All') return published;
    return published.filter((a) => a.category === category);
  }, [published, category]);

  if (activeArticle) {
    return (
      <article className="max-w-[920px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <button
          onClick={() => onSelectArticle(null)}
          className="inline-flex items-center gap-2 text-xs font-mono text-ink-muted hover:text-lime-accent transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Market Research
        </button>

        <div className="text-xs font-mono text-ink-subtle flex flex-wrap items-center gap-2 mb-4">
          <span className="text-lime-accent">{activeArticle.category}</span>
          <span aria-hidden="true">·</span>
          <span>{activeArticle.publishedDate}</span>
          <span aria-hidden="true">·</span>
          <span>{activeArticle.readTime}</span>
          <span aria-hidden="true">·</span>
          <span>By {activeArticle.author}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-semibold text-ink leading-tight">
          {activeArticle.title}
        </h1>

        <p className="text-lg text-ink-muted leading-relaxed mt-5">
          {activeArticle.summary}
        </p>

        <div className="aspect-[16/9] mt-8 border border-hairline overflow-hidden bg-surface-elevated">
          <SafeImage
            src={activeArticle.imagePath}
            alt={activeArticle.title}
            className="w-full h-full object-cover"
            fallbackLabel={activeArticle.category}
          />
        </div>

        <div className="mt-10 p-6 bg-surface border border-hairline">
          <div className="text-xs font-mono text-lime-accent mb-3">
            Key Takeaways
          </div>
          <ul className="space-y-2.5 text-sm text-ink leading-relaxed">
            {activeArticle.keyTakeaways.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-mono text-xs text-ink-subtle pt-0.5">
                  0{idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 space-y-6 text-base text-ink-muted leading-[1.75]">
          {activeArticle.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-hairline text-xs font-mono text-ink-subtle">
          Educational research preview · Not investment advice or a solicitation to trade.
        </div>
      </article>
    );
  }

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="pb-10 border-b border-hairline">
        <div className="text-xs font-mono text-lime-accent mb-2">
          Market Research
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-ink">
          Independent Crypto Research Library
        </h1>
        <p className="text-sm sm:text-base text-ink-muted mt-3 max-w-2xl">
          Long-form notes on liquidity regimes, Bitcoin and Ethereum structure, and risk sizing frameworks written for calm decision making.
        </p>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-lime-accent text-[#070809] border-lime-accent font-semibold'
                  : 'bg-surface border-hairline text-ink-muted hover:text-ink hover:border-hairline-strong'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-20 text-center text-sm text-ink-muted">
          No published research notes under {category} yet.
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className="group bg-surface border border-hairline hover:border-hairline-strong transition-colors flex flex-col cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden border-b border-hairline bg-surface-elevated">
                <SafeImage
                  src={article.imagePath}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  fallbackLabel={article.category}
                />
              </div>
              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <div className="text-xs font-mono text-ink-subtle flex items-center gap-2">
                  <span>{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="text-xl font-semibold text-ink leading-snug mt-3 group-hover:text-lime-accent transition-colors">
                  {article.title}
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed mt-3 flex-1">
                  {article.summary}
                </p>
                <div className="mt-6 pt-4 border-t border-hairline text-xs font-medium text-ink group-hover:text-lime-accent inline-flex items-center gap-1.5 transition-colors">
                  Read full memo
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
