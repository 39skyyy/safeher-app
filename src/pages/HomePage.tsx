import { useState, type FormEvent } from 'react';
import { HOME_MAP_PINS, IMAGES } from '../data/safeherData';
import type { PageId } from '../types';
import { SafeImage } from '../components/SafeImage';
import { MapPinsModal } from '../components/MapPinsModal';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSearchDestination: (query: string) => void;
}

export function HomePage({ onNavigate, onSearchDestination }: HomePageProps) {
  const [searchValue, setSearchValue] = useState('');
  const [callout, setCallout] = useState({
    title: '照明不足',
    time: '2小時前回報',
    tone: 'error' as 'primary' | 'secondary' | 'error',
  });
  const [pinsModalOpen, setPinsModalOpen] = useState(false);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const query = searchValue.trim() || '捷運忠孝復興站';
    onSearchDestination(query);
    onNavigate('map');
  };

  return (
    <main className="px-page-margin flex flex-col gap-gutter-xl pb-28">
      {/* Editorial Pastel Hero Banner */}
      <section
        aria-label="安心同行理念"
        className="relative rounded-xl bg-surface-bright border border-outline-variant/40 overflow-hidden shadow-sm"
      >
        <div className="relative z-10 p-gutter-lg pr-32 flex flex-col gap-gutter-sm min-h-40 justify-center">
          <span className="inline-flex self-start items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-mint-soft text-primary font-label text-label-sm">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              wb_sunny
            </span>
            今日周邊照明良好
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-on-surface text-balance">
            讓每一段路，都能安心前行。
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            探索環境，掌握資訊，讓安全成為日常。
          </p>
        </div>
        <SafeImage
          src={IMAGES.heroWalkPastel}
          alt="女性在柔和粉彩城市步道安心前行的插畫"
          className="absolute right-0 bottom-0 top-0 w-44 h-full object-cover object-right pointer-events-none opacity-95"
          fallbackIcon="directions_walk"
        />
      </section>

      {/* Destination Searchbar */}
      <section aria-label="搜尋目的地">
        <form
          role="search"
          onSubmit={handleSearchSubmit}
          className="w-full flex items-center gap-gutter-sm rounded-full bg-surface-bright border border-outline-variant/60 px-gutter-lg py-gutter-sm shadow-sm focus-within:ring-2 focus-within:ring-primary"
        >
          <button
            type="submit"
            aria-label="搜尋地點"
            className="inline-flex items-center justify-center text-primary shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              search
            </span>
          </button>
          <input
            id="home-search-input"
            type="search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            aria-label="搜尋地點或目的地"
            placeholder="搜尋地點或目的地"
            className="w-full border-0 bg-transparent p-0 font-body text-body-md text-on-surface placeholder:text-outline focus:ring-0 focus:outline-none"
          />
        </form>
      </section>

      {/* Live Safety Map Preview Card */}
      <section aria-label="即時安全地圖預覽">
        <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-md shadow-sm flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <h2 className="font-title text-title-md text-on-surface">周邊安全動態</h2>
              <span
                role="status"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-primary-container text-on-primary-container"
              >
                <span className="font-label text-label-sm">即時更新</span>
              </span>
            </div>
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs text-primary font-label text-label-sm hover:underline"
            >
              <span>Google 地圖</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </header>

          {/* Interactive Map Canvas */}
          <div className="relative w-full h-44 rounded-lg overflow-hidden border border-outline-variant/40 bg-surface-container-low">
            <button
              type="button"
              onClick={() => onNavigate('map')}
              aria-label="前往安全地圖頁面"
              className="block w-full h-full cursor-pointer"
            >
              <SafeImage
                src={IMAGES.safetyMapBase}
                alt="周邊街區安全地圖"
                className="w-full h-full object-cover"
                fallbackIcon="map"
                fallbackLabel="點擊開啟安全地圖"
              />
            </button>

            {/* User Location Pin */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              <span className="w-8 h-8 rounded-full bg-primary-container/80 flex items-center justify-center">
                <span className="w-4 h-4 rounded-full bg-primary border-2 border-surface-bright shadow-sm" />
              </span>
            </div>

            {/* Interactive Pins */}
            {HOME_MAP_PINS.map((pin) => {
              const toneClass =
                pin.tone === 'error'
                  ? 'bg-error text-on-error'
                  : 'bg-secondary text-on-secondary';

              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() =>
                    setCallout({ title: pin.title, time: pin.meta, tone: pin.tone })
                  }
                  aria-label={`${pin.badgeText}：${pin.title}`}
                  className={`absolute ${pin.positionClass} w-8 h-8 rounded-full ${toneClass} shadow-md flex items-center justify-center transition duration-state-change ease-state-change hover:scale-110 cursor-pointer`}
                >
                  <span className="material-symbols-outlined text-label-lg icon-filled" aria-hidden="true">
                    {pin.icon}
                  </span>
                </button>
              );
            })}

            {/* Floating Callout Bubble */}
            <div className="pointer-events-none absolute left-3 bottom-3 max-w-60 rounded-md bg-surface-bright/95 border border-outline-variant/50 px-gutter-md py-gutter-sm shadow-md flex items-center gap-gutter-sm">
              <span
                className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                  callout.tone === 'error' ? 'bg-error' : 'bg-secondary'
                }`}
              />
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-on-surface">
                  {callout.title}
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  {callout.time}
                </span>
              </div>
            </div>
          </div>

          {/* Map Pin List Trigger */}
          <button
            type="button"
            onClick={() => setPinsModalOpen(true)}
            className="w-full rounded-lg bg-surface-container-low border border-outline-variant/40 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 cursor-pointer"
          >
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                pin_drop
              </span>
              <span className="font-label text-label-sm text-on-surface">
                查看 Google 地圖地點標記清單（5 處）
              </span>
            </div>
            <span className="material-symbols-outlined text-title-md text-on-surface-variant" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </article>
      </section>

      {/* Quick Actions Row */}
      <section aria-label="核心功能入口" className="flex flex-col gap-gutter-sm">
        <div className="grid grid-cols-4 gap-gutter-sm items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="h-full rounded-lg bg-surface-bright border border-outline-variant/40 px-gutter-xs py-gutter-md shadow-sm flex flex-col items-center justify-center gap-gutter-sm text-center transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <span className="w-11 h-11 rounded-md bg-lavender-soft text-secondary inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md icon-filled" aria-hidden="true">
                location_on
              </span>
            </span>
            <span className="font-label text-label-sm text-on-surface">安全地圖</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('report')}
            className="h-full rounded-lg bg-surface-bright border border-outline-variant/40 px-gutter-xs py-gutter-md shadow-sm flex flex-col items-center justify-center gap-gutter-sm text-center transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <span className="w-11 h-11 rounded-md bg-blush-soft text-error inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md icon-filled" aria-hidden="true">
                campaign
              </span>
            </span>
            <span className="font-label text-label-sm text-on-surface">匿名回報</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('scenario')}
            className="h-full rounded-lg bg-surface-bright border border-outline-variant/40 px-gutter-xs py-gutter-md shadow-sm flex flex-col items-center justify-center gap-gutter-sm text-center transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <span className="w-11 h-11 rounded-md bg-mint-soft text-primary inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md icon-filled" aria-hidden="true">
                psychology_alt
              </span>
            </span>
            <span className="font-label text-label-sm text-on-surface">情境模擬</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('guide')}
            className="h-full rounded-lg bg-surface-bright border border-outline-variant/40 px-gutter-xs py-gutter-md shadow-sm flex flex-col items-center justify-center gap-gutter-sm text-center transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <span className="w-11 h-11 rounded-md bg-sunny-soft text-on-tertiary-container inline-flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md icon-filled" aria-hidden="true">
                diversity_3
              </span>
            </span>
            <span className="font-label text-label-sm text-on-surface">安全指南</span>
          </button>
        </div>
      </section>

      {/* Sunny "Pick up" Community Highlight */}
      <section aria-label="精選社群通知">
        <article className="w-full rounded-xl bg-sunny-soft border border-outline-variant/30 p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-inverse-surface text-inverse-on-surface">
              Pick up
            </span>
            <span className="font-mono text-mono-sm text-on-tertiary-container tabular-nums">
              15分鐘前
            </span>
          </header>
          <div>
            <h3 className="font-title text-title-md text-on-tertiary-container mb-gutter-xs">
              捷運忠孝復興站 2號出口照明修復完成
            </h3>
            <p className="font-body text-body-md text-on-tertiary-container text-pretty">
              已有 12 位夥伴確認該路段夜間能見度良好，可安心步行返家。
            </p>
          </div>
          <footer className="flex items-center justify-end">
            <button
              type="button"
              onClick={() => onNavigate('map')}
              className="inline-flex items-center gap-gutter-xs rounded-full bg-surface-bright text-on-surface px-gutter-lg py-gutter-sm shadow-sm transition duration-state-change ease-state-change hover:opacity-90 active:scale-95 cursor-pointer"
            >
              <span className="font-label text-label-lg">查看安心路線</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </footer>
        </article>
      </section>

      {/* Safety Data Center Banner */}
      <section aria-label="安全數據中心">
        <button
          type="button"
          onClick={() => onNavigate('data')}
          className="w-full text-left rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
        >
          <div className="flex items-center gap-gutter-md">
            <span className="w-11 h-11 rounded-full bg-lavender-soft text-secondary inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                bar_chart
              </span>
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-title text-title-md text-on-surface">安全數據中心</h3>
              <p className="font-label text-label-sm text-on-surface-variant">
                查看熱點地圖與統計分析
              </p>
            </div>
          </div>
          <span className="material-symbols-outlined text-outline" aria-hidden="true">
            chevron_right
          </span>
        </button>
      </section>

      <MapPinsModal open={pinsModalOpen} onClose={() => setPinsModalOpen(false)} />
    </main>
  );
}
