/**
 * Derived progress statistics (README §9): lessons, streak,
 * explored ragas, ear accuracy, practice calendar data.
 *
 * Streak philosophy: "do not punish missed days" — the streak counts
 * consecutive practice days ending today (or yesterday, if today is
 * not done yet) and is presented as encouragement, never a penalty.
 */
import { useMemo } from 'react';
import { useRagamStore } from '../store/progressStore';
import { dateKey, getRagaForDate } from '../data/ragas';
import { recentDates } from '../data/exercises';

export interface ProgressSummary {
  completedCount: number;
  exploredCount: number;
  streak: number;
  quizAccuracy: number | null;
  earAccuracy: number | null;
  totalQuizAttempts: number;
  calendar: { dateKey: string; date: Date; ragaName: string; ragaId: string; practiced: boolean; isToday: boolean }[];
  last7Days: boolean[];
}

export function useProgressSummary(calendarDays = 35): ProgressSummary {
  const completedLessons = useRagamStore((s) => s.completedLessons);
  const exploredRagas = useRagamStore((s) => s.exploredRagas);
  const quizStats = useRagamStore((s) => s.quizStats);
  const earStats = useRagamStore((s) => s.earStats);

  return useMemo(() => {
    const practicedDates = new Set(Object.values(completedLessons));
    // also count a day practiced if any lesson was explored that day
    Object.values(exploredRagas).forEach((d) => practicedDates.add(d));

    const todayKey = dateKey(new Date());
    let streak = 0;
    const cursor = new Date();
    if (!practicedDates.has(dateKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1); // streak survives until end of today
    }
    while (practicedDates.has(dateKey(cursor))) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    const earTotals = Object.values(earStats).reduce(
      (acc, s) => ({
        correct: acc.correct + s.correctNotes,
        total: acc.total + s.totalNotes,
      }),
      { correct: 0, total: 0 },
    );

    const dates = recentDates(calendarDays);
    const calendar = dates.map((date) => {
      const key = dateKey(date);
      const raga = getRagaForDate(date);
      return {
        dateKey: key,
        date,
        ragaName: raga.name,
        ragaId: raga.id,
        practiced: practicedDates.has(key),
        isToday: key === todayKey,
      };
    });

    const last7 = recentDates(7).map((d) => practicedDates.has(dateKey(d)));

    return {
      completedCount: Object.keys(completedLessons).length,
      exploredCount: Object.keys(exploredRagas).length,
      streak,
      quizAccuracy:
        quizStats.attempts === 0 ? null : quizStats.correct / quizStats.attempts,
      earAccuracy: earTotals.total === 0 ? null : earTotals.correct / earTotals.total,
      totalQuizAttempts: quizStats.attempts,
      calendar,
      last7Days: last7,
    };
  }, [completedLessons, exploredRagas, quizStats, earStats, calendarDays]);
}

/** Convenience: is a given raga's lesson complete? */
export function useIsLessonComplete(ragaId: string): boolean {
  return useRagamStore((s) => Boolean(s.completedLessons[ragaId]));
}
