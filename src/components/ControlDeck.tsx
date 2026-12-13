import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  CloudRain,
  Compass,
  Droplets,
  HelpCircle,
  RotateCcw,
  Search,
  Sliders,
  Sun,
  XCircle,
} from 'lucide-react';
import {
  DAILY_CONSUMPTION_BENCHMARKS,
  FRESHWATER_BREAKDOWN,
  GLOBAL_WATER_SPLIT,
  GlossaryCategory,
  GlossaryTerm,
  QuizQuestion,
  RESIDENCE_TIMES,
  WaterCycleStage,
} from '../data/waterCycleData';
import { ClimateEvolutionChart } from './ClimateEvolutionChart';
import { SectorWaterChart } from './SectorWaterChart';

export type DeckTab = 'explorer' | 'simulateur' | 'stats' | 'glossaire' | 'defi';

interface ControlDeckProps {
  activeTab: DeckTab;
  onChangeTab: (tab: DeckTab) => void;
  stages: WaterCycleStage[];
  activeStage: WaterCycleStage | null;
  discoveredIds: string[];
  onSelectStage: (id: string) => void;
  temperature: number;
  humidity: number;
  onChangeTemperature: (val: number) => void;
  onChangeHumidity: (val: number) => void;
  onApplyPreset: (temp: number, hum: number) => void;
  quizQuestions: QuizQuestion[];
  quizIndex: number;
  quizScore: number;
  quizCompleted: boolean;
  quizFeedback: { selectedId: string; isCorrect: boolean } | null;
  glossaryTerms: GlossaryTerm[];
  onAnswerQuiz: (stageId: string) => void;
  onNextQuestion: () => void;
  onRestartQuiz: () => void;
}

