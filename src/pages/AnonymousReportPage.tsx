import { useRef, useState, type ChangeEvent } from 'react';
import {
  IMAGES,
  PRESET_REPORT_LOCATIONS,
  REPORT_CATEGORIES,
  REPORT_TIME_RANGES,
} from '../data/safeherData';
import type { AnonymousReport, PageId, ReportCategory, ReportTimeRange } from '../types';
import { SafeImage } from '../components/SafeImage';

interface AnonymousReportPageProps {
  onNavigate: (page: PageId) => void;
  onSubmitReport: (report: AnonymousReport) => void;
}

export function AnonymousReportPage({
  onNavigate,
  onSubmitReport,
}: AnonymousReportPageProps) {
  const [locationIndex, setLocationIndex] = useState(0);
  const [customLocation, setCustomLocation] = useState(PRESET_REPORT_LOCATIONS[0]);
  const [editingLocation, setEditingLocation] = useState(false);
  const [category, setCategory] = useState<ReportCategory>('照明不足');
  const [timeRange, setTimeRange] = useState<ReportTimeRange>('剛剛發生');
  const [notes, setNotes] = useState('');
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    customLocation
  )}`;

  const handleRelocate = () => {
    const next = (locationIndex + 1) % PRESET_REPORT_LOCATIONS.length;
    setLocationIndex(next);
    setCustomLocation(PRESET_REPORT_LOCATIONS[next]);
    setEditingLocation(false);
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoName(file.name);
    }
  };

  const handleSubmit = () => {
    const newReport: AnonymousReport = {
      id: `rep-${Date.now()}`,
      location: customLocation.trim() || PRESET_REPORT_LOCATIONS[0],
      category,
      timeRange,
      notes: notes.trim(),
      hasPhoto: Boolean(photoName),
      photoName: photoName ?? undefined,
      createdAt: new Date().toLocaleString('zh-TW', {
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    onSubmitReport(newReport);
    setSubmitted(true);
    setNotes('');
    setPhotoName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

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
          <h1 className="font-headline text-headline-md text-on-surface">匿名回報</h1>
        </div>

        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container"
        >
          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
            lock
          </span>
          <span className="font-label text-label-sm">完全匿名</span>
        </span>
      </header>

      {/* Main Form Flow */}
      <main className="px-page-margin flex flex-col gap-gutter-xl">
        {/* Privacy Reassurance Card */}
        <section
          aria-label="隱私保護說明"
          className="rounded-xl bg-mint-soft border border-outline-variant/40 p-gutter-md flex items-start gap-gutter-md"
        >
          <span className="w-9 h-9 rounded-full bg-surface-bright text-primary inline-flex items-center justify-center shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              verified_user
            </span>
          </span>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-label text-label-lg text-on-primary-container">
              不記錄個人身分與裝置資訊
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              回報內容將先經審核機制確認資訊品質，再共享至周邊安全地圖，協助更多夥伴提前留意。
            </p>
          </div>
        </section>

        {/* Step 1: Location Picker */}
        <section aria-label="回報地點" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">1. 確認地點位置</h2>
            <button
              type="button"
              onClick={handleRelocate}
              className="inline-flex items-center gap-gutter-xs text-primary font-label text-label-sm hover:underline cursor-pointer"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                my_location
              </span>
              <span>重新定位</span>
            </button>
          </div>

          <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-md shadow-sm flex flex-col gap-gutter-md">
            <div className="relative w-full h-36 rounded-lg overflow-hidden border border-outline-variant/40 bg-surface-container-low">
              <SafeImage
                src={IMAGES.safetyMapBase}
                alt="回報地點地圖位置"
                className="w-full h-full object-cover"
                fallbackIcon="location_on"
              />
              {/* Selected Report Pin */}
              <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="w-10 h-10 rounded-full bg-primary text-on-primary shadow-md flex items-center justify-center border-2 border-surface-bright">
                  <span className="material-symbols-outlined text-title-md icon-filled" aria-hidden="true">
                    add_location_alt
                  </span>
                </span>
              </div>

              {/* Google Maps Link */}
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="在 Google 地圖查看回報地點"
                className="absolute right-3 bottom-3 rounded-full bg-surface-bright/95 text-primary border border-outline-variant/50 px-gutter-sm py-gutter-xs shadow-md inline-flex items-center gap-gutter-xs font-label text-label-sm transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  open_in_new
                </span>
                <span>Google 地圖</span>
              </a>
            </div>

            {editingLocation ? (
              <div className="flex items-center gap-gutter-sm px-gutter-xs">
                <input
                  type="text"
                  value={customLocation}
                  onChange={(e) => setCustomLocation(e.target.value)}
                  aria-label="輸入回報地點"
                  className="flex-1 rounded-sm border border-outline-variant bg-surface-container-low px-gutter-sm py-gutter-xs font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setEditingLocation(false)}
                  className="rounded-full bg-primary text-on-primary px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer"
                >
                  確定
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-gutter-md px-gutter-xs">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    目前標記位置
                  </span>
                  <span className="font-label text-label-lg text-on-surface">
                    {customLocation}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingLocation(true)}
                  className="inline-flex items-center gap-gutter-xs rounded-full bg-surface-container text-on-surface px-gutter-md py-gutter-xs transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 cursor-pointer"
                >
                  <span className="font-label text-label-sm">微調位置</span>
                </button>
              </div>
            )}
          </article>
        </section>

        {/* Step 2: Report Category */}
        <section aria-label="選擇回報類型" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">2. 選擇疑慮類型</h2>
            <span className="font-label text-label-sm text-on-surface-variant">
              可單選最符合項目
            </span>
          </div>

          <div
            className="grid grid-cols-2 gap-gutter-md items-stretch"
            role="radiogroup"
            aria-label="疑慮類型"
          >
            {REPORT_CATEGORIES.map((item) => {
              const selected = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setCategory(item.id);
                    setSubmitted(false);
                  }}
                  className={`h-full rounded-lg p-gutter-md flex flex-col items-start gap-gutter-sm text-left transition duration-state-change ease-state-change active:scale-95 cursor-pointer ${
                    selected
                      ? 'bg-primary-container border-2 border-primary'
                      : 'bg-surface-bright border border-outline-variant/50 hover:bg-mint-soft'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-md inline-flex items-center justify-center ${
                      selected
                        ? 'bg-surface-bright text-primary shadow-sm'
                        : `${item.iconBgClass} ${item.iconTextClass}`
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-lg icon-filled" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-title text-title-md ${
                        selected ? 'text-on-primary-container' : 'text-on-surface'
                      }`}
                    >
                      {item.id}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {item.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 3: Time & Description */}
        <section aria-label="發生時段與補充說明" className="flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-on-surface px-gutter-xs">
            3. 發生時段與補充說明
          </h2>

          <div
            className="flex flex-wrap items-center gap-gutter-sm"
            role="radiogroup"
            aria-label="發生時段"
          >
            {REPORT_TIME_RANGES.map((range) => {
              const selected = timeRange === range;
              return (
                <button
                  key={range}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setTimeRange(range);
                    setSubmitted(false);
                  }}
                  className={`rounded-full px-gutter-lg py-gutter-xs font-label text-label-sm transition duration-state-change ease-state-change active:scale-95 cursor-pointer ${
                    selected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-bright border border-outline-variant/60 text-on-surface-variant hover:bg-mint-soft'
                  }`}
                >
                  <span>{range}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-surface-bright border border-outline-variant/50 p-gutter-md shadow-sm flex flex-col gap-gutter-md">
            <label htmlFor="report-notes" className="sr-only">
              現場狀況補充說明
            </label>
            <textarea
              id="report-notes"
              rows={3}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setSubmitted(false);
              }}
              placeholder="簡短描述現場狀況（選填，請勿填寫個人姓名或聯絡方式）"
              className="w-full border-0 bg-transparent p-0 font-body text-body-md text-on-surface placeholder:text-outline focus:ring-0 focus:outline-none resize-none"
            />

            <div className="border-t border-outline-variant/40 pt-gutter-sm flex items-center justify-between gap-gutter-sm flex-wrap">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
                aria-label="選擇環境照片"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-gutter-sm rounded-full bg-surface-container-low text-on-surface px-gutter-md py-gutter-xs transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  add_a_photo
                </span>
                <span className="font-label text-label-sm">
                  {photoName ? `已選擇：${photoName}` : '附上環境照片'}
                </span>
              </button>
              <span className="font-label text-label-sm text-on-surface-variant">
                自動清除定位資訊
              </span>
            </div>
          </div>
        </section>

        {/* Submit Confirmation Feedback */}
        {submitted && (
          <div
            role="status"
            className="rounded-xl bg-sunny-soft border border-outline-variant/40 p-gutter-md flex items-center gap-gutter-md"
          >
            <span className="w-9 h-9 rounded-full bg-surface-bright text-primary inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                check_circle
              </span>
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-on-tertiary-container">
                已收到您的匿名回報
              </span>
              <span className="font-body text-body-md text-on-tertiary-container">
                審核機制確認後，將盡快更新至周邊安全地圖，並已儲存至「我的匿名回報紀錄」。
              </span>
            </div>
          </div>
        )}

        {/* Submit CTA */}
        <footer className="flex flex-col gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md shadow-md transition duration-state-change ease-state-change hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              send
            </span>
            <span className="font-label text-label-lg">匿名提交回報</span>
          </button>
          <p className="font-label text-label-sm text-on-surface-variant text-center">
            若遇緊急危險，請立即撥打 110 或前往鄰近安心庇護點
          </p>
        </footer>
      </main>
    </div>
  );
}
