import { useState, type FormEvent } from 'react';
import type { AnonymousReport, EmergencyContact, PageId, UserSettings } from '../types';

interface ProfilePageProps {
  settings: UserSettings;
  reports: AnonymousReport[];
  completedUnits: number;
  onUpdateSettings: (next: UserSettings) => void;
  onNavigate: (page: PageId) => void;
}

interface SwitchButtonProps {
  checked: boolean;
  label: string;
  onToggle: () => void;
}

function SwitchButton({ checked, label, onToggle }: SwitchButtonProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={`w-12 h-7 rounded-full p-gutter-xs flex items-center transition duration-state-change ease-state-change shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
        checked
          ? 'bg-primary justify-end'
          : 'bg-surface-container-highest justify-start'
      }`}
    >
      <span className="w-5 h-5 rounded-full bg-surface-bright shadow-sm" />
    </button>
  );
}

export function ProfilePage({
  settings,
  reports,
  completedUnits,
  onUpdateSettings,
  onNavigate,
}: ProfilePageProps) {
  const [contactsModalOpen, setContactsModalOpen] = useState(false);
  const [reportsModalOpen, setReportsModalOpen] = useState(false);
  const [newContactName, setNewContactName] = useState('');
  const [newContactRelation, setNewContactRelation] = useState('');

  const contactNames =
    settings.contacts.length > 0
      ? settings.contacts.map((c) => c.name).join('、')
      : '尚未設定';

  const totalReportsCount = 8 + reports.length;

  const handleToggle = (
    key: 'autoShareLocation' | 'hotspotAlert' | 'nearbyReportPush'
  ) => {
    onUpdateSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  const handleAddContact = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = newContactName.trim();
    if (!trimmedName) return;
    const contact: EmergencyContact = {
      id: `c-${Date.now()}`,
      name: trimmedName,
      relation: newContactRelation.trim() || '信任聯絡人',
    };
    onUpdateSettings({
      ...settings,
      contacts: [...settings.contacts, contact],
    });
    setNewContactName('');
    setNewContactRelation('');
  };

  const handleRemoveContact = (id: string) => {
    onUpdateSettings({
      ...settings,
      contacts: settings.contacts.filter((c) => c.id !== id),
    });
  };

  return (
    <main className="px-page-margin flex flex-col gap-gutter-lg pt-gutter-sm pb-28">
      {/* User Identity Card */}
      <section aria-label="個人資料">
        <article className="rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <div className="w-14 h-14 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-sm shrink-0">
                <span className="font-headline text-headline-md">安</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-sm">
                  <h1 className="font-headline text-headline-md text-on-surface">林小安</h1>
                  <span
                    role="status"
                    className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-primary-container text-on-primary-container"
                  >
                    <span className="font-label text-label-sm">守護夥伴</span>
                  </span>
                </div>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  已同行守護 128 天
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant/40">
            <div className="rounded-lg bg-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                匿名回報貢獻
              </span>
              <span className="font-title text-title-lg text-primary tabular-nums">
                {totalReportsCount} 次
              </span>
            </div>
            <div className="rounded-lg bg-lavender-soft p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                完成情境練習
              </span>
              <span className="font-title text-title-lg text-secondary tabular-nums">
                {completedUnits} 單元
              </span>
            </div>
          </div>
        </article>
      </section>

      {/* Emergency Contacts & Live Location */}
      <section aria-label="緊急聯絡人與即時分享" className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between px-gutter-xs">
          <h2 className="font-title text-title-md text-on-surface">緊急聯絡人</h2>
          <button
            type="button"
            onClick={() => setContactsModalOpen(true)}
            className="inline-flex items-center gap-gutter-xs text-primary font-label text-label-sm hover:underline cursor-pointer"
          >
            <span>管理聯絡人</span>
          </button>
        </div>

        <article className="rounded-xl bg-sunny-soft border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="w-10 h-10 rounded-full bg-surface-bright text-primary inline-flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-title-md icon-filled" aria-hidden="true">
                  share_location
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-tertiary-container">
                  夜間返家自動分享位置
                </span>
                <span className="font-label text-label-sm text-on-tertiary-container">
                  已設定 {settings.contacts.length} 位信任聯絡人：{contactNames}
                </span>
              </div>
            </div>
            <SwitchButton
              checked={settings.autoShareLocation}
              label="切換夜間返家自動分享位置"
              onToggle={() => handleToggle('autoShareLocation')}
            />
          </div>
        </article>
      </section>

      {/* My Saved Routes & Reports */}
      <section aria-label="我的安心紀錄" className="flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-md text-on-surface px-gutter-xs">
          我的安心紀錄
        </h2>

        <div className="rounded-xl bg-surface-bright border border-outline-variant/40 shadow-sm divide-y divide-outline-variant/40">
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="w-full text-left p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-mint-soft transition duration-state-change ease-state-change rounded-t-xl cursor-pointer"
          >
            <div className="flex items-center gap-gutter-md">
              <span className="w-10 h-10 rounded-full bg-mint-soft text-primary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  route
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">常用安心路線</span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  忠孝復興站 → 家 等 2 條路線
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">
              chevron_right
            </span>
          </button>

          <button
            type="button"
            onClick={() => setReportsModalOpen(true)}
            className="w-full text-left p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-mint-soft transition duration-state-change ease-state-change rounded-b-xl cursor-pointer"
          >
            <div className="flex items-center gap-gutter-md">
              <span className="w-10 h-10 rounded-full bg-lavender-soft text-secondary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  campaign
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">
                  我的匿名回報紀錄
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {reports.length > 0
                    ? `本次已儲存 ${reports.length} 則新回報・僅本人可見`
                    : '僅本人可見，已保護身分隱私'}
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </div>
      </section>

      {/* Notification & Safety Preferences */}
      <section aria-label="安全偏好設定" className="flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-md text-on-surface px-gutter-xs">
          偏好與通知設定
        </h2>

        <div className="rounded-xl bg-surface-bright border border-outline-variant/40 shadow-sm divide-y divide-outline-variant/40">
          <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-on-surface">熱點接近提醒</span>
              <span className="font-label text-label-sm text-on-surface-variant">
                步行經過照明不足路段時震動提示
              </span>
            </div>
            <SwitchButton
              checked={settings.hotspotAlert}
              label="切換熱點接近提醒"
              onToggle={() => handleToggle('hotspotAlert')}
            />
          </div>

          <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-md text-on-surface">附近新回報推播</span>
              <span className="font-label text-label-sm text-on-surface-variant">
                生活圈 1 公里內新增安全通報時通知
              </span>
            </div>
            <SwitchButton
              checked={settings.nearbyReportPush}
              label="切換附近新回報推播"
              onToggle={() => handleToggle('nearbyReportPush')}
            />
          </div>
        </div>
      </section>

      {/* Emergency Contacts Modal */}
      {contactsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="管理緊急聯絡人"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-inverse-surface/50 backdrop-blur-xs p-page-margin"
          onClick={() => setContactsModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-surface-bright border border-outline-variant/50 shadow-xl p-gutter-lg flex flex-col gap-gutter-md max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-on-surface">管理緊急聯絡人</h2>
              <button
                type="button"
                onClick={() => setContactsModalOpen(false)}
                aria-label="關閉"
                className="w-10 h-10 rounded-full bg-surface-container-low inline-flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="divide-y divide-outline-variant/40">
              {settings.contacts.length === 0 ? (
                <p className="py-gutter-md font-body text-body-md text-on-surface-variant text-center">
                  目前尚未設定緊急聯絡人。
                </p>
              ) : (
                settings.contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="py-gutter-sm flex items-center justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col">
                      <span className="font-title text-title-md text-on-surface">
                        {contact.name}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-variant">
                        {contact.relation}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveContact(contact.id)}
                      className="rounded-full bg-blush-soft text-error px-gutter-md py-gutter-xs font-label text-label-sm cursor-pointer"
                    >
                      移除
                    </button>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleAddContact}
              className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant/40"
            >
              <div className="grid grid-cols-2 gap-gutter-sm">
                <input
                  type="text"
                  value={newContactName}
                  onChange={(e) => setNewContactName(e.target.value)}
                  placeholder="聯絡人稱呼"
                  aria-label="聯絡人稱呼"
                  className="rounded-sm border border-outline-variant bg-surface-container-low px-gutter-sm py-gutter-xs font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="text"
                  value={newContactRelation}
                  onChange={(e) => setNewContactRelation(e.target.value)}
                  placeholder="關係（選填）"
                  aria-label="關係"
                  className="rounded-sm border border-outline-variant bg-surface-container-low px-gutter-sm py-gutter-xs font-body text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-primary text-on-primary py-gutter-sm font-label text-label-lg cursor-pointer hover:opacity-90 active:scale-95 transition duration-state-change"
              >
                新增信任聯絡人
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Saved Reports Modal */}
      {reportsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="我的匿名回報紀錄"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-inverse-surface/50 backdrop-blur-xs p-page-margin"
          onClick={() => setReportsModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-surface-bright border border-outline-variant/50 shadow-xl p-gutter-lg flex flex-col gap-gutter-md max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-on-surface">
                我的匿名回報紀錄
              </h2>
              <button
                type="button"
                onClick={() => setReportsModalOpen(false)}
                aria-label="關閉"
                className="w-10 h-10 rounded-full bg-surface-container-low inline-flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {reports.length === 0 ? (
              <div className="py-gutter-lg flex flex-col items-center gap-gutter-sm text-center">
                <span className="material-symbols-outlined text-display-lg-mobile text-outline" aria-hidden="true">
                  campaign
                </span>
                <p className="font-body text-body-md text-on-surface-variant">
                  目前還沒有新的匿名回報紀錄。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setReportsModalOpen(false);
                    onNavigate('report');
                  }}
                  className="mt-gutter-xs rounded-full bg-primary text-on-primary px-gutter-lg py-gutter-xs font-label text-label-sm cursor-pointer"
                >
                  前往匿名回報
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-sm">
                {reports.map((report) => (
                  <article
                    key={report.id}
                    className="rounded-lg bg-surface-container-low border border-outline-variant/40 p-gutter-md flex flex-col gap-gutter-xs"
                  >
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-primary-container text-on-primary-container">
                        {report.category}
                      </span>
                      <span className="font-mono text-mono-sm text-outline tabular-nums">
                        {report.createdAt}
                      </span>
                    </div>
                    <span className="font-title text-title-md text-on-surface">
                      {report.location}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      發生時段：{report.timeRange}
                      {report.hasPhoto ? ` · 已附照片` : ''}
                    </span>
                    {report.notes && (
                      <p className="font-body text-body-md text-on-surface-variant">
                        {report.notes}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
