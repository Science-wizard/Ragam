/**
 * Harmonium keyboard (README §3).
 *
 * Piano layout: natural (white) keys Sa…upper Sa with a mandra Sa at the
 * left; altered swaras (komal Re/Ga/Dha/Ni, tivra Ma) as raised keys.
 * Playable by pointer (hold to sustain, slide for glissando), touch,
 * and computer keyboard (A W S E D F T G Y H U J K, Z for mandra Sa).
 *
 * Every press emits a tracked NoteEvent through useHarmonium and an
 * optional onNote callback (ear-training collects the sequence).
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useHarmonium } from '../../hooks/useHarmonium';
import {
  COMPUTER_KEY_MAP,
  KEYBOARD_WHITE,
  swaraFullLabel,
  swaraInfo,
  swaraShortLabel,
  swaraSymbol,
} from '../../engine/swaraMapping';
import type { SwaraToken } from '../../types/raga';

const BLACK_KEYS: { token: SwaraToken; afterWhite: number }[] = [
  { token: 'r', afterWhite: 1 },
  { token: 'g', afterWhite: 2 },
  { token: 'M#', afterWhite: 4 },
  { token: 'd', afterWhite: 5 },
  { token: 'n', afterWhite: 6 },
];

const WHITE_LABELS: Record<string, string> = {
  '.S': 'Sa·', S: 'Sa', R: 'Re', G: 'Ga', M: 'Ma', P: 'Pa', D: 'Dha', N: 'Ni', "S'": 'Sa′',
};

interface HarmoniumProps {
  /** called with the token every time a note is started */
  onNote?: (token: SwaraToken) => void;
  /** token to pulse as the "play this next" guide (ear training) */
  guidedToken?: SwaraToken | null;
  compact?: boolean;
  showKeyHints?: boolean;
}

