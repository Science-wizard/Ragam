/**
 * Phrase helpers — build the playable phrase pool from the raga library.
 * Ear-training prompts and quiz questions are generated from real pakads
 * and characteristic phrases (README §8: not scales alone).
 */
import { RAGAS, getRagaById } from './ragas';
import type { Raga, SwaraToken } from '../types/raga';

export interface PlayablePhrase {
  ragaId: string;
  label: string;
  swaras: SwaraToken[];
  kind: 'pakad' | 'characteristic';
}

/** All phrases (pakad + characteristic) for one raga. */
export function phrasesForRaga(raga: Raga): PlayablePhrase[] {
  return [
    { ragaId: raga.id, label: raga.pakadLabel, swaras: raga.pakad, kind: 'pakad' },
    ...raga.characteristicPhrases.map((p) => ({
      ragaId: raga.id,
      label: p.label,
      swaras: p.swaras,
      kind: 'characteristic' as const,
    })),
  ];
}

/** Fragments of a comfortable ear-training length (5–10 notes). */
export function earSizedPhrase(raga: Raga, rng: () => number): PlayablePhrase {
  const pool = phrasesForRaga(raga);
  const sized = pool.filter((p) => p.swaras.length >= 5 && p.swaras.length <= 10);
  const candidates = sized.length > 0 ? sized : pool;
  // prefer pakad when available at a good length
  const pakad = candidates.find((p) => p.kind === 'pakad');
  if (pakad && rng() < 0.55) return pakad;
  return candidates[Math.floor(rng() * candidates.length)];
}

/* ---------- deterministic RNG (daily challenge) ---------- */

export function hashSeed(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWith<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ---------- quiz pools ---------- */

export type QuizMode = 'beginner' | 'intermediate' | 'advanced' | 'daily';

export const BEGINNER_IDS = [
  'yaman', 'bhupali', 'kafi', 'durga', 'megh', 'malkauns', 'hamsadhwani',
];

export function quizPool(mode: QuizMode): Raga[] {
  if (mode === 'beginner') {
    return BEGINNER_IDS.map((id) => getRagaById(id)!).filter(Boolean);
  }
  if (mode === 'intermediate') {
    return RAGAS.filter((r) => r.difficulty <= 2);
  }
  return [...RAGAS];
}

export interface QuizQuestionData {
  ragaId: string;
  phrase: PlayablePhrase;
  options: string[]; // raga ids, shuffled
}

function distractorsFor(target: Raga, pool: Raga[], rng: () => number, count = 3): Raga[] {
  const others = pool.filter((r) => r.id !== target.id);
  const sameThaat = others.filter((r) => r.thaat === target.thaat);
  const sameTime = others.filter((r) => r.timeOfDay === target.timeOfDay && r.thaat !== target.thaat);
  const rest = others.filter(
    (r) => r.thaat !== target.thaat && r.timeOfDay !== target.timeOfDay,
  );
  const picked: Raga[] = [];
  const take = (arr: Raga[], n: number) => {
    const shuffled = shuffleWith(arr, rng);
    for (const r of shuffled) {
      if (picked.length >= count || n <= 0) break;
      if (!picked.some((p) => p.id === r.id)) {
        picked.push(r);
        n -= 1;
      }
    }
  };
  take(sameThaat, 2);
  take(sameTime, 1);
  take(rest, count);
  take(others, count);
  return picked.slice(0, count);
}

export function generateQuizQuestions(
  mode: QuizMode,
  count: number,
  rng: () => number,
): QuizQuestionData[] {
  const pool = quizPool(mode);
  const targets = shuffleWith(pool, rng).slice(0, Math.min(count, pool.length));
  return targets.map((raga) => {
    const phrase = earSizedPhrase(raga, rng);
    const options = shuffleWith(
      [raga.id, ...distractorsFor(raga, pool, rng).map((r) => r.id)],
      rng,
    );
    return { ragaId: raga.id, phrase, options };
  });
}

/**
 * Compare a user's played sequence against a target phrase.
 * Exact token match scores full marks at a position; same pitch class
 * in a different octave scores as "right note, wrong octave".
 */
export interface ComparisonResult {
  perIndex: ('correct' | 'octave' | 'wrong' | 'missing')[];
  correct: number;
  total: number;
  accuracy: number; // 0..1 (octave counts 0.5)
  extraNotes: number;
  passed: boolean;
}

export function compareSequences(
  target: SwaraToken[],
  played: SwaraToken[],
): ComparisonResult {
  const perIndex: ComparisonResult['perIndex'] = target.map((t, i) => {
    const p = played[i];
    if (p === undefined) return 'missing';
    if (p === t) return 'correct';
    // same base letter?
    const base = (s: string) => s.replace(/^[.]+/, '').replace(/'+$/, '');
    if (base(p) === base(t)) return 'octave';
    return 'wrong';
  });
  const correct = perIndex.filter((s) => s === 'correct').length;
  const octave = perIndex.filter((s) => s === 'octave').length;
  const accuracy = target.length === 0 ? 0 : (correct + octave * 0.5) / target.length;
  return {
    perIndex,
    correct,
    total: target.length,
    accuracy,
    extraNotes: Math.max(0, played.length - target.length),
    passed:
      accuracy >= 0.8 &&
      target.length > 0 &&
      correct / target.length >= 0.8 &&
      played.length >= target.length,
  };
}
