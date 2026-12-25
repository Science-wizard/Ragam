/**
 * Ear Training (README §7–8).
 *  Level 1 — listen & repeat (sequence visible)
 *  Level 2 — listen without seeing (sequence hidden)
 *  Level 3 — recognise the phrase (choose the raga)
 * …plus the full Identify-the-Raga quiz below.
 * User playing is collected as a note-event sequence and compared
 * position-by-position against the target phrase.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2, Ear, Eye, EyeOff, Lightbulb, Play, RotateCcw, Square,
  Timer, Undo2, XCircle,
} from 'lucide-react';
import { RAGAS, getRagaById } from '../data/ragas';
import { generateEarExercise, getTodaysRaga, type EarExercise, type EarLevel } from '../data/exercises';
import { compareSequences, type ComparisonResult } from '../data/phrases';
import { playPhrase, stopPhrasePlayback } from '../engine/phrasePlayer';
import { swaraSymbol } from '../engine/swaraMapping';
import { useTonic } from '../hooks/useAudioEngine';
import { useRagamStore } from '../store/progressStore';
import Harmonium from '../components/Harmonium/Harmonium';
import SwarTiles from '../components/SwarTiles/SwarTiles';
import Quiz from '../components/Quiz/Quiz';
import type { SwaraToken } from '../types/raga';

const LEVEL_META: Record<EarLevel, { title: string; blurb: string }> = {
  1: {
    title: 'Level 1 · Listen & repeat',
    blurb: 'The phrase is played, its swaras stay visible, and you reproduce it on the harmonium. Familiarisation first.',
  },
  2: {
    title: 'Level 2 · Listen without seeing',
    blurb: 'The swaras are hidden. Hold the phrase in your ear and inner voice, then play it back. Auditory memory.',
  },
  3: {
    title: 'Level 3 · Recognise the phrase',
    blurb: 'An unlabelled phrase is played. Name the raga, then read why it is that raga. Recognition.',
  },
};

export default function EarTraining() {
  const today = getTodaysRaga();
  const [level, setLevel] = useState<EarLevel>(1);
  const [exercise, setExercise] = useState<EarExercise>(() =>
    generateEarExercise(1, Math.random, today.id),
  );
  const [playingPrompt, setPlayingPrompt] = useState(false);
  const [played, setPlayed] = useState<SwaraToken[]>([]);
  const [result, setResult] = useState<ComparisonResult | null>(null);
  const [guided, setGuided] = useState(false);
  const [recognised, setRecognised] = useState<string | null>(null);
  const [responseSecs, setResponseSecs] = useState<number | null>(null);
  const [sessionAttempts, setSessionAttempts] = useState(0);
  const promptStartedAt = useRef<number | null>(null);

  const { tonic } = useTonic();
  const octaveShift = useRagamStore((s) => s.octaveShift);
  const recordEarResult = useRagamStore((s) => s.recordEarResult);
  const recordQuizAnswer = useRagamStore((s) => s.recordQuizAnswer);
  const earStats = useRagamStore((s) => s.earStats);

  const [ragaChoice, setRagaChoice] = useState<string>(today.id);

  useEffect(() => () => stopPhrasePlayback(), []);

  const newExercise = useCallback(
    (lv: EarLevel, choice: string) => {
      stopPhrasePlayback();
      setPlayingPrompt(false);
      setPlayed([]);
      setResult(null);
      setRecognised(null);
      setResponseSecs(null);
      const preferred = choice === 'random' ? undefined : choice;
      setExercise(generateEarExercise(lv, Math.random, preferred));
    },
    [],
  );

  const switchLevel = (lv: EarLevel) => {
    setLevel(lv);
    newExercise(lv, ragaChoice);
  };

  const playPrompt = useCallback(() => {
    if (playingPrompt) {
      stopPhrasePlayback();
      setPlayingPrompt(false);
      return;
    }
    if (promptStartedAt.current === null) promptStartedAt.current = performance.now();
    setPlayingPrompt(true);
    playPhrase(exercise.phrase.swaras, {
      tonicHz: tonic.hz,
      octaveShift,
      tempo: 'normal',
      onDone: () => setPlayingPrompt(false),
    });
  }, [playingPrompt, exercise, tonic.hz, octaveShift]);

  // reset timer anchor when a fresh exercise loads
  useEffect(() => {
    promptStartedAt.current = null;
  }, [exercise]);

  const checkAttempt = () => {
    if (played.length === 0) return;
    const comparison = compareSequences(exercise.phrase.swaras, played);
    setResult(comparison);
    setSessionAttempts((n) => n + 1);
    if (promptStartedAt.current) {
      setResponseSecs(Math.round((performance.now() - promptStartedAt.current) / 1000));
    }
    recordEarResult(level, comparison.correct, comparison.total);
    if (comparison.passed) {
      const current = useRagamStore.getState().lessonSteps[exercise.raga.id] ?? [];
      if (!current.includes('by-ear')) {
        useRagamStore.getState().toggleLessonStep(exercise.raga.id, 'by-ear');
      }
    }
  };

  const chooseRecognition = (ragaId: string) => {
    if (recognised) return;
    setRecognised(ragaId);
    recordQuizAnswer(ragaId === exercise.raga.id);
  };

  const guidedToken: SwaraToken | null = useMemo(() => {
    if (!guided || level === 3) return null;
    const idx = Math.min(played.length, exercise.phrase.swaras.length - 1);
    return exercise.phrase.swaras[idx] ?? null;
  }, [guided, level, played.length, exercise.phrase.swaras]);

  const statLine = (lv: EarLevel) => {
    const s = earStats[lv];
    if (!s || s.totalNotes === 0) return 'No attempts yet';
    return `${s.attempts} attempts · ${Math.round((s.correctNotes / s.totalNotes) * 100)}% notes · ${s.passed} passed`;
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-saffron-deep">Ear Training</p>
      <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">Hear it. Hold it. Play it.</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        Raga is first an sound in the ear. These three levels move from eyes-assisted familiarisation
        to recognition — the order the tradition itself uses.
      </p>

      {/* level tabs */}
      <div className="mt-6 grid gap-2 sm:grid-cols-3" role="tablist" aria-label="Ear training levels">
        {([1, 2, 3] as EarLevel[]).map((lv) => (
          <button
            key={lv}
            type="button"
            role="tab"
            aria-selected={level === lv}
            onClick={() => switchLevel(lv)}
            className={`rounded-2xl border p-4 text-left transition-all ${
              level === lv
                ? 'border-saffron bg-[#fff6e8] shadow-sm ring-1 ring-saffron/50'
                : 'border-parchment bg-[#fffdf6] hover:border-gold'
            }`}
          >
            <span className="font-serif text-lg text-ink">{LEVEL_META[lv].title}</span>
            <span className="mt-1 block text-[13px] leading-snug text-ink-soft">{LEVEL_META[lv].blurb}</span>
            <span className="mt-2 block text-xs font-medium text-saffron-deep">{statLine(lv)}</span>
          </button>
        ))}
      </div>

      {/* exercise card */}
      <section aria-label={LEVEL_META[level].title} className="mt-5 rounded-3xl border border-parchment bg-[#fffdf6] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl text-ink">{LEVEL_META[level].title}</h2>
            <p className="mt-0.5 text-sm text-ink-soft">
              {level === 3
                ? 'Close your eyes if you like. Replay freely.'
                : <>Phrase from the raga of your choice — <strong className="text-ink">{exercise.raga.name}</strong> ({exercise.phrase.label}).</>}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-sm text-ink-soft">
              <span className="sr-only">Choose raga for the exercise</span>
              <select
                value={ragaChoice}
                onChange={(e) => {
                  setRagaChoice(e.target.value);
                  newExercise(level, e.target.value);
                }}
                className="rounded-full border border-parchment bg-ivory px-3 py-2 text-sm font-medium text-ink focus:border-gold focus:outline-none"
                aria-label="Raga for this exercise"
              >
                <option value="random">Random raga</option>
                {RAGAS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} — {r.thaat}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => newExercise(level, ragaChoice)}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold-soft bg-ivory px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-saffron hover:text-saffron-deep"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden /> New phrase
            </button>
          </div>
        </div>

        {/* prompt */}
        <div className="mt-5 flex flex-col items-center rounded-2xl bg-paper/60 px-4 py-6 text-center">
          <p className="flex items-center gap-1.5 text-sm text-ink-soft">
            <Ear className="h-4 w-4 text-saffron-deep" aria-hidden />
            {level === 2 ? 'Listen — the notation stays hidden.' : 'Listen to the phrase'}
          </p>
          <button
            type="button"
            onClick={playPrompt}
            aria-pressed={playingPrompt}
            className={`mt-3 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors ${playingPrompt ? 'bg-maroon' : 'bg-saffron hover:bg-saffron-deep'}`}
          >
            {playingPrompt ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {playingPrompt ? 'Stop phrase' : 'Play the phrase'}
          </button>
          {level === 3 ? (
            <p className="mt-3 max-w-md text-xs leading-relaxed text-ink-soft">
              {exercise.phrase.swaras.length} notes. Which raga's fingerprint is this?
            </p>
          ) : (
            <div className="mt-4 w-full max-w-2xl text-left">
              <SwarTiles
                swaras={exercise.phrase.swaras}
                hidden={level === 2 && !result}
                statuses={!result ? undefined : result.perIndex}
                ariaLabelPrefix={level === 2 ? 'Hidden target' : `${exercise.raga.name} target phrase`}
              />
              {level === 2 && result && (
                <p className="mt-2 text-xs text-ink-soft">
                  Revealed after checking — green right, amber right-note-wrong-octave, red wrong, faded missing.
                </p>
              )}
            </div>
          )}
        </div>

        {level === 3 ? (
          <div className="mt-5">
            <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label="Which raga is this?">
              {exercise.options.map((id) => {
                const r = getRagaById(id)!;
                const isCorrect = id === exercise.raga.id;
                const isChosen = recognised === id;
                let cls = 'border-parchment bg-ivory hover:border-saffron hover:bg-paper';
                if (recognised && isCorrect) cls = 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600';
                else if (recognised && isChosen && !isCorrect) cls = 'border-red-400 bg-red-50';
                else if (recognised) cls = 'border-parchment bg-ivory opacity-60';
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={Boolean(recognised)}
                    onClick={() => chooseRecognition(id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${cls}`}
                    aria-label={`This phrase is Raga ${r.name}`}
                  >
                    <span className="font-serif text-lg text-ink">{r.name}</span>
                    {recognised && isCorrect && <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden />}
                    {recognised && isChosen && !isCorrect && <XCircle className="h-5 w-5 text-red-500" aria-hidden />}
                  </button>
                );
              })}
            </div>
            {recognised && (
              <p className="animate-fade-up mt-4 rounded-xl border border-gold-soft/70 bg-paper/60 px-4 py-3 text-sm leading-relaxed text-ink" role="status">
                <strong>{recognised === exercise.raga.id ? 'Correct. ' : 'Not quite — '}</strong>
                It is <strong>{exercise.raga.name}</strong>. {exercise.raga.identifyingFeatures}
              </p>
            )}
          </div>
        ) : (
          <>
            {/* your playing */}
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-lg text-ink">Your turn — play it back</h3>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setGuided((g) => !g)}
                    aria-pressed={guided}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      guided ? 'border-saffron bg-saffron text-white' : 'border-gold-soft bg-ivory text-ink-soft hover:border-saffron hover:text-saffron-deep'
                    }`}
                  >
                    {guided ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    Guided next-note
                  </button>
                  <button
                    type="button"
                    onClick={() => { setPlayed((p) => p.slice(0, -1)); setResult(null); }}
                    disabled={played.length === 0}
                    className="inline-flex items-center gap-1.5 rounded-full border border-parchment bg-ivory px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-gold hover:text-ink disabled:opacity-40"
                  >
                    <Undo2 className="h-3.5 w-3.5" aria-hidden /> Undo note
                  </button>
                  <button
                    type="button"
                    onClick={() => { setPlayed([]); setResult(null); setResponseSecs(null); }}
                    disabled={played.length === 0}
                    className="rounded-full border border-parchment bg-ivory px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-gold hover:text-ink disabled:opacity-40"
                  >
                    Clear
                  </button>
                </div>
              </div>

              <div className="mt-3 min-h-[3rem] rounded-xl border border-dashed border-gold-soft bg-ivory px-3 py-2" aria-label="Your played sequence">
                {played.length === 0 ? (
                  <p className="text-sm text-ink-soft">Play the phrase on the harmonium below — each note you press appears here.</p>
                ) : (
                  <ol className="flex flex-wrap gap-1.5" aria-label={`You have played ${played.length} notes`}>
                    {played.map((t, i) => (
                      <li
                        key={i}
                        className={`rounded-md px-2 py-1 font-serif text-base ${
                          result
                            ? result.perIndex[i] === 'correct'
                              ? 'bg-emerald-100 text-emerald-900 ring-1 ring-emerald-600'
                              : result.perIndex[i] === 'octave'
                                ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-500'
                                : 'bg-red-100 text-red-900 ring-1 ring-red-400'
                            : 'bg-paper text-ink'
                        }`}
                      >
                        {swaraSymbol(t)}
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              <div className="mt-4">
                <Harmonium
                  compact
                  showKeyHints={false}
                  guidedToken={guidedToken}
                  onNote={(token) => {
                    setPlayed((p) => [...p, token]);
                    setResult(null);
                  }}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={checkAttempt}
                  disabled={played.length === 0}
                  className="inline-flex items-center gap-2 rounded-full bg-midnight px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-deep disabled:opacity-40"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden /> Check my playing
                </button>
                <p className="flex items-center gap-1.5 text-sm text-ink-soft" aria-live="polite">
                  <Timer className="h-4 w-4" aria-hidden />
                  {responseSecs !== null
                    ? `Answered in ${responseSecs}s · session attempts today: ${sessionAttempts}`
                    : 'Your response time is noted when you check.'}
                </p>
              </div>

              {result && (
                <div className={`animate-fade-up mt-4 rounded-xl border px-4 py-3.5 text-sm leading-relaxed ${result.passed ? 'border-emerald-300 bg-emerald-50 text-emerald-950' : 'border-amber-300 bg-amber-50 text-amber-950'}`} role="status">
                  <p className="flex items-start gap-2">
                    {result.passed ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden /> : <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden />}
                    <span>
                      <strong>
                        {result.passed
                          ? `Beautiful — ${result.correct}/${result.total} notes exactly right. `
                          : `${result.correct}/${result.total} notes exactly right. `}
                      </strong>
                      {result.passed
                        ? 'That phrase now lives in your fingers as well as your eyes. Try the hidden level, or a new phrase.'
                        : 'Listen again, then check each position: green is exact, amber is the right note in another octave (octave matters — try again), red is a different swara, faded never arrived.'}
                      {result.extraNotes > 0 && ` You played ${result.extraNotes} extra note${result.extraNotes === 1 ? '' : 's'} after the phrase — trim them with Undo or Clear.`}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => newExercise(level, ragaChoice)}
                    className="mt-3 ml-7 inline-flex items-center gap-1.5 rounded-full bg-midnight px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-deep"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden /> New phrase
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </section>

      {/* quiz */}
      <section aria-labelledby="quiz-heading" className="mt-10">
        <h2 id="quiz-heading" className="font-serif text-3xl text-ink">Identify the raga — quiz</h2>
        <p className="mt-1 text-sm text-ink-soft">Ten questions, honest ears, explanations after every answer.</p>
        <div className="mt-4">
          <Quiz />
        </div>
      </section>
    </main>
  );
}
