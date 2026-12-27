import { useState } from 'react';
import type { AppNotification, PageId } from '../types';

interface AppHeaderProps {
  notifications: AppNotification[];
  onMarkAllRead: () => void;
  onNavigate: (page: PageId) => void;
}

export function AppHeader({ notifications, onMarkAllRead, onNavigate }: AppHeaderProps) {
  const [open, setOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="relative px-page-margin pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-md">
      <div className="flex items-center gap-gutter-sm">
        <div className="w-10 h-10 rounded-full bg-secondary-container text-secondary flex items-center justify-center shadow-sm">
          <span
            className="material-symbols-outlined text-headline-md icon-filled"
            aria-hidden="true"
          >
            shield_person
          </span>
        </div>
        <div className="flex flex-col">
          <span className="font-title text-title-md text-on-surface leading-tight">SafeHer</span>
          <span className="font-label text-label-sm text-primary">安心同行</span>
        </div>
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={`開啟通知（${unreadCount}則未讀）`}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-bright text-on-surface border border-outline-variant/50 shadow-sm transition duration-state-change ease-state-change hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            notifications
          </span>
        </button>
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-gutter-xs rounded-full bg-error text-on-error tabular-nums shadow-sm pointer-events-none"
          >
            <span className="font-label text-label-sm">{unreadCount}</span>
          </span>
        )}

        {open && (
          <div className="absolute right-0 top-13 z-40 w-72 rounded-xl bg-surface-bright border border-outline-variant/50 shadow-lg p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between px-gutter-xs">
              <span className="font-title text-title-md text-on-surface">通知提醒</span>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="font-label text-label-sm text-primary hover:underline cursor-pointer"
                >
                  全部已讀
                </button>
              )}
            </div>
            <div className="divide-y divide-outline-variant/40">
              {notifications.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onNavigate(item.targetPage);
                  }}
                  className="w-full text-left py-gutter-sm px-gutter-xs flex flex-col gap-gutter-xs hover:bg-mint-soft rounded-sm transition duration-state-change ease-state-change cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-label text-label-lg text-on-surface">{item.title}</span>
                    {!item.read && (
                      <span
                        className="w-2 h-2 rounded-full bg-error shrink-0"
                        aria-label="未讀"
                      />
                    )}
                  </div>
                  <span className="font-label text-label-sm text-on-surface-variant">
                    {item.detail}
                  </span>
                  <span className="font-mono text-mono-sm text-outline tabular-nums">
                    {item.time}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
