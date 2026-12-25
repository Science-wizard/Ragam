import { useState } from 'react';
import { ArrowRight, BookOpenCheck, Compass, Eraser, Trophy } from 'lucide-react';
import { RAGAS } from '../data/ragas';
import { useRagamStore } from '../store/progressStore';
import { useProgressSummary } from '../hooks/useProgress';
import ProgressStats from '../components/Progress/ProgressStats';
import PracticeCalendar from '../components/Progress/PracticeCalendar';

export default function Progress() {
  const navigate = useRagamStore((s) => s.navigate);
  const completedLessons = useRagamStore((s) => s.completedLessons);
  const exploredRagas = useRagamStore((s) => s.exploredRagas);
  const earStats = useRagamStore((s) => s.earStats);
  const dailyChallenge = useRagamStore((s) => s.dailyChallenge);
  const resetProgress = useRagamStore((s) => s.resetProgress);
  const summary = useProgressSummary(35);
  const [confirmReset, setConfirmReset] = useState(false);

  const todayKey = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}`;
  const todayDaily = dailyChallenge[todayKey];

  const completedList = RAGAS.filter((r) => completedLessons[r.id]);
  const exploredList = RAGAS.filter((r) => exploredRagas[r.id] && !completedLessons[r.id]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-saffron-deep">Progress</p>
      <h1 className="mt-2 font-serif text-4xl text-ink sm:text-5xl">Your listening journey</h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
        Everything here is saved only on this device (browser storage) — refresh freely, your
        completed lessons, streak and accuracy will be here. Missed days are never punished;
        the streak simply waits for your next beginning.
      </p>

      <div className="mt-7">
        <ProgressStats />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <PracticeCalendar />

          <section aria-label="Raga history" className="rounded-2xl border border-parchment bg-[#fffdf6] p-5 shadow-sm">
            <h2 className="flex items-center gap-2 font-serif text-lg text-ink">
              <BookOpenCheck className="h-5 w-5 text-saffron-deep" aria-hidden />
              Lessons completed ({completedList.length})
            </h2>
            {completedList.length === 0 ? (
              <p className="mt-2 text-sm text-ink-soft">
                No lessons completed yet. Open any raga, tick its steps as you listen and play,
                and mark it complete — it will appear here with its date.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-paper">
                {completedList.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => navigate({ name: 'raga', ragaId: r.id })}
                      className="flex w-full items-center justify-between gap-3 py-2.5 text-left hover:bg-paper/60"
                      aria-label={`Revisit Raga ${r.name}, completed ${completedLessons[r.id]}`}
                    >
                      <span>
                        <span className="font-serif text-base text-ink">{r.name}</span>{' '}
                        <span className="text-sm text-ink-soft">{r.thaat} · completed {completedLessons[r.id]}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-saffron-deep" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {exploredList.length > 0 && (
              <>
                <h3 className="mt-5 flex items-center gap-2 font-serif text-base text-ink">
                  <Compass className="h-4 w-4 text-saffron-deep" aria-hidden />
                  Explored, not yet completed ({exploredList.length})
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {exploredList.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => navigate({ name: 'raga', ragaId: r.id })}
                      className="rounded-full border border-parchment bg-ivory px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-saffron"
                      aria-label={`Continue Raga ${r.name}`}
                    >
                      {r.name}
                    </button>
                  ))}
                </div>
              </>
            )}
          </section>
        </div>

        <div className="space-y-5">
          <section aria-label="Ear training history" className="rounded-2xl border border-parchment bg-[#fffdf6] p-5 shadow-sm">
            <h2 className="font-serif text-lg text-ink">Ear training, level by level</h2>
            <ul className="mt-3 space-y-3">
              {[1, 2, 3].map((lv) => {
                const s = earStats[lv];
                const label = lv === 1 ? 'Listen & repeat' : lv === 2 ? 'Listen without seeing' : 'Recognise';
                return (
                  <li key={lv} className="rounded-xl bg-paper/60 px-4 py-3">
                    <p className="text-sm font-semibold text-ink">Level {lv} — {label}</p>
                    {lv === 3 ? (
                      <p className="mt-0.5 text-[13px] text-ink-soft">
                        Recognition answers are counted in your quiz accuracy ({summary.totalQuizAttempts} total quiz answers).
                      </p>
                    ) : s && s.totalNotes > 0 ? (
                      <p className="mt-0.5 text-[13px] text-ink-soft">
                        {s.attempts} checks · {Math.round((s.correctNotes / s.totalNotes) * 100)}% notes right · {s.passed} passed (≥80%)
                      </p>
                    ) : (
                      <p className="mt-0.5 text-[13px] text-ink-soft">No attempts yet — your first phrase awaits in Ear Training.</p>
                    )}
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => navigate({ name: 'ear-training' })}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-deep hover:text-saffron"
            >
              Train again <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </section>

          <section aria-label="Daily challenge" className="rounded-2xl border border-parchment bg-gradient-to-br from-[#fffdf6] to-paper p-5 shadow-sm">
            <h2 className="flex items-center gap-2 font-serif text-lg text-ink">
              <Trophy className="h-5 w-5 text-saffron-deep" aria-hidden /> Today's daily challenge
            </h2>
            {todayDaily ? (
              <p className="mt-2 text-sm leading-relaxed text-ink" role="status">
                Scored <strong>{todayDaily.score}/{todayDaily.total}</strong> today. Replaying updates your latest score —
                the point is the listening, not the trophy.
              </p>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Not attempted yet today. Five phrases, seeded fresh each date — the same challenge for everyone, wherever they are.
              </p>
            )}
            <button
              type="button"
              onClick={() => navigate({ name: 'ear-training' })}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-saffron px-4 py-2 text-sm font-semibold text-white hover:bg-saffron-deep"
            >
              {todayDaily ? 'Replay daily challenge' : 'Take today\'s challenge'}
            </button>
          </section>

          <section aria-label="Reset progress" className="rounded-2xl border border-dashed border-red-200 bg-red-50/50 p-5">
            <h2 className="font-serif text-lg text-ink">Start over</h2>
            <p className="mt-1 text-sm text-ink-soft">
              Clears completed lessons, streak, quiz and ear-training history on this device. Audio settings (Sa, volumes) are kept.
            </p>
            {confirmReset ? (
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800"
                >
                  <Eraser className="h-4 w-4" aria-hidden /> Yes, clear my progress
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-full border border-parchment bg-ivory px-4 py-2 text-sm font-medium text-ink hover:bg-paper"
                >
                  Keep everything
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="mt-3 rounded-full border border-red-300 bg-ivory px-4 py-2 text-sm font-medium text-red-800 hover:bg-red-100"
              >
                Clear progress…
              </button>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
