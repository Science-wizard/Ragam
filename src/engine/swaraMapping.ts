/**
 * Swara mapping — the single source of truth for pitch in Ragam.
 *
 * Tuning model (README §12): just-intonation ratios relative to the
 * selected tonic (Sa), used as a first approximation. Hindustani
 * intonation is context-dependent (andolan, kampan, meend shapes pitch
 * in performance); this engine deliberately keeps the ratio table in
 * one place so a more nuanced pitch model can replace it later without
 * touching the UI.
 *
 * Token format: ["."]BASE["'"]*   e.g. ".N" (komal Ni below Sa),
 * "M#" (tivra Ma), "S'" (upper Sa).
 */
import type { SwaraToken } from '../types/raga';

export type SwaraBase =
  | 'S' | 'r' | 'R' | 'g' | 'G' | 'M' | 'M#' | 'P' | 'd' | 'D' | 'n' | 'N';

export interface SwaraInfo {
  base: SwaraBase;
  /** just-intonation ratio to Sa */
  ratio: number;
  /** display letter (M# renders with ♯) */
  symbol: string;
  /** spoken/reading name without alteration, e.g. "Ga" */
  name: string;
  /** full name, e.g. "Komal Ga" */
  fullName: string;
  kind: 'natural' | 'komal' | 'tivra';
  /** piano-style placement: natural keys vs altered (black) keys */
  keyKind: 'white' | 'black';
  /** position between naturals for piano layout, -1 for naturals */
  blackAfterIndex: number;
  computerKey: string;
}

export const SWARA_TABLE: Record<SwaraBase, Omit<SwaraInfo, 'base'>> = {
  S:  { ratio: 1,     symbol: 'S',  name: 'Sa', fullName: 'Sa (Shadja)',      kind: 'natural', keyKind: 'white', blackAfterIndex: -1, computerKey: 'a' },
  r:  { ratio: 16/15, symbol: 'r',  name: 'Re', fullName: 'Komal Re',         kind: 'komal',   keyKind: 'black', blackAfterIndex: 0,  computerKey: 'w' },
  R:  { ratio: 9/8,   symbol: 'R',  name: 'Re', fullName: 'Shuddha Re',       kind: 'natural', keyKind: 'white', blackAfterIndex: -1, computerKey: 's' },
  g:  { ratio: 6/5,   symbol: 'g',  name: 'Ga', fullName: 'Komal Ga',         kind: 'komal',   keyKind: 'black', blackAfterIndex: 1,  computerKey: 'e' },
  G:  { ratio: 5/4,   symbol: 'G',  name: 'Ga', fullName: 'Shuddha Ga',       kind: 'natural', keyKind: 'white', blackAfterIndex: -1, computerKey: 'd' },
  M:  { ratio: 4/3,   symbol: 'M',  name: 'Ma', fullName: 'Shuddha Ma',       kind: 'natural', keyKind: 'white', blackAfterIndex: -1, computerKey: 'f' },
  'M#': { ratio: 45/32, symbol: 'M♯', name: 'Ma', fullName: 'Tivra Ma',      kind: 'tivra',   keyKind: 'black', blackAfterIndex: 3,  computerKey: 't' },
  P:  { ratio: 3/2,   symbol: 'P',  name: 'Pa', fullName: 'Pa (Pancham)',     kind: 'natural', keyKind: 'white', blackAfterIndex: -1, computerKey: 'g' },
  d:  { ratio: 8/5,   symbol: 'd',  name: 'Dha', fullName: 'Komal Dha',       kind: 'komal',   keyKind: 'black', blackAfterIndex: 4,  computerKey: 'y' },
  D:  { ratio: 5/3,   symbol: 'D',  name: 'Dha', fullName: 'Shuddha Dha',     kind: 'natural', keyKind: 'white', blackAfterIndex: -1, computerKey: 'h' },
  n:  { ratio: 9/5,   symbol: 'n',  name: 'Ni', fullName: 'Komal Ni',         kind: 'komal',   keyKind: 'black', blackAfterIndex: 5,  computerKey: 'u' },
  N:  { ratio: 15/8,  symbol: 'N',  name: 'Ni', fullName: 'Shuddha Ni',      kind: 'natural', keyKind: 'white', blackAfterIndex: -1, computerKey: 'j' },
};

export const SWARA_BASES = Object.keys(SWARA_TABLE) as SwaraBase[];

export interface ParsedSwara {
  base: SwaraBase;
  /** -1 mandra, 0 madhya, +1 taar */
  octave: number;
}

export function parseSwara(token: SwaraToken): ParsedSwara {
  let rest = token.trim();
  let octave = 0;
  if (rest.startsWith('.')) {
    octave = -1;
    rest = rest.slice(1);
  }
  while (rest.endsWith("'")) {
    octave += 1;
    rest = rest.slice(0, -1);
  }
  const base = rest as SwaraBase;
  if (!(base in SWARA_TABLE)) {
    throw new Error(`Unknown swara token: ${token}`);
  }
  return { base, octave };
}

