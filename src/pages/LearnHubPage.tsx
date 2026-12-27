import { useState } from 'react';
import { SAFETY_TIPS } from '../data/safeherData';
import type { PageId } from '../types';

interface LearnHubPageProps {
  completedUnits: number;
  onNavigate: (page: PageId) => void;
}

export function LearnHubPage({ completedUnits, onNavigate }: LearnHubPageProps) {
  const [expandedTipId, setExpandedTipId] = useState<string | null>(null);
  const totalUnits = 8;
  const clampedUnits = Math.min(completedUnits, totalUnits);
  const progressPercent = Math.round((clampedUnits / totalUnits) * 100);

  return (
    <main className="px-page-margin flex flex-col gap-gutter-lg pt-gutter-sm pb-28">
      {/* Learning Progress Hero Card */}
      <section aria-label="學習進度總覽">
        <article className="rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-md text-on-surface">
                自我保護與共同守護
              </h1>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                透過情境演練與旁觀者指南，累積日常應變力。
              </p>
            </div>
            <span
              role="status"
              className="shrink-0 inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-primary-container text-on-primary-container tabular-nums"
            >
              <span className="font-mono text-mono-sm">
                {clampedUnits} / {totalUnits}
              </span>
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-on-surface-variant">
                已完成 {clampedUnits} 個單元
              </span>
              <span className="font-mono text-mono-sm text-primary tabular-nums">
                {progressPercent}%
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-surface-enter"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </article>
      </section>

      {/* Continue Learning Highlight */}
      <section aria-label="接續練習">
        <article className="w-full rounded-xl bg-sunny-soft border border-outline-variant/30 p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-inverse-surface text-inverse-on-surface">
              接續練習
            </span>
            <span className="font-mono text-mono-sm text-on-tertiary-container tabular-nums">
              約 5 分鐘
            </span>
          </header>
          <div>
            <h2 className="font-title text-title-md text-on-tertiary-container mb-gutter-xs">
              夜間返家・尾隨應對演練
            </h2>
            <p className="font-body text-body-md text-on-tertiary-container text-pretty">
              練習判斷安全空間與求助時機，建立冷靜應對的直覺反應。
            </p>
          </div>
          <footer className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => onNavigate('scenario')}
              className="inline-flex items-center gap-gutter-xs rounded-full bg-surface-bright text-on-surface px-gutter-lg py-gutter-sm shadow-sm transition duration-state-change ease-state-change hover:opacity-90 active:scale-95 cursor-pointer"
            >
              <span className="font-label text-label-lg">繼續練習</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </footer>
        </article>
      </section>

      {/* Core Learning Modules */}
      <section aria-label="學習分類" className="flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-md text-on-surface px-gutter-xs">學習單元</h2>

        <div className="grid grid-cols-2 gap-gutter-md items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('scenario')}
            className="h-full text-left rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col items-start gap-gutter-md transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 cursor-pointer"
          >
            <span className="w-11 h-11 rounded-md bg-mint-soft text-primary inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md icon-filled" aria-hidden="true">
                psychology_alt
              </span>
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-on-surface">情境模擬</h3>
              <p className="font-label text-label-sm text-on-surface-variant">
                4 個互動應變單元
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('guide')}
            className="h-full text-left rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col items-start gap-gutter-md transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 cursor-pointer"
          >
            <span className="w-11 h-11 rounded-md bg-lavender-soft text-secondary inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md icon-filled" aria-hidden="true">
                diversity_3
              </span>
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-on-surface">旁觀者指南</h3>
              <p className="font-label text-label-sm text-on-surface-variant">
                4 原則與示範話術
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Quick Safety Tips Articles */}
      <section aria-label="精選安全小知識" className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between px-gutter-xs">
          <h2 className="font-title text-title-md text-on-surface">精選安全知識</h2>
          <span className="font-label text-label-sm text-primary">每週更新</span>
        </div>

        <div className="rounded-xl bg-surface-bright border border-outline-variant/40 shadow-sm divide-y divide-outline-variant/40 overflow-hidden">
          {SAFETY_TIPS.map((tip) => {
            const expanded = expandedTipId === tip.id;
            return (
              <div key={tip.id} className="flex flex-col">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpandedTipId(expanded ? null : tip.id)}
                  className="w-full text-left p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-mint-soft transition duration-state-change ease-state-change cursor-pointer"
                >
                  <div className="flex items-center gap-gutter-md">
                    <span
                      className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 ${tip.iconBgClass} ${tip.iconTextClass}`}
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {tip.icon}
                      </span>
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-md text-on-surface">{tip.title}</span>
                      <span className="font-label text-label-sm text-on-surface-variant">
                        {tip.subtitle}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-on-surface-variant transition-transform duration-state-change ${
                      expanded ? 'rotate-90 text-primary' : ''
                    }`}
                    aria-hidden="true"
                  >
                    chevron_right
                  </span>
                </button>
                {expanded && (
                  <div className="px-gutter-lg pb-gutter-md pt-gutter-xs bg-surface-container-low/60">
                    <p className="font-body text-body-md text-on-surface-variant whitespace-pre-line text-pretty">
                      {tip.content}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