export const ControlDeck: React.FC<ControlDeckProps> = ({
  activeTab,
  onChangeTab,
  stages,
  activeStage,
  discoveredIds,
  onSelectStage,
  temperature,
  humidity,
  onChangeTemperature,
  onChangeHumidity,
  onApplyPreset,
  quizQuestions,
  quizIndex,
  quizScore,
  quizCompleted,
  quizFeedback,
  glossaryTerms,
  onAnswerQuiz,
  onNextQuestion,
  onRestartQuiz,
}) => {
  const currentQuestion = quizQuestions[quizIndex];
  const [glossaryQuery, setGlossaryQuery] = useState<string>('');
  const [glossaryCategory, setGlossaryCategory] = useState<'all' | GlossaryCategory>('all');

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return glossaryTerms.filter((item) => {
      const matchesCat = glossaryCategory === 'all' || item.category === glossaryCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
      );
    });
  }, [glossaryTerms, glossaryQuery, glossaryCategory]);

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Segmented Mode Selector */}
      <div
        role="tablist"
        aria-label="Outils d’exploration"
        className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'explorer'}
          onClick={() => onChangeTab('explorer')}
          className={`flex flex-1 items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'explorer'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Étapes</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'simulateur'}
          onClick={() => onChangeTab('simulateur')}
          className={`flex flex-1 items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'simulateur'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Sliders className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Météo</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'stats'}
          onClick={() => onChangeTab('stats')}
          className={`flex flex-1 items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'stats'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BarChart3 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Stats</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'glossaire'}
          onClick={() => onChangeTab('glossaire')}
          className={`flex flex-1 items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'glossaire'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Glossaire</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'defi'}
          onClick={() => onChangeTab('defi')}
          className={`flex flex-1 items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'defi'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Défi</span>
        </button>
      </div>

      {/* TAB 1: EXPLORER (Stage Index & Active Details) */}
      {activeTab === 'explorer' && (
        <div className="mt-5 space-y-4">
          {activeStage ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="font-mono tabular-nums font-semibold text-sky-700">
                  Étape {String(activeStage.order).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeStage.zoneLabel}</span>
              </div>
              <h2 className="mt-1 text-lg font-bold text-slate-900">
                {activeStage.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {activeStage.summary}
              </p>
              <div className="mt-3 pt-3 border-t border-slate-200/80 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">À observer : </span>
                {activeStage.simulationHint}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-4">
              <h2 className="text-base font-bold text-slate-900">
                Choisis une étape du cycle
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Clique sur un repère de l’illustration ou sélectionne une étape ci-dessous pour ouvrir son info-bulle.
              </p>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between text-xs font-medium text-slate-500 mb-2">
              <span>Index des étapes</span>
              <span className="font-mono tabular-nums">
                {discoveredIds.length} / {stages.length} découvertes
              </span>
            </div>

            <div className="max-h-[340px] overflow-y-auto pr-1 divide-y divide-slate-100 border border-slate-200 rounded-xl">
              {stages.map((stage) => {
                const isSelected = activeStage?.id === stage.id;
                const isSeen = discoveredIds.includes(stage.id);
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => onSelectStage(stage.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-sky-50 text-sky-950 font-semibold'
                        : 'bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums w-5 shrink-0 ${
                          isSelected ? 'text-sky-700 font-semibold' : 'text-slate-400'
                        }`}
                      >
                        {String(stage.order).padStart(2, '0')}
                      </span>
                      <span className="truncate">{stage.title}</span>
                    </span>
                    <span className="text-[11px] text-slate-400 shrink-0">
                      {isSeen ? 'Vue' : 'À voir'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SIMULATEUR MÉTÉO */}
      {activeTab === 'simulateur' && (
        <div className="mt-5 space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Atelier météo en direct
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Modifie l’énergie du Soleil et l’humidité pour observer comment le cycle réagit sur l’illustration.
            </p>
          </div>

          {/* Temperature Slider */}
          <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/75 p-4">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="slider-temp"
                className="flex items-center gap-2 text-sm font-semibold text-slate-800"
              >
                <Sun className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
                <span>Chaleur solaire</span>
              </label>
              <span className="font-mono text-sm font-semibold tabular-nums text-slate-900">
                {temperature} °C
              </span>
            </div>
            <input
              id="slider-temp"
              type="range"
              min={5}
              max={40}
              step={1}
              value={temperature}
              onChange={(e) => onChangeTemperature(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-500">
              <span>5 °C (Frais)</span>
              <span>22 °C</span>
              <span>40 °C (Canicule)</span>
            </div>
          </div>

          {/* Humidity Slider */}
          <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/75 p-4">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="slider-humidity"
                className="flex items-center gap-2 text-sm font-semibold text-slate-800"
              >
                <CloudRain className="h-4 w-4 text-sky-600 shrink-0" aria-hidden="true" />
                <span>Humidité de l’air</span>
              </label>
              <span className="font-mono text-sm font-semibold tabular-nums text-slate-900">
                {humidity} %
              </span>
            </div>
            <input
              id="slider-humidity"
              type="range"
              min={15}
              max={100}
              step={1}
              value={humidity}
              onChange={(e) => onChangeHumidity(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-500">
              <span>15 % (Sec)</span>
              <span>55 % (Pluie)</span>
              <span>100 % (Orage)</span>
            </div>
          </div>

          {/* Quick Weather Presets */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">
              Scénarios rapides
            </p>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => onApplyPreset(36, 25)}
                className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span>Été très chaud et sec</span>
                <span className="font-mono tabular-nums text-slate-500">
                  36 °C · 25 %
                </span>
              </button>
              <button
                type="button"
                onClick={() => onApplyPreset(20, 60)}
                className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span>Printemps équilibré</span>
                <span className="font-mono tabular-nums text-slate-500">
                  20 °C · 60 %
                </span>
              </button>
              <button
                type="button"
                onClick={() => onApplyPreset(12, 92)}
                className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-left text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span>Orage de montagne</span>
                <span className="font-mono tabular-nums text-slate-500">
                  12 °C · 92 %
                </span>
              </button>
            </div>
          </div>

          {/* Real-time Effect Summary */}
          <div className="rounded-xl border border-sky-100 bg-sky-50/70 p-3.5 text-xs leading-relaxed text-slate-700">
            <div className="flex items-center gap-1.5 font-semibold text-sky-900">
              <Droplets className="h-3.5 w-3.5 text-sky-700 shrink-0" aria-hidden="true" />
              <span>Bilan en cours</span>
            </div>
            <p className="mt-1">
              {temperature >= 28
                ? 'Évaporation et fonte des neiges accélérées par la forte chaleur solaire.'
                : temperature <= 12
                ? 'Évaporation modérée ; les sommets conservent davantage de glace et de neige.'
                : 'Évaporation et transpiration végétale régulières.'}{' '}
              {humidity >= 78
                ? 'Nuages d’orage saturés avec pluies intenses et éclairs.'
                : humidity >= 55
                ? 'La condensation déclenche des précipitations sur les reliefs.'
                : 'Ciel dégagé : peu de précipitations en altitude.'}
            </p>
          </div>
        </div>
      )}

      {/* TAB 3: DÉFI LUDIQUE (QUIZ) */}
      {activeTab === 'defi' && (
        <div className="mt-5">
          {quizCompleted ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-5 text-center">
              <p className="text-xs font-medium text-slate-500">
                Défi terminé
              </p>
              <p className="mt-1 font-display text-3xl font-bold tabular-nums text-slate-900">
                {quizScore} / {quizQuestions.length}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {quizScore === quizQuestions.length
                  ? 'Sans faute ! Tu maîtrises toutes les étapes du voyage de l’eau.'
                  : quizScore >= 5
                  ? 'Très beau score ! Quelques info-bulles à relire pour atteindre la perfection.'
                  : 'Bon début ! Explore les info-bulles sur l’illustration puis retente le défi.'}
              </p>
              <button
                type="button"
                onClick={onRestartQuiz}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Rejouer le défi</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span className="font-mono tabular-nums">
                  Question {quizIndex + 1} / {quizQuestions.length}
                </span>
                <span className="font-mono tabular-nums text-sky-700 font-semibold">
                  Score : {quizScore}
                </span>
              </div>

              <h2 className="text-base font-bold leading-snug text-slate-900">
                {currentQuestion.prompt}
              </h2>

              <p className="text-xs text-slate-500">
                Choisis une réponse ci-dessous ou clique directement sur le bon repère dans l’illustration.
              </p>

              <div className="space-y-2">
                {currentQuestion.options.map((opt) => {
                  const isPicked = quizFeedback?.selectedId === opt.id;
                  const isCorrectOpt = opt.id === currentQuestion.targetStageId;
                  const hasAnswered = quizFeedback !== null;

                  let btnStyle =
                    'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
                  if (hasAnswered) {
                    if (isCorrectOpt) {
                      btnStyle =
                        'border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (isPicked && !quizFeedback.isCorrect) {
                      btnStyle =
                        'border-rose-300 bg-rose-50 text-rose-950';
                    } else {
                      btnStyle = 'border-slate-200 bg-white text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => onAnswerQuiz(opt.id)}
                      className={`w-full flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                    >
                      <span>{opt.label}</span>
                      {hasAnswered && isCorrectOpt && (
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      {hasAnswered && isPicked && !quizFeedback.isCorrect && (
                        <XCircle
                          className="h-4 w-4 text-rose-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {quizFeedback && (
                <div
                  className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                    quizFeedback.isCorrect
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                      : 'border-amber-200 bg-amber-50 text-amber-950'
                  }`}
                >
                  <p className="font-semibold">
                    {quizFeedback.isCorrect
                      ? 'Bravo, bonne réponse !'
                      : 'Pas tout à fait — voici l’explication :'}
                  </p>
                  <p className="mt-1">{currentQuestion.explanation}</p>
                  <button
                    type="button"
                    onClick={onNextQuestion}
                    className="mt-3 w-full rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    {quizIndex + 1 < quizQuestions.length
                      ? 'Question suivante'
                      : 'Voir mon résultat'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: GLOSSAIRE SCIENTIFIQUE */}
      {activeTab === 'glossaire' && (
        <div className="mt-5 space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Glossaire scientifique
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Retrouve les définitions clés du cycle de l’eau et affiche chaque notion sur le schéma.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder="Rechercher un terme (ex. nappe, sublimation)…"
              aria-label="Rechercher un terme du glossaire"
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filtrer par catégorie scientifique"
            className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1"
          >
            {(
              [
                { id: 'all', label: 'Tous' },
                { id: 'etat', label: 'États' },
                { id: 'flux', label: 'Flux' },
                { id: 'reservoir', label: 'Réservoirs' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setGlossaryCategory(cat.id)}
                className={`flex-1 rounded-md px-2 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  glossaryCategory === cat.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Glossary Terms List */}
          <div className="max-h-[410px] overflow-y-auto pr-1 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
            {filteredGlossary.length === 0 ? (
              <div className="p-5 text-center text-xs text-slate-500">
                Aucun terme ne correspond à « {glossaryQuery} ».
              </div>
            ) : (
              filteredGlossary.map((entry) => (
                <div key={entry.id} className="p-3.5 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-medium text-slate-500">
                        {entry.categoryLabel}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {entry.term}
                      </h3>
                    </div>

                    {entry.relatedStageId && (
                      <button
                        type="button"
                        onClick={() => onSelectStage(entry.relatedStageId!)}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold text-sky-700 hover:bg-sky-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Voir</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {entry.definition}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 5: STATISTIQUES MONDIALES */}
      {activeTab === 'stats' && (
        <div className="mt-5 space-y-5 max-h-[540px] overflow-y-auto pr-1">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              L’eau dans le monde en chiffres
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Répartition des réserves planétaires, usages de l’eau douce et consommation journalière (repères USGS / ONU-Eau).
            </p>
          </div>

          {/* 1. Eau salée vs Eau douce */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-3.5 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-900">
              <span>Répartition globale sur Terre</span>
              <span className="font-mono tabular-nums text-slate-500">100 %</span>
            </div>

            {/* Stacked Proportion Bar */}
            <div
              className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200"
              aria-label="97,5 % d'eau salée contre 2,5 % d'eau douce"
            >
              <div className="h-full bg-sky-700" style={{ width: '97.5%' }} />
              <div className="h-full bg-emerald-500" style={{ width: '2.5%' }} />
            </div>

            <div className="space-y-2">
              {GLOBAL_WATER_SPLIT.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-sm ${item.colorClass}`}
                      aria-hidden="true"
                    />
                    <span className="text-slate-700 truncate">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono font-semibold tabular-nums text-slate-900">
                      {item.detail}
                    </span>
                    {item.relatedStageId && (
                      <button
                        type="button"
                        onClick={() => onSelectStage(item.relatedStageId!)}
                        aria-label={`Voir ${item.label} sur l’illustration`}
                        className="text-sky-700 hover:text-sky-900 cursor-pointer"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Ventilation de l'eau douce (2,5 %) */}
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3">
            <div>
              <h3 className="text-xs font-semibold text-slate-900">
                Où se cachent les 2,5 % d’eau douce ?
              </h3>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Moins de 1 % de toute l’eau douce mondiale est directement accessible en surface.
              </p>
            </div>

            <div className="space-y-2.5">
              {FRESHWATER_BREAKDOWN.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-700">{item.label}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="font-mono font-semibold tabular-nums text-slate-900">
                        {item.detail}
                      </span>
                      {item.relatedStageId && (
                        <button
                          type="button"
                          onClick={() => onSelectStage(item.relatedStageId!)}
                          aria-label={`Voir ${item.label} sur l’illustration`}
                          className="text-sky-700 hover:text-sky-900 cursor-pointer"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.colorClass}`}
                      style={{ width: `${Math.max(3, item.percent)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Évolution Évaporation vs Précipitations (Recharts) */}
          <ClimateEvolutionChart
            temperature={temperature}
            humidity={humidity}
            onChangeTemperature={onChangeTemperature}
            onChangeHumidity={onChangeHumidity}
          />

          {/* 4. Graphique interactif par secteur (Recharts) */}
          <SectorWaterChart />

          {/* 4. Consommation journalière par personne */}
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5">
            <h3 className="text-xs font-semibold text-slate-900">
              Consommation journalière par personne
            </h3>
            {DAILY_CONSUMPTION_BENCHMARKS.map((bench) => (
              <div
                key={bench.id}
                className="rounded-lg bg-slate-50/90 border border-slate-100 p-2.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800">
                    {bench.label}
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-sky-700 shrink-0">
                    {bench.litersPerDay} L / jour
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600">
                  {bench.note}
                </p>
              </div>
            ))}
          </div>

          {/* 4. Temps de séjour moyen */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-3.5 space-y-2">
            <h3 className="text-xs font-semibold text-slate-900">
              Combien de temps reste une goutte d’eau ?
            </h3>
            <div className="divide-y divide-slate-200/80">
              {RESIDENCE_TIMES.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 py-2 first:pt-1 last:pb-0 text-xs"
                >
                  <span className="text-slate-700">{item.reservoir}</span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-mono font-semibold tabular-nums text-slate-900">
                      {item.duration}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectStage(item.relatedStageId)}
                      aria-label={`Localiser ${item.reservoir}`}
                      className="text-sky-700 hover:text-sky-900 cursor-pointer"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
