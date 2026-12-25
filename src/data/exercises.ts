/**
 * Ear-training exercise generation (README §7) and the daily ritual
 * helpers (README §9). Exercises are built from the raga library;
 * Level 3 (recognise) reuses phrase→raga identification.
 */
import { RAGAS, getRagaById, getDailyRaga, dateKey } from './ragas';
import { earSizedPhrase, mulberry32, shuffleWith, type PlayablePhrase } from './phrases';
import type { Raga } from '../types/raga';

export type EarLevel = 1 | 2 | 3;

/**
 * Level 1: listen & repeat (sequence shown)
 * Level 2: listen without seeing (sequence hidden)
 * Level 3: recognise the phrase (identify the raga)
 */
export interface EarExercise {
  level: EarLevel;
  raga: Raga;
  phrase: PlayablePhrase;
  /** Level-3 options (raga ids); empty for levels 1–2 */
  options: string[];
}

export function generateEarExercise(
  level: EarLevel,
  rng: () => number = Math.random,
  preferredRagaId?: string,
): EarExercise {
  const raga =
    (preferredRagaId && getRagaById(preferredRagaId)) ||
    RAGAS[Math.floor(rng() * RAGAS.length)];
  const phrase = earSizedPhrase(raga, rng);

  let options: string[] = [];
  if (level === 3) {
    const others = shuffleWith(RAGAS.filter((r) => r.id !== raga.id), rng);
    // prefer two same-thaat/same-time distractors, then one random
    const near = others.filter((r) => r.thaat === raga.thaat || r.timeOfDay === raga.timeOfDay);
    const far = others.filter((r) => r.thaat !== raga.thaat && r.timeOfDay !== raga.timeOfDay);
    const picks = [...near.slice(0, 2), ...far.slice(0, 1)];
    while (picks.length < 3 && others.length > 0) {
      const cand = others.pop()!;
      if (!picks.some((p) => p.id === cand.id)) picks.push(cand);
    }
    options = shuffleWith([raga.id, ...picks.map((p) => p.id)], rng);
  }

  return { level, raga, phrase, options };
}

/* ---------- lesson steps (README §2 core sequence) ---------- */

export const LESSON_STEPS: { id: string; label: string; hint: string }[] = [
  { id: 'discover', label: "Discover today's raga", hint: 'Read the introduction and meet the raga by name.' },
  { id: 'mood', label: 'Meet its mood & time', hint: 'Sit with the mood and traditional time card below.' },
  { id: 'aroha', label: 'Listen to āroha–avaroha', hint: 'Play both directions, slow then normal.' },
  { id: 'pakad', label: 'Explore the pakad', hint: 'Hear the fingerprint phrase, then the characteristic phrases.' },
  { id: 'harmonium', label: 'Play it on the harmonium', hint: 'Reproduce the pakad on the lesson harmonium.' },
  { id: 'by-ear', label: 'Reproduce it by ear', hint: 'In Ear Training: listen, then play without looking.' },
  { id: 'quiz', label: 'Identify it in the quiz', hint: 'Hear a phrase and name the raga.' },
  { id: 'complete', label: 'Mark the lesson complete', hint: 'Finish here — the day\'s raga becomes yours.' },
];

/* ---------- daily ritual ---------- */

export function getTodaysRaga(date: Date = new Date()): Raga {
  return getDailyRaga(date);
}

/** Seeded RNG for today's daily challenge questions. */
export function dailySeed(date: Date = new Date()): () => number {
  return mulberry32(
    [...dateKey(date)].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) | 0, 7) >>> 0,
  );
}

/** The last `days` calendar dates ending today, oldest first. */
export function recentDates(days: number, end: Date = new Date()): Date[] {
  const out: Date[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(end.getFullYear(), end.getMonth(), end.getDate() - i);
    out.push(d);
  }
  return out;
}