export default function Harmonium({
  onNote,
  guidedToken = null,
  compact = false,
  showKeyHints = true,
}: HarmoniumProps) {
  const { noteOn, noteOff } = useHarmonium();
  const [active, setActive] = useState<Set<string>>(new Set());
  const pressedRef = useRef<Set<string>>(new Set());
  const onNoteRef = useRef(onNote);
  useEffect(() => {
    onNoteRef.current = onNote;
  }, [onNote]);

  const press = useCallback(
    (token: SwaraToken, source: 'harmonium-key' | 'computer-key') => {
      if (pressedRef.current.has(token)) return;
      pressedRef.current.add(token);
      noteOn(token, source);
      setActive((prev) => new Set(prev).add(token));
      onNoteRef.current?.(token);
    },
    [noteOn],
  );

  const release = useCallback(
    (token: SwaraToken) => {
      if (!pressedRef.current.has(token)) return;
      pressedRef.current.delete(token);
      noteOff(token);
      setActive((prev) => {
        const next = new Set(prev);
        next.delete(token);
        return next;
      });
    },
    [noteOff],
  );

  // computer keyboard
  useEffect(() => {
    const isFormTarget = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      return (
        t instanceof HTMLInputElement ||
        t instanceof HTMLTextAreaElement ||
        t instanceof HTMLSelectElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      );
    };
    const down = (e: KeyboardEvent) => {
      if (isFormTarget(e) || e.repeat) return;
      const token = COMPUTER_KEY_MAP[e.key.toLowerCase()];
      if (token) {
        e.preventDefault();
        press(token, 'computer-key');
      }
    };
    const up = (e: KeyboardEvent) => {
      const token = COMPUTER_KEY_MAP[e.key.toLowerCase()];
      if (token) release(token);
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [press, release]);

  // release everything if unmounted mid-hold
  useEffect(() => {
    const held = pressedRef.current;
    return () => held.forEach((t) => noteOff(t));
  }, [noteOff]);

  const keyHeight = compact ? 'h-36' : 'h-52 sm:h-60';
  const whiteCount = KEYBOARD_WHITE.length;

  const renderWhite = (token: SwaraToken, index: number) => {
    const isActive = active.has(token);
    const isGuided = guidedToken === token;
    const isTonic = token === 'S';
    const info = swaraInfo(token);
    return (
      <button
        key={token}
        type="button"
        aria-label={`${swaraFullLabel(token)}${showKeyHints ? `, key ${info.computerKey.toUpperCase()}` : ''}`}
        className={`key-white relative flex-1 select-none touch-none rounded-b-md border border-[#d8cbb0] bg-gradient-to-b from-[#fffdf6] to-[#f1e7d0] shadow-[inset_0_-6px_10px_rgba(120,90,40,0.12)] transition-colors ${isActive ? 'key-active' : ''} ${isGuided ? 'ring-4 ring-inset ring-saffron' : ''}`}
        style={{ zIndex: 1 }}
        onPointerDown={(e) => {
          e.preventDefault();
          try {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          } catch {
            /* synthetic/edge pointers: capturing is best-effort only */
          }
          press(token, 'harmonium-key');
        }}
        onPointerUp={() => release(token)}
        onPointerCancel={() => release(token)}
        onPointerEnter={(e) => {
          if (e.buttons === 1) press(token, 'harmonium-key');
        }}
        onPointerLeave={() => release(token)}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span className="pointer-events-none absolute inset-x-0 bottom-2 flex flex-col items-center gap-0.5">
          {isTonic && (
            <span className="mb-0.5 inline-block h-1.5 w-1.5 rounded-full bg-saffron" aria-hidden />
          )}
          <span className={`font-serif ${compact ? 'text-sm' : 'text-base'} ${isActive ? 'text-saffron-deep' : 'text-ink'}`}>
            {WHITE_LABELS[token] ?? swaraSymbol(token)}
          </span>
          {showKeyHints && !compact && (
            <span className="rounded border border-parchment bg-ivory/80 px-1 text-[10px] font-medium uppercase text-ink-soft">
              {info.computerKey}
            </span>
          )}
          <span className="sr-only">{index}</span>
        </span>
        {isGuided && (
          <span className="pointer-events-none absolute right-1 top-1 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-saffron-deep" />
          </span>
        )}
      </button>
    );
  };

  const renderBlack = (token: SwaraToken, afterWhite: number) => {
    const isActive = active.has(token);
    const isGuided = guidedToken === token;
    const info = swaraInfo(token);
    const leftPct = ((afterWhite + 1) / whiteCount) * 100;
    return (
      <button
        key={token}
        type="button"
        aria-label={`${swaraFullLabel(token)}${showKeyHints ? `, key ${info.computerKey.toUpperCase()}` : ''}`}
        className={`key-black absolute top-0 select-none touch-none rounded-b-lg border border-black/60 bg-gradient-to-b from-[#3a2c22] to-[#17110c] shadow-[0_6px_10px_rgba(0,0,0,0.35)] transition-colors ${isActive ? 'key-active' : ''} ${isGuided ? 'ring-4 ring-saffron' : ''}`}
        style={{
          left: `${leftPct}%`,
          transform: 'translateX(-50%)',
          width: `${(100 / whiteCount) * 0.62}%`,
          height: '62%',
          zIndex: 2,
        }}
        onPointerDown={(e) => {
          e.preventDefault();
          try {
            (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          } catch {
            /* synthetic/edge pointers: capturing is best-effort only */
          }
          press(token, 'harmonium-key');
        }}
        onPointerUp={() => release(token)}
        onPointerCancel={() => release(token)}
        onPointerEnter={(e) => {
          if (e.buttons === 1) press(token, 'harmonium-key');
        }}
        onPointerLeave={() => release(token)}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span className="pointer-events-none absolute inset-x-0 bottom-1.5 flex flex-col items-center">
          <span className={`font-serif text-xs sm:text-sm ${isActive ? 'text-gold-soft' : 'text-[#e8dcc0]'}`}>
            {swaraSymbol(token)}
          </span>
          {showKeyHints && !compact && (
            <span className="mt-0.5 rounded-sm bg-white/10 px-1 text-[9px] font-medium uppercase text-[#d8cbb0]">
              {info.computerKey}
            </span>
          )}
          <span className="sr-only">{swaraShortLabel(token)}</span>
        </span>
        {isGuided && (
          <span className="pointer-events-none absolute right-0.5 top-0.5 flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-saffron-deep" />
          </span>
        )}
      </button>
    );
  };

  return (
    <div>
      <div className="scroll-x-thin overflow-x-auto pb-1">
        <div
          className={`relative mx-auto flex min-w-[560px] ${keyHeight} rounded-xl border-2 border-[#8a6d3f] bg-[#2b2118] p-1.5 shadow-[0_18px_40px_rgba(35,30,20,0.35)] ${compact ? 'max-w-2xl' : 'max-w-3xl'}`}
          role="group"
          aria-label="Harmonium keyboard"
        >
          {KEYBOARD_WHITE.map((t, i) => renderWhite(t, i))}
          {BLACK_KEYS.map((b) => renderBlack(b.token, b.afterWhite))}
        </div>
      </div>
      {showKeyHints && !compact && (
        <p className="mt-2 text-center text-xs text-ink-soft">
          Play with mouse, touch, or keys{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">A</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">W</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">S</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">E</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">D</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">F</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">T</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">G</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">Y</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">H</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">U</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">J</kbd>{' '}
          <kbd className="rounded border border-parchment bg-paper px-1 font-sans">K</kbd>
          {' '}· hold to sustain · gold dot = your Sa
        </p>
      )}
    </div>
  );
}