export function swaraInfo(token: SwaraToken): SwaraInfo {
  const { base } = parseSwara(token);
  return { base, ...SWARA_TABLE[base] };
}

/** Compact display symbol, e.g. "M♯", "Ṉ" (mandra), "S′" (taar). */
export function swaraSymbol(token: SwaraToken): string {
  const { base, octave } = parseSwara(token);
  const sym = SWARA_TABLE[base].symbol;
  if (octave < 0) return sym + '̣'.repeat(-octave);
  if (octave > 0) return sym + '′'.repeat(octave);
  return sym;
}

/** Full spoken label, e.g. "Komal Ni (mandra)", "Tivra Ma", "Upper Sa". */
export function swaraFullLabel(token: SwaraToken): string {
  const { base, octave } = parseSwara(token);
  const info = SWARA_TABLE[base];
  let name = info.fullName;
  if (base === 'S') name = octave > 0 ? 'Upper Sa' : octave < 0 ? 'Sa (mandra)' : 'Sa';
  else if (octave < 0) name += ' (mandra)';
  else if (octave > 0) name += ' (taar)';
  return name;
}

/** Short label for tiles: "Sa", "Re", "Ga", "Ma♯"… plus octave dot where needed. */
export function swaraShortLabel(token: SwaraToken): string {
  const { base, octave } = parseSwara(token);
  const info = SWARA_TABLE[base];
  let label = base === 'M#' ? 'Ma♯' : info.name;
  if (octave < 0) label += '·'; // reads as "below Sa"
  if (octave > 0) label += '′';
  return label;
}

/**
 * Frequency of a swara token.
 * @param tonicHz  frequency of madhya Sa
 * @param octaveShift  global keyboard octave offset (-1, 0, +1)
 */
export function swaraFrequency(
  token: SwaraToken,
  tonicHz: number,
  octaveShift = 0,
): number {
  const { base, octave } = parseSwara(token);
  return tonicHz * SWARA_TABLE[base].ratio * Math.pow(2, octave + octaveShift);
}

/** Two tokens are the "same pitch class in the same octave" — used for scoring. */
export function sameSwara(a: SwaraToken, b: SwaraToken): boolean {
  return a === b;
}

/** Pitch-class comparison ignoring octave (same base swara). */
export function samePitchClass(a: SwaraToken, b: SwaraToken): boolean {
  return parseSwara(a).base === parseSwara(b).base;
}

/** Configurable tonic (Sa) choices. Madhya Sa frequencies. */
export interface Tonic {
  id: string;
  label: string;
  western: string;
  hz: number;
  hint: string;
}

export const TONICS: Tonic[] = [
  { id: 'C',  label: 'Sa = C',  western: 'C4',  hz: 261.63, hint: 'Common for many female voices' },
  { id: 'C#', label: 'Sa = C♯', western: 'C♯4', hz: 277.18, hint: 'Classic harmonium / tanpura setting' },
  { id: 'D',  label: 'Sa = D',  western: 'D4',  hz: 293.66, hint: 'Bright, popular with instrumentalists' },
  { id: 'D#', label: 'Sa = D♯', western: 'D♯4', hz: 311.13, hint: 'Deeper male vocal range' },
  { id: 'E',  label: 'Sa = E',  western: 'E4',  hz: 329.63, hint: 'Higher, brilliant register' },
  { id: 'F',  label: 'Sa = F',  western: 'F4',  hz: 349.23, hint: 'High soprano range' },
  { id: 'G',  label: 'Sa = G',  western: 'G4',  hz: 392.00, hint: 'Very high — use octave −1 for practice' },
];

export const DEFAULT_TONIC = TONICS[1]; // C♯

/**
 * Harmonium keyboard layout (one octave, Sa → upper Sa, plus mandra Sa).
 * White (natural) keys in order; black keys sit after the given white index.
 */
export const KEYBOARD_WHITE: SwaraToken[] = ['.S', 'S', 'R', 'G', 'M', 'P', 'D', 'N', "S'"];
export const KEYBOARD_BLACK: { token: SwaraToken; afterWhiteIndex: number }[] = [
  { token: 'r', afterWhiteIndex: 1 },
  { token: 'g', afterWhiteIndex: 2 },
  { token: 'M#', afterWhiteIndex: 4 },
  { token: 'd', afterWhiteIndex: 5 },
  { token: 'n', afterWhiteIndex: 6 },
];

export const COMPUTER_KEY_MAP: Record<string, SwaraToken> = {
  a: 'S', w: 'r', s: 'R', e: 'g', d: 'G', f: 'M', t: 'M#',
  g: 'P', y: 'd', h: 'D', u: 'n', j: 'N', k: "S'",
  z: '.S', q: '.N',
};
