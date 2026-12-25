/**
 * Identify-the-raga quiz (README §8).
 * A phrase is played (pakad-based, never scale-only), four raga names
 * are offered, the answer is revealed with an explanation drawn from
 * the raga's identifying features, and the score updates immediately.
 * Modes: Beginner / Intermediate / Advanced / Daily challenge.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Ear, HelpCircle, Play, RotateCcw, Square, Trophy, XCircle } from 'lucide-react';
import {
  generateQuizQuestions,
  type QuizMode,
} from '../../data/phrases';
import { dailySeed } from '../../data/exercises';
import { dateKey, getRagaById } from '../../data/ragas';
import { playPhrase, stopPhrasePlayback } from '../../engine/phrasePlayer';
import { useTonic } from '../../hooks/useAudioEngine';
import { useRagamStore } from '../../store/progressStore';

const MODES: { id: QuizMode; label: string; hint: string; count: number }[] = [
  { id: 'beginner', label: 'Beginner', hint: 'Distinct pentatonic ragas', count: 8 },
  { id: 'intermediate', label: 'Intermediate', hint: 'Beginner + colour-note ragas', count: 10 },
  { id: 'advanced', label: 'Advanced', hint: 'All 24, near-miss distractors', count: 10 },
  { id: 'daily', label: 'Daily challenge', hint: '5 questions, seeded by today\'s date', count: 5 },
];

interface AnswerRecord {
  ragaId: string;
  correct: boolean;
}

export default function Quiz({ initialMode = 'beginner' }: { initialMode?: QuizMode }) {
  const { tonic } = useTonic();
  const octaveShift = useRagamStore((s) => s.octaveShift);
  const recordQuizAnswer = useRagamStore((s) => s.recordQuizAnswer);
  const recordDailyChallenge = useRagamStore((s) => s.recordDailyChallenge);
  const dailyChallenge = useRagamStore((s) => s.dailyChallenge);

  const [mode, setMode] = useState<QuizMode>(initialMode);
  const [session, setSession] = useState(0);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [playing, setPlaying] = useState(false);
  const answeredRef = useRef(false);

  const questions = useMemo(() => {
    void session;
    const meta = MODES.find((m) => m.id === mode)!;
    const rng = mode === 'daily' ? dailySeed() : Math.random;
    return generateQuizQuestions(mode, meta.count, rng);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, session]);

  const question = questions[index];
  const correctRaga = question ? getRagaById(question.ragaId) : undefined;
  const finished = index >= questions.length && questions.length > 0;
  const score = answers.filter((a) => a.correct).length;

  const todayKey = dateKey(new Date());
  const dailyRecord = dailyChallenge[todayKey];

  useEffect(() => () => stopPhrasePlayback(), []);
  useEffect(() => {
    answeredRef.current = false;
    setSelected(null);
    setPlaying(false);
  }, [index, mode, session]);

  const playCurrent = useCallback(() => {
    if (!question) return;
    stopPhrasePlayback();
    setPlaying(true);
    playPhrase(question.phrase.swaras, {
      tonicHz: tonic.hz,
      octaveShift,
      tempo: 'normal',
      onDone: () => setPlaying(false),
    });
  }, [question, tonic.hz, octaveShift]);

  const choose = (ragaId: string) => {
    if (selected || !question) return;
    if (answeredRef.current) return;
    answeredRef.current = true;
    const correct = ragaId === question.ragaId;
    setSelected(ragaId);
    setAnswers((prev) => [...prev, { ragaId: question.ragaId, correct }]);
    recordQuizAnswer(correct);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      if (mode === 'daily') {
        const finalScore = answers.filter((a) => a.correct).length;
        recordDailyChallenge(finalScore, questions.length);
      }
      setIndex(questions.length);
    } else {
      setIndex(index + 1);
    }
  };

  const restart = (m?: QuizMode) => {
    stopPhrasePlayback();
    setPlaying(false);
    setSelected(null);
    setAnswers([]);
    setIndex(0);
    answeredRef.current = false;
    if (m) setMode(m);
    setSession((s) => s + 1);
  };

  if (!question && !finished) return null;

  const revealed = selected !== null;

  return (
    <div className="rounded-2xl border border-parchment bg-[#fffdf6] p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-serif text-xl text-ink">
          <Ear className="h-5 w-5 text-saffron-deep" aria-hidden />
          Identify the raga
        </h3>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quiz mode">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => restart(m.id)}
              aria-pressed={mode === m.id}
              title={m.hint}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === m.id ? 'bg-midnight text-white' : 'border border-gold-soft bg-ivory text-ink-soft hover:border-saffron hover:text-saffron-deep'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-1 text-sm text-ink-soft">
        {MODES.find((m) => m.id === mode)?.hint}. A characteristic phrase is played — listen for its gesture, not just its notes.
      </p>
      {mode === 'daily' && dailyRecord && (
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink">
          <Trophy className="h-3.5 w-3.5 text-saffron-deep" aria-hidden />
          Today's daily challenge: {dailyRecord.score}/{dailyRecord.total} — replay to improve your ear (history keeps your latest score).
        </p>
      )}

      {finished ? (
        <div className="mt-6 text-center">
          <p className="font-serif text-3xl text-ink">{score} / {questions.length}</p>
          <p className="mt-1 text-sm text-ink-soft">
            {score === questions.length
              ? 'Perfect listening. The ragas are becoming friends.'
              : score >= questions.length * 0.7
                ? 'Strong ear. Review the misses below and they will stick.'
                : 'Every miss is a lesson your ear will remember. Replay the phrases in the library.'}
          </p>
          <ul className="mx-auto mt-4 max-w-md space-y-1.5 text-left" aria-label="Session review">
            {answers.map((a, i) => {
              const r = getRagaById(a.ragaId);
              return (
                <li key={i} className="flex items-center gap-2 rounded-lg bg-paper/70 px-3 py-1.5 text-sm">
                  {a.correct ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 text-red-500" aria-hidden />
                  )}
                  <span className="font-medium text-ink">{r?.name}</span>
                  <span className="text-ink-soft">{r?.thaat} thaat</span>
                </li>
              );
            })}
          </ul>
          <button
            type="button"
            onClick={() => restart()}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-saffron px-5 py-2.5 text-sm font-semibold text-white hover:bg-saffron-deep"
          >
            <RotateCcw className="h-4 w-4" aria-hidden /> Play again
          </button>
        </div>
      ) : question && correctRaga ? (
        <>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-ink-soft" aria-live="polite">
              Question {index + 1} of {questions.length}
              <span className="ml-2 text-ink">Score {answers.filter((a) => a.correct).length}</span>
            </p>
            <div className="h-2 w-40 overflow-hidden rounded-full bg-parchment" aria-hidden>
              <div
                className="h-full bg-saffron transition-all duration-300"
                style={{ width: `${((index) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col items-center rounded-xl bg-paper/60 px-4 py-6 text-center">
            <p className="text-sm text-ink-soft">Listen to this phrase ({question.phrase.swaras.length} notes)</p>
            <div className="mt-1 flex gap-1" aria-hidden>
              {question.phrase.swaras.map((_, i) => (
                <span key={i} className="h-1.5 w-1.5 rounded-full bg-gold" />
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                if (playing) {
                  stopPhrasePlayback();
                  setPlaying(false);
                } else {
                  playCurrent();
                }
              }}
              aria-pressed={playing}
              className={`mt-4 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors ${playing ? 'bg-maroon' : 'bg-saffron hover:bg-saffron-deep'}`}
            >
              {playing ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? 'Stop phrase' : 'Play the phrase'}
            </button>
            <p className="mt-2 text-xs text-ink-soft">You can replay as often as you like — this trains the ear, not memory under pressure.</p>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2" role="group" aria-label="Raga options">
            {question.options.map((id) => {
              const r = getRagaById(id)!;
              const isCorrect = id === question.ragaId;
              const isChosen = selected === id;
              let cls = 'border-parchment bg-ivory hover:border-saffron hover:bg-paper';
              if (revealed && isCorrect) cls = 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600';
              else if (revealed && isChosen && !isCorrect) cls = 'border-red-400 bg-red-50';
              else if (revealed) cls = 'border-parchment bg-ivory opacity-60';
              return (
                <button
                  key={id}
                  type="button"
                  disabled={revealed}
                  onClick={() => choose(id)}
                  aria-label={`Answer: ${r.name}`}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${cls}`}
                >
                  <span>
                    <span className="block font-serif text-lg text-ink">{r.name}</span>
                    <span className="block text-xs text-ink-soft">{r.thaat} · {r.timeOfDay}</span>
                  </span>
                  {revealed && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" aria-hidden />}
                  {revealed && isChosen && !isCorrect && <XCircle className="h-5 w-5 shrink-0 text-red-500" aria-hidden />}
                </button>
              );
            })}
          </div>

          {revealed && (
            <div className="animate-fade-up mt-4 rounded-xl border border-gold-soft/70 bg-paper/60 p-4" role="status">
              <p className="flex items-start gap-2 text-sm leading-relaxed text-ink">
                <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-saffron-deep" aria-hidden />
                <span>
                  <strong>{selected === question.ragaId ? 'Correct — ' : 'Not quite. '}</strong>
                  It was <strong>Raga {correctRaga.name}</strong>. {correctRaga.identifyingFeatures}
                </span>
              </p>
              <p className="mt-2 pl-6 text-xs text-ink-soft">
                Phrase heard: {correctRaga.pakadLabel}
              </p>
              <button
                type="button"
                onClick={next}
                className="mt-3 ml-6 inline-flex items-center rounded-full bg-midnight px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-deep"
              >
                {index + 1 >= questions.length ? 'See results' : 'Next question'}
              </button>
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}
