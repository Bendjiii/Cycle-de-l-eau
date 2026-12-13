import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CloudRain,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Sun,
} from 'lucide-react';
import { ControlDeck, DeckTab } from './components/ControlDeck';
import { WaterCycleDiorama } from './components/WaterCycleDiorama';
import {
  CycleZone,
  GLOSSARY_TERMS,
  QUIZ_QUESTIONS,
  WATER_CYCLE_STAGES,
  ZONE_FILTERS,
} from './data/waterCycleData';

const STORAGE_KEY = 'water_cycle_discovered_v1';

export default function App() {
  const [activeStageId, setActiveStageId] = useState<string | null>('oceans');
  const [hoveredStageId, setHoveredStageId] = useState<string | null>(null);
  const [zoneFilter, setZoneFilter] = useState<'all' | CycleZone>('all');
  const [deckTab, setDeckTab] = useState<DeckTab>('explorer');

  // Weather simulation parameters
  const [temperature, setTemperature] = useState<number>(22);
  const [humidity, setHumidity] = useState<number>(60);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const fullscreenShellRef = useRef<HTMLDivElement | null>(null);

  // Discovery progress persisted locally
  const [discoveredIds, setDiscoveredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return ['oceans'];
  });

  // Quiz state
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);
  const [quizFeedback, setQuizFeedback] = useState<{
    selectedId: string;
    isCorrect: boolean;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(discoveredIds));
    } catch {
      // Ignore storage write errors
    }
  }, [discoveredIds]);

  const markDiscovered = useCallback((id: string) => {
    setDiscoveredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const filteredStages = useMemo(() => {
    if (zoneFilter === 'all') return WATER_CYCLE_STAGES;
    return WATER_CYCLE_STAGES.filter((s) => s.zone === zoneFilter);
  }, [zoneFilter]);

  const activeStage = useMemo(
    () => WATER_CYCLE_STAGES.find((s) => s.id === activeStageId) ?? null,
    [activeStageId]
  );

  const handleSelectStage = useCallback(
    (id: string) => {
      if (deckTab === 'defi' && !quizCompleted) {
        if (quizFeedback !== null) return;
        const currentQ = QUIZ_QUESTIONS[quizIndex];
        const isCorrect = id === currentQ.targetStageId;
        setQuizFeedback({ selectedId: id, isCorrect });
        if (isCorrect) {
          setQuizScore((prev) => prev + 1);
          markDiscovered(id);
        }
        return;
      }

      setActiveStageId(id);
      markDiscovered(id);
    },
    [deckTab, quizCompleted, quizFeedback, quizIndex, markDiscovered]
  );

  const handleStepStage = useCallback(
    (direction: 'prev' | 'next') => {
      const pool = filteredStages.length > 0 ? filteredStages : WATER_CYCLE_STAGES;
      if (!activeStageId) {
        const first = pool[0];
        setActiveStageId(first.id);
        markDiscovered(first.id);
        return;
      }
      const currentIdx = pool.findIndex((s) => s.id === activeStageId);
      const safeIdx = currentIdx === -1 ? 0 : currentIdx;
      const nextIdx =
        direction === 'next'
          ? (safeIdx + 1) % pool.length
          : (safeIdx - 1 + pool.length) % pool.length;
      const target = pool[nextIdx];
      setActiveStageId(target.id);
      markDiscovered(target.id);
    },
    [activeStageId, filteredStages, markDiscovered]
  );

  const handleToggleFullscreen = useCallback(() => {
    setIsFullscreen((prev) => {
      const next = !prev;
      if (next) {
        try {
          const target = document.documentElement;
          if (target.requestFullscreen && document.fullscreenEnabled) {
            target.requestFullscreen().catch(() => {
              // Fallback CSS fullscreen overlay stays active automatically
            });
          }
        } catch {
          // Ignore native fullscreen restriction in embedded iframes
        }
      } else {
        try {
          if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
          }
        } catch {
          // Ignore native exit errors
        }
      }
      return next;
    });
  }, []);

  // Sync browser fullscreen exit (e.g., native Esc)
  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, [isFullscreen]);

  // Keyboard shortcuts (Escape closes info-bulle or exits fullscreen, Arrows step stages)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeStageId) {
          setActiveStageId(null);
        } else if (isFullscreen) {
          handleToggleFullscreen();
        }
      } else if (e.key === 'ArrowRight' && deckTab !== 'defi') {
        handleStepStage('next');
      } else if (e.key === 'ArrowLeft' && deckTab !== 'defi') {
        handleStepStage('prev');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeStageId, deckTab, handleStepStage, handleToggleFullscreen, isFullscreen]);

  const handleStartGuidedTour = () => {
    setZoneFilter('all');
    setDeckTab('explorer');
    setIsPlaying(true);
    setActiveStageId('oceans');
    markDiscovered('oceans');
    document.getElementById('illustration-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleAnswerQuiz = (stageId: string) => {
    if (quizFeedback !== null || quizCompleted) return;
    const currentQ = QUIZ_QUESTIONS[quizIndex];
    const isCorrect = stageId === currentQ.targetStageId;
    setQuizFeedback({ selectedId: stageId, isCorrect });
    if (isCorrect) {
      setQuizScore((prev) => prev + 1);
    }
    markDiscovered(currentQ.targetStageId);
  };

  const handleNextQuestion = () => {
    if (quizIndex + 1 < QUIZ_QUESTIONS.length) {
      setQuizIndex((prev) => prev + 1);
      setQuizFeedback(null);
    } else {
      setQuizCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIndex(0);
    setQuizScore(0);
    setQuizCompleted(false);
    setQuizFeedback(null);
  };

  const handleResetProgress = () => {
    setDiscoveredIds(['oceans']);
    setActiveStageId('oceans');
    setZoneFilter('all');
    setTemperature(22);
    setHumidity(60);
    setIsPlaying(true);
  };

  const handleNavClick = (tab: DeckTab) => {
    setDeckTab(tab);
    if (tab === 'defi') {
      setActiveStageId(null);
    }
    document.getElementById('illustration-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-8 px-6 py-4">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Cycle de l’Eau
          </a>

          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#illustration-section"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Illustration
            </a>
            <button
              type="button"
              onClick={() => handleNavClick('explorer')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Étapes
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('simulateur')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Simulateur
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('glossaire')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Glossaire
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('defi')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Défi ludique
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleStartGuidedTour}
              className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Parcours guidé
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1380px] px-4 sm:px-6 py-6 sm:py-8">
        {/* Concise Editorial Intro */}
        <section className="max-w-3xl">
          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            Comprendre le cycle de l’eau étape par étape
          </h1>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
            Survole ou clique sur chaque point numéroté de l’illustration pour ouvrir son info-bulle explicative, ajuste les conditions météo et teste tes connaissances avec le défi.
          </p>
        </section>

        {/* Filter & Progress Strip */}
        <section
          id="illustration-section"
          className="mt-6 flex flex-wrap items-center justify-between gap-4"
        >
          <div
            role="group"
            aria-label="Filtrer par milieu"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/75 p-1"
          >
            {ZONE_FILTERS.map((filter) => {
              const isSelected = zoneFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setZoneFilter(filter.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
            <span className="font-mono tabular-nums">
              {discoveredIds.length} / {WATER_CYCLE_STAGES.length} étapes explorées
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <button
              type="button"
              onClick={handleResetProgress}
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Réinitialiser</span>
            </button>
          </div>
        </section>

        {/* Two-Zone Sandbox Layout: Interactive Stage (Left) + Control Deck (Right) */}
        <section className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Dominant Interactive Stage (expands to Fullscreen overlay when active) */}
          <div
            ref={fullscreenShellRef}
            className={
              isFullscreen
                ? 'fixed inset-0 z-50 flex flex-col justify-between gap-3 bg-slate-950/95 p-3 sm:p-5 overflow-y-auto'
                : 'lg:col-span-8 space-y-3'
            }
          >
            {isFullscreen && (
              <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 text-white">
                <div className="flex items-center gap-3">
                  <span className="font-display text-base sm:text-lg font-bold tracking-tight">
                    Cycle de l’Eau
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-300">
                    {discoveredIds.length} / {WATER_CYCLE_STAGES.length} étapes explorées
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="group"
                    aria-label="Filtrer par milieu"
                    className="hidden md:flex items-center gap-1 rounded-xl bg-slate-800/90 p-1"
                  >
                    {ZONE_FILTERS.map((filter) => {
                      const isSelected = zoneFilter === filter.id;
                      return (
                        <button
                          key={filter.id}
                          type="button"
                          onClick={() => setZoneFilter(filter.id)}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isSelected
                              ? 'bg-white text-slate-900 shadow-sm'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {filter.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleFullscreen}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-900 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Minimize2 className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                    <span>Quitter le plein écran</span>
                  </button>
                </div>
              </div>
            )}

            <div
              className={
                isFullscreen
                  ? 'mx-auto flex w-full flex-1 items-center justify-center'
                  : 'w-full'
              }
            >
              <div
                className={
                  isFullscreen
                    ? 'w-full max-w-[min(1440px,calc((100vh-150px)*1000/620))]'
                    : 'w-full'
                }
              >
                <WaterCycleDiorama
                  stages={WATER_CYCLE_STAGES}
                  activeStageId={deckTab === 'defi' && !isFullscreen ? null : activeStageId}
                  hoveredStageId={hoveredStageId}
                  discoveredIds={discoveredIds}
                  zoneFilter={zoneFilter}
                  temperature={temperature}
                  humidity={humidity}
                  isPlaying={isPlaying}
                  isFullscreen={isFullscreen}
                  quizMode={deckTab === 'defi' && !quizCompleted && !isFullscreen}
                  quizFeedback={quizFeedback}
                  onSelectStage={handleSelectStage}
                  onHoverStage={setHoveredStageId}
                  onCloseTooltip={() => setActiveStageId(null)}
                  onStepStage={handleStepStage}
                  onToggleFullscreen={handleToggleFullscreen}
                />
              </div>
            </div>

            {/* Compact Playback & Climate Strip below Diagram */}
            <div
              className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 ${
                isFullscreen ? 'mx-auto w-full max-w-[1440px]' : ''
              }`}
            >
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Animer</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!isFullscreen) setDeckTab('explorer');
                    handleStepStage('prev');
                  }}
                  aria-label="Étape précédente"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Préc.</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!isFullscreen) setDeckTab('explorer');
                    handleStepStage('next');
                  }}
                  aria-label="Étape suivante"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Suiv.</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleToggleFullscreen}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isFullscreen ? (
                    <>
                      <Minimize2 className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                      <span>Réduire</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                      <span>Plein écran</span>
                    </>
                  )}
                </button>
              </div>

              {isFullscreen ? (
                <div className="flex flex-wrap items-center gap-5 text-xs text-slate-700">
                  <label className="flex items-center gap-2 font-medium">
                    <Sun className="h-3.5 w-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">Soleil</span>
                    <input
                      type="range"
                      min={5}
                      max={40}
                      value={temperature}
                      onChange={(e) => setTemperature(Number(e.target.value))}
                      className="w-24 accent-amber-500 cursor-pointer"
                    />
                    <span className="font-mono tabular-nums w-10 text-right font-semibold">
                      {temperature} °C
                    </span>
                  </label>

                  <label className="flex items-center gap-2 font-medium">
                    <CloudRain className="h-3.5 w-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">Humidité</span>
                    <input
                      type="range"
                      min={15}
                      max={100}
                      value={humidity}
                      onChange={(e) => setHumidity(Number(e.target.value))}
                      className="w-24 accent-sky-600 cursor-pointer"
                    />
                    <span className="font-mono tabular-nums w-10 text-right font-semibold">
                      {humidity} %
                    </span>
                  </label>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                    <Sun className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                    {temperature} °C
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                    <CloudRain className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                    {humidity} % humidité
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="font-medium text-slate-700">
                    {humidity >= 78
                      ? 'Averse orageuse active'
                      : humidity >= 55
                      ? 'Précipitations actives'
                      : 'Temps sec en altitude'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Control & Concept Deck */}
          <div className="lg:col-span-4">
            <ControlDeck
              activeTab={deckTab}
              onChangeTab={(tab) => {
                setDeckTab(tab);
                if (tab === 'defi') {
                  setActiveStageId(null);
                }
              }}
              stages={filteredStages}
              activeStage={activeStage}
              discoveredIds={discoveredIds}
              onSelectStage={(id) => {
                if (deckTab === 'defi') {
                  setDeckTab('explorer');
                }
                handleSelectStage(id);
              }}
              temperature={temperature}
              humidity={humidity}
              onChangeTemperature={setTemperature}
              onChangeHumidity={setHumidity}
              onApplyPreset={(t, h) => {
                setTemperature(t);
                setHumidity(h);
              }}
              quizQuestions={QUIZ_QUESTIONS}
              quizIndex={quizIndex}
              quizScore={quizScore}
              quizCompleted={quizCompleted}
              quizFeedback={quizFeedback}
              glossaryTerms={GLOSSARY_TERMS}
              onAnswerQuiz={handleAnswerQuiz}
              onNextQuestion={handleNextQuestion}
              onRestartQuiz={handleRestartQuiz}
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-10">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-5 text-center text-xs leading-relaxed text-slate-500">
          Application réalisée à des fins éducatives avec Google AI Studio (modèle Gemini). Conception et développement : Benjamin Marchetti.
        </div>
      </footer>
    </div>
  );
}
