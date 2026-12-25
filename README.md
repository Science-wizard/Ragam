# Ragam

### One Raga. Every Day. A Lifetime of Listening.

Ragam is an interactive Hindustani raga learning experience: a playable harmonium,
a continuous tanpura drone, guided daily lessons, ear training, and a 24-raga library —
all synthesised live in the browser with the Web Audio API. No audio files, no backend.

## Run it

```bash
npm install
npm run dev      # local development (http://localhost:5173)
npm run build    # type-check + production build into docs/
npm run preview  # preview the production build
```

Pushing to GitHub: commit on `main`, then set **Settings → Pages → Deploy from branch →
`main` / `/docs`**. The production build is committed into `docs/` (no deploy branch, no CI).

## What's inside

| Area | Implementation |
| --- | --- |
| **Harmonium** (`components/Harmonium`) | Piano-layout keyboard, Sa → upper Sa (+ mandra Sa), komal/tivra raised keys, pointer hold/slide, computer keys `A W S E D F T G Y H U J K` (+`Z`), tonic (Sa = C…G) and octave (mandra/madhya/taar) controls, volume. Reed voice: detuned saw pair + harmonics through a tracking low-pass, soft attack/release (`engine/harmonium.ts`). |
| **Tanpura** (`engine/tanpura.ts`) | Persistent header toggle. Sa–Pa–Sa–Sa, or Sa–Ma–Sa–Sa for Pa-avoiding ragas. Plucked-string partial synthesis with a lookahead scheduler; volume control; retunes live when Sa changes. The homepage hero draws the drone's **live waveform** from an analyser node. |
| **24 ragas** (`data/ragas.ts`) | Yaman → Shuddha Kalyan in learning order. Each: thaat, jati, vadi/samvadi, āroha, avaroha, pakad, characteristic phrases, time, mood, level, intro, listening guidance, practice exercises. |
| **Lessons** (`pages/RagaDetail.tsx`) | Introduction card → interactive āroha/avaroha tiles (play asc/desc/both, slow/normal) → pakad & phrases (play, ×2 repeat, tempo) with an embedded harmonium → mood/time card → listening examples → practice exercises → 8-step checklist → mark complete. |
| **Ear training** (`pages/EarTraining.tsx`) | Level 1 listen-and-repeat (visible), Level 2 hidden notation, Level 3 recognise-the-phrase. Every key press is a tracked note event (swara, Hz, start, duration, sequence #, source); attempts are scored position-by-position (exact / right-note-wrong-octave / wrong / missing) with response time. Optional "guided next-note" highlight. |
| **Quiz** (`components/Quiz`) | Phrase-based identification (pakads, not just scales), four options, explanations, Beginner/Intermediate/Advanced modes + a 5-question daily challenge seeded by date. |
| **Daily ritual** | Today's raga rotates through the 24 in order, one per calendar day. Progress, streak (lenient — missed days never punish), explored/completed lists, 35-day practice calendar, all persisted in `localStorage`. |

## Musical conventions (honesty over false certainty)

Structures follow the widely taught Bhatkhande-based convention. Where schools differ, the
lesson states the choice, e.g.:

- **Khamaj / Desh / Miyan Ki Malhar** use both Ni forms (shuddha up, komal down; Khamaj and Desh āroha shapes differ as documented per raga).
- **Bihag** uses both Ma forms around Pa.
- **Bageshri** is taught in the Kafi form (āroha omits Re/Dha; avaroha sampurna with shuddha Dha) — komal-Dha renditions exist as a documented variant.
- **Pilu** is tune-based and flexible (both Ga/Dha/Ni colours); the Wikipedia/Bhatkhande core is taught and flagged.
- **Marwa vs Puriya**: identical notes (Pa varjya), distinguished by vadi (komal Re vs Ga) and chalan.
- **Ahir Bhairav**: shuddha Dha + komal Ni (the reverse of Bhairav thaat).
- Traditional time/mood associations are presented as tradition, not science.

**Tuning:** just-intonation ratios relative to your Sa (Sa 1/1, komal Re 16/15, shuddha Re 9/8,
komal Ga 6/5, shuddha Ga 5/4, shuddha Ma 4/3, tivra Ma 45/32, Pa 3/2, komal Dha 8/5,
shuddha Dha 5/3, komal Ni 9/5, shuddha Ni 15/8) — a first approximation kept in one table
(`engine/swaraMapping.ts`) so a more nuanced, context-shaped intonation model can slot in later.

## Architecture

```
src/
  engine/    audioEngine.ts · harmonium.ts · tanpura.ts · phrasePlayer.ts · swaraMapping.ts
  data/      ragas.ts (24) · phrases.ts (quiz/ear generation + scoring) · exercises.ts
  store/     progressStore.ts (Zustand + localStorage persistence)
  hooks/     useAudioEngine · useHarmonium · useTanpura · useProgress
  components/ Harmonium · Tanpura · SwarTiles · RagaCard · RagaPlayer · PakadPlayer · Quiz · Progress · Layout
  pages/     Home · RagaLibrary · RagaDetail · HarmoniumStudio · EarTraining · Progress
  types/     raga.ts
```

Audio starts only after a user gesture (click/keypress) — nothing autoplays.
State-based routing keeps the tanpura sounding while you move between pages.
Progress persists via `localStorage` key `ragam-store-v1`; the tanpura on/off
state intentionally does **not** persist, so reloads never surprise with sound.
