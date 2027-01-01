import { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { ASSETS } from '../data/demoData';
import { EducationModule } from '../types';

interface LearnPageProps {
  modules: EducationModule[];
}

const TRACKS = ['All', 'Foundations', 'Spot Execution', 'Derivatives', 'Risk Management'] as const;

export function LearnPage({ modules }: LearnPageProps) {
  const [selectedTrack, setSelectedTrack] = useState<(typeof TRACKS)[number]>('All');
  const [expandedId, setExpandedId] = useState<string>(modules[0]?.id ?? '');

  const filtered = useMemo(() => {
    if (selectedTrack === 'All') return modules;
    return modules.filter((m) => m.track === selectedTrack);
  }, [modules, selectedTrack]);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      {/* Split Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-hairline items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="text-xs font-mono text-lime-accent mb-2">
            Learn Crypto
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-ink leading-tight">
            Practical Market Education Without the Noise
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed mt-4 max-w-xl">
            Structured curriculum modules covering order books, spot sizing, perpetual futures mechanics, and post-trade review loops. Designed for self-directed learners focused on longevity.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {TRACKS.map((track) => (
              <button
                key={track}
                onClick={() => setSelectedTrack(track)}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedTrack === track
                    ? 'bg-lime-accent text-[#070809] border-lime-accent font-semibold'
                    : 'bg-surface border-hairline text-ink-muted hover:text-ink'
                }`}
              >
                {track}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[260px] border border-hairline overflow-hidden bg-surface-elevated">
          <SafeImage
            src={ASSETS.learnDesk}
            alt="Minimal dark analyst desk representing focused market study"
            className="w-full h-full object-cover"
            fallbackLabel="Curriculum Study Desk"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070809]/70 via-transparent to-transparent"
          />
        </div>
      </div>

      {/* Curriculum Accordion / Syllabus */}
      <div className="mt-10 divide-y divide-hairline border-y border-hairline">
        {filtered.map((mod) => {
          const isOpen = expandedId === mod.id;
          return (
            <div key={mod.id} className="bg-obsidian">
              <button
                onClick={() => setExpandedId(isOpen ? '' : mod.id)}
                aria-expanded={isOpen}
                className="w-full text-left py-7 px-2 sm:px-4 flex items-start justify-between gap-6 hover:bg-surface/40 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-5 sm:gap-8">
                  <span className="font-mono text-sm text-lime-accent tabular-nums pt-0.5">
                    {mod.number}
                  </span>
                  <div>
                    <div className="text-xs font-mono text-ink-subtle flex flex-wrap items-center gap-2 mb-1.5">
                      <span>{mod.track}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.lessonsCount} lessons</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.duration}</span>
                    </div>
                    <h2 className="text-xl font-semibold text-ink">
                      {mod.title}
                    </h2>
                    <p className="text-sm text-ink-muted leading-relaxed mt-2 max-w-2xl">
                      {mod.summary}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-ink-subtle shrink-0 mt-1 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-lime-accent' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 sm:px-16 pb-8 pt-2">
                  <div className="bg-surface border border-hairline p-6">
                    <div className="text-xs font-mono text-ink-subtle mb-3">
                      Learning Objectives
                    </div>
                    <ul className="space-y-2 text-sm text-ink leading-relaxed">
                      {mod.objectives.map((obj, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="text-lime-accent font-mono text-xs pt-0.5">
                            —
                          </span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>

                    {mod.keyFormula && (
                      <div className="mt-5 pt-4 border-t border-hairline">
                        <div className="text-[11px] font-mono text-ink-subtle mb-1">
                          Core Reference Formula
                        </div>
                        <div className="text-sm font-mono text-lime-accent">
                          {mod.keyFormula}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
