import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Check, CheckCircle2, Clock, Ear, Heart, Info,
  MoonStar, Play, Sparkles, Square,
} from 'lucide-react';
import { getRagaById, RAGAS } from '../data/ragas';
import { LESSON_STEPS } from '../data/exercises';
import { playPhrase, stopPhrasePlayback } from '../engine/phrasePlayer';
import { swaraFullLabel, swaraSymbol } from '../engine/swaraMapping';
import { useTonic } from '../hooks/useAudioEngine';
import { useRagamStore } from '../store/progressStore';
import RagaPlayer from '../components/RagaPlayer/RagaPlayer';
import PakadPlayer from '../components/PakadPlayer/PakadPlayer';
import { DIFFICULTY_LABEL, type SwaraToken } from '../types/raga';

const EMPTY_STEPS: string[] = [];

export default function RagaDetail({ ragaId }: { ragaId: string }) {
  const raga = getRagaById(ragaId);
  const navigate = useRagamStore((s) => s.navigate);
  const markExplored = useRagamStore((s) => s.markExplored);
  const toggleLessonStep = useRagamStore((s) => s.toggleLessonStep);
  const completeLesson = useRagamStore((s) => s.completeLesson);
  const stepsDone = useRagamStore((s) => s.lessonSteps[ragaId] ?? EMPTY_STEPS);
  const completedOn = useRagamStore((s) => s.completedLessons[ragaId]);
  const { tonic } = useTonic();
  const octaveShift = useRagamStore((s) => s.octaveShift);
  const [exercisePlaying, setExercisePlaying] = useState<string | null>(null);
  const autoStepped = useRef<Set<string>>(new Set());

  const autoStep = useCallback(
    (stepId: string) => {
      if (autoStepped.current.has(stepId)) return;
      autoStepped.current.add(stepId);
      const current = useRagamStore.getState().lessonSteps[ragaId] ?? [];
      if (!current.includes(stepId)) toggleLessonStep(ragaId, stepId);
    },
    [ragaId, toggleLessonStep],
  );

  useEffect(() => {
    if (!raga) return;
    markExplored(raga.id);
    autoStep('discover');
    autoStep('mood');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raga?.id]);

  useEffect(() => () => stopPhrasePlayback(), []);

  const prev = useMemo(() => RAGAS.find((r) => r.order === (raga?.order ?? 0) - 1), [raga?.order]);
  const nextRaga = useMemo(() => RAGAS.find((r) => r.order === (raga?.order ?? 0) + 1), [raga?.order]);

  const playExercise = (id: string, swaras: SwaraToken[]) => {
    if (exercisePlaying === id) {
      stopPhrasePlayback();
      setExercisePlaying(null);
      return;
    }
    stopPhrasePlayback();
    setExercisePlaying(id);
    autoStep('by-ear');
    playPhrase(swaras, {
      tonicHz: tonic.hz,
      octaveShift,
      tempo: 'slow',
      onDone: () => setExercisePlaying(null),
    });
  };

  if (!raga) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-serif text-3xl text-ink">That raga could not be found</h1>
        <p className="mt-2 text-ink-soft">It may have wandered off between the notes.</p>
        <button
          type="button"
          onClick={() => navigate({ name: 'library' })}
          className="mt-5 rounded-full bg-midnight px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-deep"
        >
          Back to the library
        </button>
      </main>
    );
  }

  const doneCount = completedOn ? LESSON_STEPS.length : stepsDone.length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <button
        type="button"
        onClick={() => navigate({ name: 'library' })}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-saffron-deep"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> All 24 ragas
      </button>

      {/* ── Hero card ── */}
      <section
        aria-labelledby="raga-title"
        className="relative mt-4 overflow-hidden rounded-3xl bg-midnight p-7 text-white shadow-xl sm:p-10"
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-2xl"
          style={{ background: raga.hue }}
          aria-hidden
        />
        <p className="relative text-xs font-semibold uppercase tracking-[0.24em] text-gold-soft">
          Raga {raga.order} of 24 · {raga.thaat} thaat · {raga.jati}
        </p>
        <h1 id="raga-title" className="relative mt-3 font-serif text-5xl font-light sm:text-6xl">
          {raga.name}
        </h1>
        <p className="relative mt-1 font-hindi text-2xl text-gold-soft">{raga.hindiName}</p>
        <p className="relative mt-4 max-w-2xl text-[15px] leading-relaxed text-white/85">
          {raga.introduction}
        </p>
        <div className="relative mt-5 flex flex-wrap gap-2 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
            <Heart className="h-3.5 w-3.5 text-gold-soft" aria-hidden /> {raga.mood}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
            <Clock className="h-3.5 w-3.5 text-gold-soft" aria-hidden /> {raga.time}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-gold-soft" aria-hidden /> {DIFFICULTY_LABEL[raga.difficulty]}
          </span>
          {completedOn && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/25 px-3 py-1.5 text-emerald-100">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Completed {completedOn}
            </span>
          )}
        </div>
      </section>

      {/* ── Meta grid ── */}
      <section aria-label="Raga facts" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          ['Thaat', raga.thaat],
          ['Jati', raga.jati],
          ['Vadi (king note)', `${swaraSymbol(raga.vadi)} — ${swaraFullLabel(raga.vadi)}`],
          ['Samvadi', `${swaraSymbol(raga.samvadi)} — ${swaraFullLabel(raga.samvadi)}`],
          ['Time of performance', raga.timeOfDay],
          ['Level', DIFFICULTY_LABEL[raga.difficulty]],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-parchment bg-[#fffdf6] px-4 py-3.5 shadow-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-saffron-deep">{label}</p>
            <p className="mt-1 text-sm font-medium leading-snug text-ink">{value}</p>
          </div>
        ))}
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-10">
          {/* ── B Āroha Avaroha ── */}
          <section aria-labelledby="scales-heading" className="rounded-3xl border border-parchment bg-[#fffdf6] p-6 shadow-sm sm:p-7">
            <h2 id="scales-heading" className="font-serif text-2xl text-ink">Āroha &amp; avaroha</h2>
            <p className="mt-1 text-sm text-ink-soft">
              The skeleton of the raga. Listen first — the pakad below is where it learns to breathe.
            </p>
            <div className="mt-5">
              <RagaPlayer raga={raga} onFirstPlay={() => autoStep('aroha')} />
            </div>
            {raga.conventionNote && (
              <p className="mt-5 flex items-start gap-2 rounded-xl bg-paper/70 px-4 py-3 text-[13px] leading-relaxed text-ink-soft">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-saffron-deep" aria-hidden />
                <span><strong className="text-ink">Teaching convention:</strong> {raga.conventionNote}</span>
              </p>
            )}
          </section>

          {/* ── C Pakad ── */}
          <section aria-labelledby="pakad-heading" className="rounded-3xl border border-parchment bg-[#fffdf6] p-6 shadow-sm sm:p-7">
            <h2 id="pakad-heading" className="font-serif text-2xl text-ink">Pakad &amp; characteristic phrases</h2>
            <p className="mt-1 text-sm text-ink-soft">
              {raga.identifyingFeatures}
            </p>
            <div className="mt-5">
              <PakadPlayer
                raga={raga}
                onFirstPlay={() => autoStep('pakad')}
                onHarmoniumPlayed={() => autoStep('harmonium')}
              />
            </div>
          </section>

          {/* ── D Mood & time ── */}
          <section aria-labelledby="mood-heading" className="rounded-3xl border border-parchment bg-gradient-to-br from-[#fffdf6] to-paper p-6 shadow-sm sm:p-7">
            <h2 id="mood-heading" className="flex items-center gap-2 font-serif text-2xl text-ink">
              <MoonStar className="h-5 w-5 text-saffron-deep" aria-hidden /> Mood &amp; time
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-saffron-deep">Traditional time</p>
                <p className="mt-1 font-serif text-xl text-ink">{raga.time}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-saffron-deep">Emotional character</p>
                <p className="mt-1 font-serif text-xl text-ink">{raga.mood}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {raga.moodTags.map((t) => (
                    <span key={t} className="rounded-full bg-midnight px-2.5 py-1 text-[11px] font-medium text-white">{t}</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-ink-soft">
              These are traditional associations handed down with the music — evocative starting points for
              listening, not scientific claims about effects. Let your own experience confirm or question them.
            </p>
          </section>

          {/* ── Listening ── */}
          <section aria-labelledby="listening-heading" className="rounded-3xl border border-parchment bg-[#fffdf6] p-6 shadow-sm sm:p-7">
            <h2 id="listening-heading" className="font-serif text-2xl text-ink">Listening examples</h2>
            <p className="mt-1 text-sm text-ink-soft">
              Seek these out in recordings and concerts — Ragam teaches the skeleton; real voices teach the rest.
              (No audio is embedded here; nothing on this page pretends to be a recording.)
            </p>
            <ul className="mt-4 space-y-3">
              {raga.listeningExamples.map((ex) => (
                <li key={ex.title} className="rounded-xl bg-paper/60 px-4 py-3">
                  <p className="flex items-center gap-2 font-medium text-ink">
                    <Ear className="h-4 w-4 shrink-0 text-saffron-deep" aria-hidden /> {ex.title}
                  </p>
                  <p className="mt-0.5 pl-6 text-sm leading-relaxed text-ink-soft">{ex.detail}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* ── Practice ── */}
          <section aria-labelledby="practice-heading" className="rounded-3xl border border-parchment bg-[#fffdf6] p-6 shadow-sm sm:p-7">
            <h2 id="practice-heading" className="font-serif text-2xl text-ink">Practice with this raga</h2>
            <div className="mt-4 space-y-4">
              {raga.practiceExercises.map((ex) => (
                <div key={ex.id} className="rounded-xl border border-parchment bg-ivory px-4 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-serif text-lg text-ink">{ex.title}</h3>
                    <button
                      type="button"
                      onClick={() => playExercise(ex.id, ex.phraseSwaras)}
                      aria-pressed={exercisePlaying === ex.id}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white transition-colors ${exercisePlaying === ex.id ? 'bg-maroon' : 'bg-saffron hover:bg-saffron-deep'}`}
                    >
                      {exercisePlaying === ex.id ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                      {exercisePlaying === ex.id ? 'Stop' : 'Hear the phrase'}
                    </button>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{ex.instruction}</p>
                  <p className="mt-2 font-serif text-sm text-ink-soft" aria-hidden>
                    {ex.phraseSwaras.map((s) => swaraSymbol(s)).join(' · ')}
                  </p>
                </div>
              ))}
              <button
                type="button"
                onClick={() => navigate({ name: 'ear-training' })}
                className="inline-flex items-center gap-2 rounded-full border border-midnight bg-midnight px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-deep"
              >
                <Ear className="h-4 w-4" aria-hidden /> Practise this by ear in Ear Training
              </button>
            </div>
          </section>
        </div>

        {/* ── Lesson checklist sidebar ── */}
        <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start" aria-label="Lesson progress">
          <div className="rounded-3xl border border-parchment bg-[#fffdf6] p-6 shadow-sm">
            <h2 className="font-serif text-xl text-ink">This lesson</h2>
            <p className="mt-1 text-xs text-ink-soft">
              {completedOn
                ? `Completed on ${completedOn}. Revisit any step anytime.`
                : `${doneCount} of ${LESSON_STEPS.length} steps done — listening and playing tick steps for you.`}
            </p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-parchment" aria-hidden>
              <div
                className="h-full bg-saffron transition-all duration-300"
                style={{ width: `${(doneCount / LESSON_STEPS.length) * 100}%` }}
              />
            </div>
            <ol className="mt-4 space-y-1">
              {LESSON_STEPS.map((step) => {
                const done = completedOn ? true : stepsDone.includes(step.id);
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => !completedOn && toggleLessonStep(raga.id, step.id)}
                      disabled={Boolean(completedOn)}
                      aria-pressed={done}
                      className={`flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors ${
                        completedOn ? 'cursor-default' : 'hover:bg-paper/80'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          done ? 'border-emerald-600 bg-emerald-600 text-white' : 'border-gold-soft bg-ivory text-transparent'
                        }`}
                        aria-hidden
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span>
                        <span className={`block text-sm font-medium ${done ? 'text-ink' : 'text-ink-soft'}`}>{step.label}</span>
                        <span className="block text-xs leading-snug text-ink-soft">{step.hint}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>

            {completedOn ? (
              <p className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800" role="status">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden />
                Lesson complete — {completedOn}
              </p>
            ) : (
              <button
                type="button"
                onClick={() => {
                  completeLesson(raga.id);
                  autoStep('complete');
                }}
                className="mt-4 w-full rounded-full bg-saffron px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-saffron-deep"
              >
                Mark lesson complete
              </button>
            )}
            <p className="mt-2 text-center text-xs text-ink-soft">Saved on this device automatically.</p>
          </div>

          <nav className="grid grid-cols-2 gap-3" aria-label="Previous and next raga">
            {prev ? (
              <button
                type="button"
                onClick={() => navigate({ name: 'raga', ragaId: prev.id })}
                className="rounded-2xl border border-parchment bg-paper/70 px-4 py-3 text-left hover:border-gold"
              >
                <span className="flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Previous
                </span>
                <span className="mt-0.5 block font-serif text-lg text-ink">{prev.name}</span>
              </button>
            ) : (
              <span />
            )}
            {nextRaga && (
              <button
                type="button"
                onClick={() => navigate({ name: 'raga', ragaId: nextRaga.id })}
                className="rounded-2xl border border-parchment bg-paper/70 px-4 py-3 text-right hover:border-gold"
              >
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                  Next <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </span>
                <span className="mt-0.5 block font-serif text-lg text-ink">{nextRaga.name}</span>
              </button>
            )}
          </nav>
        </aside>
      </div>
    </main>
  );
}
