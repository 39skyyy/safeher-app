import type { PageId } from '../types';

interface BottomNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export function BottomNav({ currentPage, onNavigate }: BottomNavProps) {
  const navItems: { id: PageId; label: string; icon: string }[] = [
    { id: 'home', label: '首頁', icon: 'home' },
    { id: 'map', label: '地圖', icon: 'map' },
  ];

  const rightNavItems: { id: PageId; label: string; icon: string }[] = [
    { id: 'learn', label: '學習', icon: 'menu_book' },
    { id: 'profile', label: '我的', icon: 'person' },
  ];

  return (
    <nav
      aria-label="主要導覽"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 z-30 w-full max-w-md px-page-margin pb-gutter-md pt-gutter-sm pointer-events-none"
    >
      <div className="pointer-events-auto rounded-full bg-surface-bright/95 backdrop-blur-md border border-outline-variant/50 shadow-lg px-gutter-md py-gutter-sm flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-md transition duration-state-change ease-state-change cursor-pointer ${
                isActive
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span
                className={`material-symbols-outlined text-headline-md ${
                  isActive ? 'icon-filled' : ''
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-label text-label-sm">{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          aria-label="快速匿名回報"
          onClick={() => onNavigate('report')}
          className="w-12 h-12 rounded-full bg-primary text-on-primary shadow-md flex items-center justify-center transition duration-state-change ease-state-change hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
        >
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            add
          </span>
        </button>

        {rightNavItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-md transition duration-state-change ease-state-change cursor-pointer ${
                isActive
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span
                className={`material-symbols-outlined text-headline-md ${
                  isActive ? 'icon-filled' : ''
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-label text-label-sm">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
