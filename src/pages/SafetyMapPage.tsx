import { useEffect, useState } from 'react';
import { IMAGES, MAP_PINS_LIST, ROUTE_OPTIONS } from '../data/safeherData';
import type { PageId } from '../types';
import { SafeImage } from '../components/SafeImage';
import { MapPinsModal } from '../components/MapPinsModal';

interface SafetyMapPageProps {
  initialQuery: string;
  onNavigate: (page: PageId) => void;
}

type LayerFilter = 'all' | 'light' | 'cctv' | 'alert';

function buildGoogleMapsRouteUrl(routeId: 'safe' | 'shortcut', rawQuery: string) {
  const route = ROUTE_OPTIONS.find((r) => r.id === routeId) ?? ROUTE_OPTIONS[0];
  const cleaned = rawQuery.replace('捷運忠孝復興站 → 回家路線', '').replace('捷運忠孝復興站 →', '').trim();
  const destination = cleaned || route.fallbackDestination;
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    '捷運忠孝復興站'
  )}&destination=${encodeURIComponent(destination)}&waypoints=${encodeURIComponent(
    route.waypoint
  )}&travelmode=walking`;
}

export function SafetyMapPage({ initialQuery, onNavigate }: SafetyMapPageProps) {
  const [searchText, setSearchText] = useState(
    initialQuery || '捷運忠孝復興站 → 回家路線'
  );
  const [activeLayer, setActiveLayer] = useState<LayerFilter>('all');
  const [selectedRouteId, setSelectedRouteId] = useState<'safe' | 'shortcut'>('safe');
  const [selectedPin, setSelectedPin] = useState({
    title: '49巷口・照明不足熱點',
    meta: '2小時前匿名回報・已為您自動避開',
    tone: 'error' as 'primary' | 'secondary' | 'error',
  });
  const [pinsModalOpen, setPinsModalOpen] = useState(false);

  useEffect(() => {
    if (initialQuery) {
      setSearchText(initialQuery);
    }
  }, [initialQuery]);

  const activeRoute =
    ROUTE_OPTIONS.find((r) => r.id === selectedRouteId) ?? ROUTE_OPTIONS[0];
  const mapsUrl = buildGoogleMapsRouteUrl(selectedRouteId, searchText);

  const layerButtons: {
    id: LayerFilter;
    label: string;
    icon?: string;
    iconColorClass?: string;
  }[] = [
    { id: 'all', label: '全部圖層' },
    { id: 'light', label: '照明充足', icon: 'lightbulb', iconColorClass: 'text-primary' },
    { id: 'cctv', label: '監視器', icon: 'videocam', iconColorClass: 'text-secondary' },
    { id: 'alert', label: '避開熱點', icon: 'warning', iconColorClass: 'text-error' },
  ];

  const mapPins = MAP_PINS_LIST.filter((pin) => {
    if (!pin.positionClass) return false;
    if (activeLayer === 'all') return true;
    if (activeLayer === 'light') return pin.layer === 'light' || pin.layer === 'store';
    return pin.layer === activeLayer;
  });

  const handleRecenter = () => {
    setSelectedPin({
      title: '已回到目前位置：捷運忠孝復興站',
      meta: '點選地圖或下方按鈕開啟 Google 地圖導航',
      tone: 'primary',
    });
  };

  return (
    <div className="min-h-screen flex flex-col pb-28">
      {/* Contextual Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-sm flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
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
            <h1 className="font-headline text-headline-md text-on-surface">安全地圖</h1>
          </div>

          <button
            type="button"
            onClick={() => setPinsModalOpen(true)}
            aria-label="圖層與標記清單"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-bright text-on-surface border border-outline-variant/50 shadow-sm transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              tune
            </span>
          </button>
        </div>

        {/* Searchbar */}
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="w-full flex items-center gap-gutter-sm rounded-full bg-surface-bright border border-outline-variant/60 px-gutter-lg py-gutter-sm shadow-sm focus-within:ring-2 focus-within:ring-primary"
        >
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="在 Google 地圖搜尋路線目的地"
            className="inline-flex items-center justify-center text-primary shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              search
            </span>
          </a>
          <input
            id="map-search-input"
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            aria-label="搜尋目的地或安全據點"
            placeholder="輸入目的地，開啟 Google 地圖路線"
            className="w-full border-0 bg-transparent p-0 font-body text-body-md text-on-surface placeholder:text-outline focus:ring-0 focus:outline-none"
          />
        </form>

        {/* Filter Layer Chips */}
        <div
          className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar"
          role="tablist"
          aria-label="地圖圖層篩選"
        >
          {layerButtons.map((layer) => {
            const selected = activeLayer === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveLayer(layer.id)}
                className={`shrink-0 inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs font-label text-label-sm transition duration-state-change ease-state-change active:scale-95 cursor-pointer ${
                  selected
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-bright border border-outline-variant/60 text-on-surface-variant hover:bg-mint-soft'
                }`}
              >
                {layer.icon && (
                  <span
                    className={`material-symbols-outlined text-label-lg ${
                      selected ? 'text-on-primary' : layer.iconColorClass
                    }`}
                    aria-hidden="true"
                  >
                    {layer.icon}
                  </span>
                )}
                <span>{layer.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-page-margin pb-gutter-md flex flex-col gap-gutter-lg">
        {/* Detailed Interactive Map View */}
        <section aria-label="詳細安全地圖">
          <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-sm shadow-sm">
            <div className="relative w-full h-56 rounded-lg overflow-hidden border border-outline-variant/40 bg-surface-container-low">
              {/* Clicking map canvas opens Google Maps with the selected route */}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`點擊地圖以 Google 地圖開啟「${activeRoute.title}」`}
                className="block w-full h-full group cursor-pointer"
              >
                <SafeImage
                  src={IMAGES.safetyMapBase}
                  alt="安心路線與危險熱點比較地圖"
                  className="w-full h-full object-cover transition duration-surface-enter group-hover:scale-[1.02]"
                  fallbackIcon="map"
                  fallbackLabel="點擊開啟 Google 地圖路線"
                />
              </a>

              {/* Google Maps Link */}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="在 Google 地圖查看路線"
                className="absolute left-3 top-3 z-20 rounded-full bg-surface-bright/95 text-primary border border-outline-variant/50 px-gutter-sm py-gutter-xs shadow-md inline-flex items-center gap-gutter-xs font-label text-label-sm transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  open_in_new
                </span>
                <span>Google 地圖</span>
              </a>

              {/* Map Pins List Link */}
              <button
                type="button"
                onClick={() => setPinsModalOpen(true)}
                aria-label="查看地點標記清單"
                className="absolute right-3 top-3 z-20 rounded-full bg-surface-bright/95 text-on-surface border border-outline-variant/50 px-gutter-sm py-gutter-xs shadow-md inline-flex items-center gap-gutter-xs font-label text-label-sm transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-label-lg text-primary"
                  aria-hidden="true"
                >
                  format_list_bulleted
                </span>
                <span>標記清單</span>
              </button>

              {/* Route Comparison SVG Overlay */}
              <svg
                viewBox="0 0 360 288"
                className="absolute inset-0 w-full h-full pointer-events-none z-10"
                aria-hidden="true"
              >
                {/* Alternative Shortcut Route */}
                <path
                  d="M 66 226 L 145 190 L 222 145 L 288 76"
                  fill="none"
                  stroke={selectedRouteId === 'shortcut' ? '#BA1A1A' : '#76767F'}
                  strokeWidth={selectedRouteId === 'shortcut' ? '6' : '3.5'}
                  strokeDasharray="7 6"
                  strokeLinecap="round"
                  opacity={selectedRouteId === 'shortcut' ? 1 : 0.7}
                />
                {/* Recommended Safe Route */}
                <path
                  d="M 66 226 Q 92 140 164 112 T 288 76"
                  fill="none"
                  stroke="#3E496B"
                  strokeWidth={selectedRouteId === 'safe' ? '6.5' : '3.5'}
                  strokeLinecap="round"
                  opacity={selectedRouteId === 'safe' ? 1 : 0.45}
                />
              </svg>

              {/* Start Point */}
              <div className="pointer-events-none absolute left-12 bottom-12 z-10 flex items-center justify-center">
                <span className="w-8 h-8 rounded-full bg-primary-container/90 flex items-center justify-center shadow-sm">
                  <span className="w-4 h-4 rounded-full bg-primary border-2 border-surface-bright" />
                </span>
              </div>

              {/* Destination Pin */}
              <div className="pointer-events-none absolute right-12 top-12 z-10 flex items-center justify-center">
                <span className="w-9 h-9 rounded-full bg-primary text-on-primary shadow-md flex items-center justify-center border-2 border-surface-bright">
                  <span className="material-symbols-outlined text-title-md icon-filled" aria-hidden="true">
                    flag
                  </span>
                </span>
              </div>

              {/* Interactive Pins */}
              {mapPins.map((pin) => {
                const colorClass =
                  pin.tone === 'error'
                    ? 'bg-error text-on-error'
                    : pin.tone === 'secondary'
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-primary text-on-primary';

                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() =>
                      setSelectedPin({
                        title: pin.title,
                        meta: pin.meta,
                        tone: pin.tone,
                      })
                    }
                    aria-label={pin.title}
                    className={`absolute ${pin.positionClass} z-20 w-8 h-8 rounded-full ${colorClass} shadow-md flex items-center justify-center transition duration-state-change ease-state-change hover:scale-110 cursor-pointer`}
                  >
                    <span className="material-symbols-outlined text-label-lg icon-filled" aria-hidden="true">
                      {pin.icon}
                    </span>
                  </button>
                );
              })}

              {/* Recenter Map Button */}
              <button
                type="button"
                onClick={handleRecenter}
                aria-label="回到目前位置"
                className="absolute right-3 bottom-3 z-20 w-10 h-10 rounded-full bg-surface-bright text-on-surface border border-outline-variant/50 shadow-md flex items-center justify-center transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  my_location
                </span>
              </button>

              {/* Selected Pin Callout */}
              <div className="pointer-events-none absolute left-3 bottom-3 z-20 max-w-64 rounded-md bg-surface-bright/95 border border-outline-variant/50 px-gutter-md py-gutter-sm shadow-md flex items-center gap-gutter-sm">
                <span
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                    selectedPin.tone === 'error'
                      ? 'bg-error'
                      : selectedPin.tone === 'secondary'
                        ? 'bg-secondary'
                        : 'bg-primary'
                  }`}
                />
                <div className="flex flex-col">
                  <span className="font-label text-label-sm text-on-surface">
                    {selectedPin.title}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {selectedPin.meta}
                  </span>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* Route Comparison Section */}
        <section aria-label="多條路線比較" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">路線安全比較</h2>
            <span className="font-label text-label-sm text-on-surface-variant">
              共 {ROUTE_OPTIONS.length} 條步行路線
            </span>
          </div>

          {ROUTE_OPTIONS.map((route) => {
            const isSelected = route.id === selectedRouteId;
            return (
              <button
                key={route.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedRouteId(route.id)}
                className={`w-full text-left rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition duration-state-change ease-state-change active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-primary-container border-2 border-primary'
                    : 'bg-surface-bright border border-outline-variant/50 hover:bg-mint-soft'
                }`}
              >
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full ${
                        route.badgeTone === 'primary'
                          ? 'bg-primary text-on-primary'
                          : 'bg-blush-soft text-error'
                      }`}
                    >
                      {route.badgeText}
                    </span>
                    <h3
                      className={`font-title text-title-md ${
                        isSelected ? 'text-on-primary-container' : 'text-on-surface'
                      }`}
                    >
                      {route.title}
                    </h3>
                  </div>
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      isSelected ? 'text-on-primary-container' : 'text-on-surface-variant'
                    }`}
                  >
                    {route.meta}
                  </span>
                </div>

                <p className="font-body text-body-md text-on-surface-variant">
                  {route.description}
                </p>
              </button>
            );
          })}

          {/* Primary CTA opening Google Maps with selected route */}
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md shadow-md transition duration-state-change ease-state-change hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              navigation
            </span>
            <span className="font-label text-label-lg">
              {selectedRouteId === 'safe'
                ? '開始安心路線導航'
                : '開啟 49 巷捷徑導航'}
            </span>
          </a>
        </section>
      </main>

      <MapPinsModal open={pinsModalOpen} onClose={() => setPinsModalOpen(false)} />
    </div>
  );
}
