/**
 * Central store (README §11): routing, audio settings and all
 * learning progress. Progress + settings persist to LocalStorage;
 * the tanpura's on/off state deliberately does not — audio must
 * never start on page load (§13, no autoplay).
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { NoteEvent, Route } from '../types/raga';
import { dateKey } from '../data/ragas';
import type { EarLevel } from '../data/exercises';

export interface EarStat {
  attempts: number;
  passed: number;
  correctNotes: number;
  totalNotes: number;
}

export interface RagamState {
  route: Route;
  navigate: (route: Route) => void;

  // --- audio settings ---
  tonicId: string;
  setTonicId: (id: string) => void;
  octaveShift: number; // -1 mandra, 0 madhya, +1 taar
  setOctaveShift: (v: number) => void;
  harmoniumVolume: number; // 0..1
  setHarmoniumVolume: (v: number) => void;
  tanpuraVolume: number; // 0..1
  setTanpuraVolume: (v: number) => void;
  tanpuraOn: boolean;
  setTanpuraOn: (v: boolean) => void;
  tanpuraUseMa: boolean; // true: Sa–Ma–Sa–Sa, false: Sa–Pa–Sa–Sa
  setTanpuraUseMa: (v: boolean) => void;

  // --- session note log (not persisted) ---
  recentNotes: NoteEvent[];
  recordNote: (e: NoteEvent) => void;
  updateNoteEnd: (id: string, endTime: number, durationMs: number) => void;
  clearRecentNotes: () => void;

  // --- progress (persisted) ---
  completedLessons: Record<string, string>; // ragaId -> dateKey
  exploredRagas: Record<string, string>; // ragaId -> last visited dateKey
  lessonSteps: Record<string, string[]>; // ragaId -> completed step ids
  quizStats: { attempts: number; correct: number };
  earStats: Record<number, EarStat>;
  dailyChallenge: Record<string, { score: number; total: number }>;

  markExplored: (ragaId: string) => void;
  toggleLessonStep: (ragaId: string, stepId: string) => void;
  completeLesson: (ragaId: string) => void;
  recordQuizAnswer: (correct: boolean) => void;
  recordEarResult: (level: EarLevel, correctNotes: number, totalNotes: number) => void;
  recordDailyChallenge: (score: number, total: number) => void;
  resetProgress: () => void;
}

const emptyEarStat = (): EarStat => ({
  attempts: 0,
  passed: 0,
  correctNotes: 0,
  totalNotes: 0,
});

export const useRagamStore = create<RagamState>()(
  persist(
    (set) => ({
      route: { name: 'home' },
      navigate: (route) => set({ route }),

      tonicId: 'C#',
      setTonicId: (tonicId) => set({ tonicId }),
      octaveShift: 0,
      setOctaveShift: (octaveShift) =>
        set({ octaveShift: Math.max(-1, Math.min(1, octaveShift)) }),
      harmoniumVolume: 0.85,
      setHarmoniumVolume: (harmoniumVolume) => set({ harmoniumVolume }),
      tanpuraVolume: 0.5,
      setTanpuraVolume: (tanpuraVolume) => set({ tanpuraVolume }),
      tanpuraOn: false,
      setTanpuraOn: (tanpuraOn) => set({ tanpuraOn }),
      tanpuraUseMa: false,
      setTanpuraUseMa: (tanpuraUseMa) => set({ tanpuraUseMa }),

      recentNotes: [],
      recordNote: (e) =>
        set((s) => ({ recentNotes: [e, ...s.recentNotes].slice(0, 24) })),
      updateNoteEnd: (id, endTime, durationMs) =>
        set((s) => ({
          recentNotes: s.recentNotes.map((n) =>
            n.id === id ? { ...n, endTime, durationMs } : n,
          ),
        })),
      clearRecentNotes: () => set({ recentNotes: [] }),

      completedLessons: {},
      exploredRagas: {},
      lessonSteps: {},
      quizStats: { attempts: 0, correct: 0 },
      earStats: {},
      dailyChallenge: {},

      markExplored: (ragaId) =>
        set((s) => ({
          exploredRagas: { ...s.exploredRagas, [ragaId]: dateKey(new Date()) },
        })),
      toggleLessonStep: (ragaId, stepId) =>
        set((s) => {
          const current = s.lessonSteps[ragaId] ?? [];
          const next = current.includes(stepId)
            ? current.filter((x) => x !== stepId)
            : [...current, stepId];
          return { lessonSteps: { ...s.lessonSteps, [ragaId]: next } };
        }),
      completeLesson: (ragaId) =>
        set((s) => ({
          completedLessons: { ...s.completedLessons, [ragaId]: dateKey(new Date()) },
        })),
      recordQuizAnswer: (correct) =>
        set((s) => ({
          quizStats: {
            attempts: s.quizStats.attempts + 1,
            correct: s.quizStats.correct + (correct ? 1 : 0),
          },
        })),
      recordEarResult: (level, correctNotes, totalNotes) =>
        set((s) => {
          const prev = s.earStats[level] ?? emptyEarStat();
          const passed = totalNotes > 0 && correctNotes / totalNotes >= 0.8;
          return {
            earStats: {
              ...s.earStats,
              [level]: {
                attempts: prev.attempts + 1,
                passed: prev.passed + (passed ? 1 : 0),
                correctNotes: prev.correctNotes + correctNotes,
                totalNotes: prev.totalNotes + totalNotes,
              },
            },
          };
        }),
      recordDailyChallenge: (score, total) =>
        set((s) => ({
          dailyChallenge: {
            ...s.dailyChallenge,
            [dateKey(new Date())]: { score, total },
          },
        })),
      resetProgress: () =>
        set({
          completedLessons: {},
          exploredRagas: {},
          lessonSteps: {},
          quizStats: { attempts: 0, correct: 0 },
          earStats: {},
          dailyChallenge: {},
          recentNotes: [],
        }),
    }),
    {
      name: 'ragam-store-v1',
      partialize: (s) => ({
        tonicId: s.tonicId,
        octaveShift: s.octaveShift,
        harmoniumVolume: s.harmoniumVolume,
        tanpuraVolume: s.tanpuraVolume,
        tanpuraUseMa: s.tanpuraUseMa,
        completedLessons: s.completedLessons,
        exploredRagas: s.exploredRagas,
        lessonSteps: s.lessonSteps,
        quizStats: s.quizStats,
        earStats: s.earStats,
        dailyChallenge: s.dailyChallenge,
      }),
    },
  ),
);
