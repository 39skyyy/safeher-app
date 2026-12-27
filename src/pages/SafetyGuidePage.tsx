import { useState } from 'react';
import { GUIDE_PRINCIPLES, IMAGES } from '../data/safeherData';
import type { PageId } from '../types';
import { SafeImage } from '../components/SafeImage';

interface SafetyGuidePageProps {
  onNavigate: (page: PageId) => void;
}

export function SafetyGuidePage({ onNavigate }: SafetyGuidePageProps) {
  const [expandedId, setExpandedId] = useState<string>(GUIDE_PRINCIPLES[0].id);

  const selectedPrinciple =
    GUIDE_PRINCIPLES.find((item) => item.id === expandedId) ?? GUIDE_PRINCIPLES[0];

  const handleToggle = (id: string) => {
    setExpandedId(id);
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
          <h1 className="font-headline text-headline-md text-on-surface">安全指南</h1>
        </div>

        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container"
        >
          <span className="font-label text-label-sm">共同守護</span>
        </span>
      </header>

      {/* Main Content */}
      <main className="px-page-margin flex flex-col gap-gutter-lg">
        {/* Intro Banner */}
        <section aria-label="旁觀者指南介紹">
          <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 overflow-hidden shadow-sm flex flex-col">
            <SafeImage
              src={IMAGES.guideBystander}
              alt="兩位女性在街道上溫暖互動互相陪伴的插畫"
              className="w-full h-40 object-cover"
              fallbackIcon="diversity_3"
            />
            <div className="p-gutter-lg flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-md text-on-surface">旁觀者介入 4 原則</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                在確保自身安全的前提下，透過溫和且機警的行動，為需要幫助的夥伴創造脫身空間。
              </p>
            </div>
          </article>
        </section>

        {/* 4 Bystander Intervention Methods */}
        <section aria-label="安全介入方法" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">實用協助方式</h2>
            <span className="font-label text-label-sm text-on-surface-variant">
              點選展開說明與話術
            </span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {GUIDE_PRINCIPLES.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => handleToggle(item.id)}
                  className={`w-full text-left rounded-xl p-gutter-md flex flex-col gap-gutter-sm transition duration-state-change ease-state-change cursor-pointer ${
                    isExpanded
                      ? 'bg-primary-container border-2 border-primary'
                      : 'bg-surface-bright border border-outline-variant/50 hover:bg-mint-soft active:scale-95'
                  }`}
                >
                  <div className="flex items-start gap-gutter-md w-full">
                    <span
                      className={`w-10 h-10 rounded-md inline-flex items-center justify-center shrink-0 ${
                        isExpanded
                          ? 'bg-surface-bright text-primary shadow-sm'
                          : `${item.iconBgClass} ${item.iconTextClass}`
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-title-md icon-filled"
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                    </span>
                    <div className="flex-1 flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <h3
                          className={`font-title text-title-md ${
                            isExpanded ? 'text-on-primary-container' : 'text-on-surface'
                          }`}
                        >
                          {item.title}
                        </h3>
                        <span
                          className={`material-symbols-outlined text-title-md transition-transform duration-state-change ${
                            isExpanded
                              ? 'rotate-180 text-primary'
                              : 'text-on-surface-variant'
                          }`}
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </div>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="pl-13 pr-gutter-xs pt-gutter-xs border-t border-primary/15">
                      <p className="font-body text-body-md text-on-primary-container text-pretty">
                        {item.detail}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Phrase Highlight Card */}
        <section aria-label="示範話術">
          <article className="rounded-xl bg-sunny-soft border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-md text-on-tertiary-container"
                aria-hidden="true"
              >
                chat_bubble
              </span>
              <span className="font-title text-title-md text-on-tertiary-container">
                {selectedPrinciple.phraseTitle}
              </span>
            </div>
            <p className="font-body text-body-md text-on-tertiary-container text-pretty">
              {selectedPrinciple.phraseBody}
            </p>
          </article>
        </section>
      </main>
    </div>
  );
}
