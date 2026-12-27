import {
  DATA_CENTER_BREAKDOWN,
  DATA_CENTER_IMPROVEMENTS,
  IMAGES,
} from '../data/safeherData';
import type { PageId } from '../types';
import { SafeImage } from '../components/SafeImage';

interface DataCenterPageProps {
  onNavigate: (page: PageId) => void;
}

export function DataCenterPage({ onNavigate }: DataCenterPageProps) {
  return (
    <div className="min-h-screen flex flex-col pb-gutter-xl">
      {/* Contextual Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="返回首頁"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-bright text-on-surface border border-outline-variant/50 shadow-sm transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <h1 className="font-headline text-headline-md text-on-surface">安全數據中心</h1>
        </div>

        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container"
        >
          <span className="font-label text-label-sm">近 30 天</span>
        </span>
      </header>

      {/* Main Content */}
      <main className="px-page-margin flex flex-col gap-gutter-lg">
        {/* Top Summary Metrics */}
        <section aria-label="數據總覽" className="grid grid-cols-2 gap-gutter-md items-stretch">
          <article className="h-full rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">
              社群有效回報
            </span>
            <span className="font-display text-display-lg-mobile text-primary tabular-nums">
              1,284
            </span>
            <span className="font-label text-label-sm text-on-surface-variant">
              較上月 +14%
            </span>
          </article>

          <article className="h-full rounded-xl bg-sunny-soft border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-tertiary-container">
              已改善案件
            </span>
            <span className="font-display text-display-lg-mobile text-on-tertiary-container tabular-nums">
              342
            </span>
            <span className="font-label text-label-sm text-on-tertiary-container">
              照明與設備修復
            </span>
          </article>
        </section>

        {/* Hotspot Map Summary */}
        <section aria-label="安全熱點分布">
          <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-md shadow-sm flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
              <h2 className="font-title text-title-md text-on-surface">區域熱點分布</h2>
              <span className="font-label text-label-sm text-on-surface-variant">
                大安區・信義區
              </span>
            </header>

            <div className="relative w-full h-44 rounded-lg overflow-hidden border border-outline-variant/40 bg-surface-container-low">
              <SafeImage
                src={IMAGES.safetyMapBase}
                alt="區域安全回報熱點分布圖"
                className="w-full h-full object-cover"
                fallbackIcon="map"
              />
              {/* Soft Heat Zones */}
              <span className="absolute left-16 top-10 w-16 h-16 rounded-full bg-error/30 border border-error/50 pointer-events-none" />
              <span className="absolute right-14 bottom-8 w-20 h-20 rounded-full bg-secondary/25 border border-secondary/40 pointer-events-none" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary/25 border border-primary/40 pointer-events-none" />

              {/* Legend Pill */}
              <div className="absolute left-3 bottom-3 rounded-full bg-surface-bright/95 border border-outline-variant/50 px-gutter-md py-gutter-xs shadow-sm flex items-center gap-gutter-md">
                <span className="inline-flex items-center gap-gutter-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-error" />
                  <span className="font-label text-label-sm text-on-surface">高頻回報</span>
                </span>
                <span className="inline-flex items-center gap-gutter-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary" />
                  <span className="font-label text-label-sm text-on-surface">改善追蹤中</span>
                </span>
              </div>

              {/* Google Maps Link */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=台北市大安區信義區"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="在 Google 地圖查看區域熱點"
                className="absolute right-3 bottom-3 rounded-full bg-surface-bright/95 text-primary border border-outline-variant/50 px-gutter-sm py-gutter-xs shadow-sm inline-flex items-center gap-gutter-xs font-label text-label-sm transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  open_in_new
                </span>
                <span>Google 地圖</span>
              </a>
            </div>
          </article>
        </section>

        {/* Problem Type Breakdown */}
        <section
          aria-label="問題類型統計"
          className="rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-on-surface">問題類型佔比</h2>
            <span className="font-label text-label-sm text-on-surface-variant">
              依回報次數排序
            </span>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {DATA_CENTER_BREAKDOWN.map((item) => (
              <div key={item.label} className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-on-surface">{item.label}</span>
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${item.textClass}`}
                  >
                    {item.percent}%
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.barClass}`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Improvement Progress Tracker */}
        <section aria-label="改善進度追蹤" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">環境改善進度</h2>
            <span className="font-label text-label-sm text-primary">管理單位同步中</span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {DATA_CENTER_IMPROVEMENTS.map((item) => (
              <article
                key={item.place}
                className="rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-md shadow-sm flex items-center justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-title text-title-md text-on-surface">{item.place}</span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    {item.detail}
                  </span>
                </div>
                <span
                  className={`shrink-0 font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full ${item.badgeClass}`}
                >
                  {item.status}
                </span>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
