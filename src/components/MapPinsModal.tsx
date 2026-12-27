import { MAP_PINS_LIST } from '../data/safeherData';

interface MapPinsModalProps {
  open: boolean;
  onClose: () => void;
}

export function MapPinsModal({ open, onClose }: MapPinsModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Google 地圖地點標記清單"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-inverse-surface/50 backdrop-blur-xs p-page-margin"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl bg-surface-bright border border-outline-variant/50 shadow-xl p-gutter-lg flex flex-col gap-gutter-md max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-surface">地點標記清單</h2>
            <span className="font-label text-label-sm text-on-surface-variant">
              共 {MAP_PINS_LIST.length} 處周邊安全與提醒據點
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉標記清單"
            className="w-10 h-10 rounded-full bg-surface-container-low text-on-surface inline-flex items-center justify-center hover:bg-mint-soft transition duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="divide-y divide-outline-variant/40">
          {MAP_PINS_LIST.map((pin) => {
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pin.query)}`;
            const badgeStyle =
              pin.tone === 'error'
                ? 'bg-blush-soft text-error'
                : pin.tone === 'secondary'
                  ? 'bg-lavender-soft text-secondary'
                  : 'bg-mint-soft text-primary';

            return (
              <div
                key={pin.id}
                className="py-gutter-md flex items-center justify-between gap-gutter-md"
              >
                <div className="flex items-start gap-gutter-md min-w-0">
                  <span
                    className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 ${badgeStyle}`}
                  >
                    <span className="material-symbols-outlined text-title-md icon-filled" aria-hidden="true">
                      {pin.icon}
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <span className="font-title text-title-md text-on-surface">
                      {pin.title}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {pin.address}
                    </span>
                    <span className="font-label text-label-sm text-outline">{pin.meta}</span>
                  </div>
                </div>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`在 Google 地圖開啟 ${pin.title}`}
                  className="shrink-0 inline-flex items-center gap-gutter-xs rounded-full bg-surface-container-low text-primary px-gutter-md py-gutter-xs font-label text-label-sm hover:bg-mint-soft transition duration-state-change ease-state-change"
                >
                  <span>地圖</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    open_in_new
                  </span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
