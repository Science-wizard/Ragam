import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight, BookOpen, CheckCircle2, Compass, Ear, Flame, Heart,
  Piano, Play, Sparkles, Square, Sun,
} from 'lucide-react';
import { dateKey } from '../data/ragas';
import { getTodaysRaga } from '../data/exercises';
import { RAGAS } from '../data/ragas';
import { playPhrase, stopPhrasePlayback } from '../engine/phrasePlayer';
import { audioEngine } from '../engine/audioEngine';
import { useTonic } from '../hooks/useAudioEngine';
import { useRagamStore } from '../store/progressStore';
import { useProgressSummary } from '../hooks/useProgress';
import RagaCard from '../components/RagaCard/RagaCard';
import TanpuraControls from '../components/Tanpura/TanpuraControls';
import ProgressStats from '../components/Progress/ProgressStats';
import { swaraSymbol } from '../engine/swaraMapping';

const EMPTY_STEPS: string[] = [];

import { LESSON_STEPS } from '../data/exercises';

function WaveformArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let raf = 0;
    const draw = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { width, height } = canvas;
          ctx.clearRect(0, 0, width, height);
          const analyser = audioEngine.getAnalyser();
          const mid = height / 2;
          if (analyser) {
            const data = new Uint8Array(analyser.fftSize);
            analyser.getByteTimeDomainData(data);
            ctx.beginPath();
            const step = Math.max(1, Math.floor(data.length / width));
            for (let x = 0; x < width; x += 2) {
              const v = data[x * step] / 128 - 1;
              const y = mid + v * mid * 0.85;
              if (x === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = 'rgba(216,196,154,0.9)';
            ctx.lineWidth = 1.6;
            ctx.stroke();
          } else {
            // idle decorative tuning rings (no audio claimed)
            for (let i = 0; i < 5; i++) {
              ctx.beginPath();
              ctx.arc(width / 2, mid, 18 + i * 22, 0, Math.PI * 2);
              ctx.strokeStyle = `rgba(216,196,154,${0.28 - i * 0.045})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
            ctx.beginPath();
            ctx.moveTo(0, mid);
            ctx.lineTo(width, mid);
            ctx.strokeStyle = 'rgba(216,196,154,0.35)';
            ctx.stroke();
          }
          // saffron accent ticks
          ctx.fillStyle = 'rgba(201,123,45,0.8)';
          for (let i = 1; i < 8; i++) {
            const x = (width / 8) * i;
            ctx.fillRect(x, mid - 5, 1.5, 10);
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={640}
      height={180}
      className="h-36 w-full sm:h-44"
      role="img"
      aria-label="Decorative tuning rings; when the tanpura plays, this shows its live waveform"
    />
  );
}

export default function Home() {
  const today = getTodaysRaga();
  const { tonic } = useTonic();
  const octaveShift = useRagamStore((s) => s.octaveShift);
  const navigate = useRagamStore((s) => s.navigate);
  const lessonSteps = useRagamStore((s) => s.lessonSteps[today.id] ?? EMPTY_STEPS);
  const isComplete = useRagamStore((s) => Boolean(s.completedLessons[today.id]));
  const summary = useProgressSummary(35);
  const tanpuraOn = useRagamStore((s) => s.tanpuraOn);
  const [listening, setListening] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const stopListening = useCallback(() => {
    stopPhrasePlayback();
    setListening(false);
    setActiveIdx(null);
  }, []);

  useEffect(() => () => stopListening(), [stopListening]);

  const listenToToday = () => {
    if (listening) {
      stopListening();
      return;
    }
    const seq = [...today.aroha, ...today.avaroha.slice(1)];
    setListening(true);
    playPhrase(seq, {
      tonicHz: tonic.hz,
      octaveShift,
      tempo: 'normal',
      onNote: (i) => setActiveIdx(i),
      onDone: () => {
        setListening(false);
        setActiveIdx(null);
      },
    });
  };

  const todayKeyStr = dateKey(new Date());
  void todayKeyStr;

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* ── Hero: today's raga ─────────────────────────────── */}
      <section aria-labelledby="today-heading" className="pt-8 sm:pt-12">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-saffron-deep">
          <Sun className="h-4 w-4" aria-hidden /> {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        <div className="mt-4 overflow-hidden rounded-3xl bg-midnight shadow-xl">
          <div className="grid lg:grid-cols-[1.15fr_1fr]">
            <div className="p-7 text-white sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-soft">
                Today's raga · #{today.order} of 24
              </p>
              <h1 id="today-heading" className="mt-3 font-serif text-5xl font-light leading-none sm:text-6xl">
                {today.name}
              </h1>
              <p className="mt-2 font-hindi text-xl text-gold-soft">{today.hindiName}</p>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/85">
                {today.introduction}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                  <Heart className="h-3.5 w-3.5 text-gold-soft" aria-hidden /> {today.mood}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-gold-soft" aria-hidden /> {today.time}
                </span>
                {isComplete && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1.5 text-emerald-100">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Lesson complete
                  </span>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-1" aria-label={`Raga ${today.name} ascent and descent`}>
                {[...today.aroha, ...today.avaroha.slice(1)].map((s, i) => (
                  <span
                    key={i}
                    className={`rounded-md px-2 py-1 font-serif text-sm transition-all ${
                      activeIdx === i ? 'scale-110 bg-saffron text-white' : 'bg-white/10 text-white/85'
                    }`}
                    aria-hidden
                  >
                    {swaraSymbol(s)}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={listenToToday}
                  aria-pressed={listening}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow transition-colors ${listening ? 'bg-maroon' : 'bg-saffron hover:bg-saffron-deep'}`}
                >
                  {listening ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  {listening ? 'Stop listening' : 'Listen to the raga'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ name: 'raga', ragaId: today.id })}
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <BookOpen className="h-4 w-4" aria-hidden /> Start today's lesson <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-end border-t border-white/10 bg-indigo-deep/40 p-6 sm:p-8 lg:border-l lg:border-t-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                {tanpuraOn ? 'Your tanpura is sounding' : 'Start your tanpura — a gentle drone'}
              </p>
              <WaveformArt />
              <p className="mt-1 text-center text-xs text-white/60">
                When the drone plays, you see its true waveform here.
              </p>
              <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white/8 px-2 py-3">
                  <dt className="text-[10px] uppercase tracking-wide text-white/60">Streak</dt>
                  <dd className="mt-1 flex items-center justify-center gap-1 font-serif text-lg text-white">
                    <Flame className="h-4 w-4 text-saffron" aria-hidden />{summary.streak}
                  </dd>
                </div>
                <div className="rounded-xl bg-white/8 px-2 py-3">
                  <dt className="text-[10px] uppercase tracking-wide text-white/60">Learned</dt>
                  <dd className="mt-1 font-serif text-lg text-white">{summary.completedCount}/24</dd>
                </div>
                <div className="rounded-xl bg-white/8 px-2 py-3">
                  <dt className="text-[10px] uppercase tracking-wide text-white/60">Explored</dt>
                  <dd className="mt-1 font-serif text-lg text-white">{summary.exploredCount}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <TanpuraControls />
        </div>
      </section>

      {/* ── Daily learning section ─────────────────────────── */}
      <section aria-labelledby="daily-lesson-heading" className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="daily-lesson-heading" className="font-serif text-3xl text-ink">Today's lesson</h2>
            <p className="mt-1 text-sm text-ink-soft">About 10–15 minutes · listen first, play second, listen again.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ name: 'raga', ragaId: today.id })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-deep hover:text-saffron"
          >
            Open the full lesson <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <ol className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {LESSON_STEPS.map((step, i) => {
            const done = lessonSteps.includes(step.id) || (isComplete && i < LESSON_STEPS.length);
            return (
              <li
                key={step.id}
                className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 ${
                  done ? 'border-emerald-200 bg-emerald-50/70' : 'border-parchment bg-[#fffdf6]'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    done ? 'bg-emerald-600 text-white' : 'bg-paper text-ink-soft'
                  }`}
                  aria-hidden
                >
                  {done ? '✓' : i + 1}
                </span>
                <span className="text-sm font-medium leading-snug text-ink">{step.label}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-2 text-xs text-ink-soft">
          Steps tick themselves off inside the lesson as you listen and play. Progress saves automatically on this device.
        </p>
      </section>

      {/* ── Practice section ───────────────────────────────── */}
      <section aria-labelledby="practice-heading" className="mt-14">
        <h2 id="practice-heading" className="font-serif text-3xl text-ink">Practice, whenever you like</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Piano,
              title: 'Harmonium studio',
              text: 'A playable harmonium at your Sa. Change tonic and octave, hold notes, find your voice on the keys.',
              action: () => navigate({ name: 'harmonium' }),
              cta: 'Open the studio',
            },
            {
              icon: Ear,
              title: 'Ear training',
              text: 'Listen and repeat, then listen with the notation hidden, then recognise the phrase. Your ear grows first here.',
              action: () => navigate({ name: 'ear-training' }),
              cta: 'Train your ear',
            },
            {
              icon: Compass,
              title: 'Raga library',
              text: 'All 24 ragas in learning order — from Yaman\'s evening lift to Shuddha Kalyan\'s calm close.',
              action: () => navigate({ name: 'library' }),
              cta: 'Browse the library',
            },
          ].map((c) => (
            <div key={c.title} className="flex flex-col rounded-2xl border border-parchment bg-[#fffdf6] p-6 shadow-sm">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-paper text-saffron-deep">
                <c.icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-3 font-serif text-xl text-ink">{c.title}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-soft">{c.text}</p>
              <button
                type="button"
                onClick={c.action}
                className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-saffron-deep hover:text-saffron"
              >
                {c.cta} <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── Raga collection ────────────────────────────────── */}
      <section aria-labelledby="collection-heading" className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="collection-heading" className="font-serif text-3xl text-ink">The 24 ragas</h2>
            <p className="mt-1 text-sm text-ink-soft">A progressive path: pentatonic calm first, colour and gravity later.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate({ name: 'library' })}
            className="text-sm font-semibold text-saffron-deep hover:text-saffron"
          >
            Search & filter in the library →
          </button>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RAGAS.map((raga) => (
            <RagaCard key={raga.id} raga={raga} />
          ))}
        </div>
      </section>

      {/* ── Progress section ───────────────────────────────── */}
      <section aria-labelledby="progress-heading" className="mt-14 pb-4">
        <h2 id="progress-heading" className="font-serif text-3xl text-ink">Your musical journey</h2>
        <p className="mt-1 text-sm text-ink-soft">Progress is audible: notes you can hear are notes you own. Full calendar lives in Progress.</p>
        <div className="mt-5">
          <ProgressStats />
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-parchment bg-paper/60 px-5 py-4">
          <p className="text-sm font-medium text-ink">Your last 7 days:</p>
          <div className="flex gap-1.5" aria-label="Last seven days practiced">
            {summary.last7Days.map((done, i) => (
              <span
                key={i}
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${done ? 'bg-saffron text-white' : 'bg-ivory text-ink-soft'}`}
                aria-hidden
              >
                {done ? '✓' : '·'}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate({ name: 'progress' })}
            className="ml-auto text-sm font-semibold text-saffron-deep hover:text-saffron"
          >
            See calendar & history →
          </button>
        </div>
      </section>
    </main>
  );
}
