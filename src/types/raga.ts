/**
 * Core domain types for Ragam.
 *
 * A "swara token" is a compact ASCII string describing one pitched swara
 * relative to the selected tonic (Sa):
 *   base letter  S r R g G M M# P d D n N   (see engine/swaraMapping.ts)
 *   prefix "."   mandra (one octave below madhya Sa), e.g. ".N"
 *   suffix "'"   taar   (one octave above madhya Sa), e.g. "S'"
 *
 * Examples: "S", "M#", "n", "S'", ".P"
 */
export type SwaraToken = string;

export type Difficulty = 1 | 2 | 3;

export const DIFFICULTY_LABEL: Record<number, string> = {
  1: 'Beginner',
  2: 'Intermediate',
  3: 'Advanced',
};

export interface CharacteristicPhrase {
  id: string;
  label: string;
  swaras: SwaraToken[];
  description: string;
}

export interface PracticeExercise {
  id: string;
  title: string;
  instruction: string;
  /** phrase (by index into characteristicPhrases / pakad) to practise */
  phraseSwaras: SwaraToken[];
}

export interface Raga {
  id: string;
  order: number;
  name: string;
  /** Devanagari / Hindi spelling where applicable */
  hindiName: string;
  thaat: string;
  jati: string;
  vadi: SwaraToken;
  samvadi: SwaraToken;
  aroha: SwaraToken[];
  avaroha: SwaraToken[];
  pakad: SwaraToken[];
  pakadLabel: string;
  characteristicPhrases: CharacteristicPhrase[];
  /** traditional performance time (not a scientific claim) */
  time: string;
  timeOfDay: 'Morning' | 'Afternoon' | 'Evening' | 'Night' | 'Any time';
  mood: string;
  moodTags: string[];
  difficulty: Difficulty;
  introduction: string;
  /** teaching-convention notes where schools differ */
  conventionNote: string;
  /** why this raga sounds the way it does — used in quiz explanations */
  identifyingFeatures: string;
  listeningExamples: { title: string; detail: string }[];
  practiceExercises: PracticeExercise[];
  /** accent hue token used for the raga card gradient */
  hue: string;
}

export interface NoteEvent {
  id: string;
  swara: SwaraToken;
  frequency: number;
  /** performance.now() timestamp at note-on */
  startTime: number;
  /** performance.now() timestamp at note-off, if released */
  endTime?: number;
  durationMs?: number;
  sequenceIndex: number;
  source: 'harmonium-key' | 'computer-key' | 'swar-tile' | 'phrase-player';
}

export type Route =
  | { name: 'home' }
  | { name: 'library' }
  | { name: 'raga'; ragaId: string }
  | { name: 'harmonium' }
  | { name: 'ear-training' }
  | { name: 'progress' };
