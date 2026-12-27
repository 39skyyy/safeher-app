import { useState } from 'react';
import { SCENARIOS } from '../data/safeherData';
import type { PageId } from '../types';
import { SafeImage } from '../components/SafeImage';

interface ScenarioPageProps {
  completedScenarioIds: string[];
  onCompleteScenario: (scenarioId: string) => void;
  onNavigate: (page: PageId) => void;
}

export function ScenarioPage({
  completedScenarioIds,
  onCompleteScenario,
  onNavigate,
}: ScenarioPageProps) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string>(
    SCENARIOS[0].choices[0].id
  );

  const currentScenario = SCENARIOS[scenarioIndex];
  const selectedChoice =
    currentScenario.choices.find((c) => c.id === selectedChoiceId) ??
    currentScenario.choices[0];

  const handleSelectTopic = (index: number) => {
    setScenarioIndex(index);
    setSelectedChoiceId(SCENARIOS[index].choices[0].id);
  };

  const handleSelectChoice = (choiceId: string) => {
    setSelectedChoiceId(choiceId);
    if (!completedScenarioIds.includes(currentScenario.id)) {
      onCompleteScenario(currentScenario.id);
    }
  };

  const handleNextScenario = () => {
    onCompleteScenario(currentScenario.id);
    const nextIndex = (scenarioIndex + 1) % SCENARIOS.length;
    setScenarioIndex(nextIndex);
    setSelectedChoiceId(SCENARIOS[nextIndex].choices[0].id);
  };

  const counterText = `${String(scenarioIndex + 1).padStart(2, '0')} / ${String(
    SCENARIOS.length
  ).padStart(2, '0')}`;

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
          <h1 className="font-headline text-headline-md text-on-surface">情境模擬</h1>
        </div>

        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container tabular-nums"
        >
          <span className="font-mono text-mono-sm">{counterText}</span>
        </span>
      </header>

      {/* Main Content */}
      <main className="px-page-margin flex flex-col gap-gutter-lg">
        {/* Scenario Topic Chips */}
        <div
          className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar"
          role="tablist"
          aria-label="模擬主題"
        >
          {SCENARIOS.map((item, idx) => {
            const selected = idx === scenarioIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelectTopic(idx)}
                className={`shrink-0 rounded-full px-gutter-lg py-gutter-xs font-label text-label-sm transition duration-state-change ease-state-change active:scale-95 cursor-pointer ${
                  selected
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-bright border border-outline-variant/60 text-on-surface-variant hover:bg-mint-soft'
                }`}
              >
                <span>{item.topicLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Scenario Story Card */}
        <section aria-label="情境描述">
          <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 overflow-hidden shadow-sm flex flex-col">
            <SafeImage
              src={currentScenario.imageUrl}
              alt={currentScenario.imageAlt}
              className="w-full h-44 object-cover"
              fallbackIcon="psychology_alt"
            />
            <div className="p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-mint-soft text-primary">
                  {currentScenario.badgeText}
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  {currentScenario.timeLabel}
                </span>
              </div>
              <h2 className="font-title text-title-md text-on-surface text-balance">
                {currentScenario.question}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {currentScenario.description}
              </p>
            </div>
          </article>
        </section>

        {/* Interactive Choices */}
        <section aria-label="應變選擇" className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-on-surface px-gutter-xs">
            選擇你的應對方式
          </h2>

          <div
            className="flex flex-col gap-gutter-sm"
            role="radiogroup"
            aria-label="應對選項"
          >
            {currentScenario.choices.map((choice) => {
              const selected = choice.id === selectedChoice.id;
              return (
                <button
                  key={choice.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleSelectChoice(choice.id)}
                  className={`w-full text-left rounded-xl p-gutter-md flex items-center gap-gutter-md transition duration-state-change ease-state-change active:scale-95 cursor-pointer ${
                    selected
                      ? 'bg-primary-container border-2 border-primary'
                      : 'bg-surface-bright border border-outline-variant/50 hover:bg-mint-soft'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-surface-bright text-primary shadow-sm'
                        : `${choice.iconBgClass} ${choice.iconTextClass}`
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {choice.icon}
                    </span>
                  </span>
                  <span
                    className={`font-body text-body-md ${
                      selected ? 'text-on-primary-container' : 'text-on-surface'
                    }`}
                  >
                    {choice.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Professional Advice Feedback Card */}
        <section aria-label="專業建議">
          <article className="rounded-xl bg-sunny-soft border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-md text-on-tertiary-container"
                aria-hidden="true"
              >
                tips_and_updates
              </span>
              <span className="font-title text-title-md text-on-tertiary-container">
                {selectedChoice.adviceTitle}
              </span>
            </div>
            <p className="font-body text-body-md text-on-tertiary-container text-pretty">
              {selectedChoice.adviceBody}
            </p>
          </article>
        </section>

        {/* Primary CTA */}
        <footer>
          <button
            type="button"
            onClick={handleNextScenario}
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md shadow-md transition duration-state-change ease-state-change hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
          >
            <span className="font-label text-label-lg">下一個情境練習</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </footer>
      </main>
    </div>
  );
}
