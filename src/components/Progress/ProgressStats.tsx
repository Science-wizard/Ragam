import { BookOpenCheck, Compass, Ear, Flame, HelpCircle } from 'lucide-react';
import { useProgressSummary } from '../../hooks/useProgress';

function pct(v: number | null): string {
  return v === null ? '—' : `${Math.round(v * 100)}%`;
}

export default function ProgressStats() {
  const s = useProgressSummary(35);
  const cards = [
    {
      icon: BookOpenCheck,
      label: 'Lessons completed',
      value: `${s.completedCount} / 24`,
      sub: 'ragas learned end to end',
    },
    {
      icon: Compass,
      label: 'Ragas explored',
      value: String(s.exploredCount),
      sub: 'of 24 opened at least once',
    },
    {
      icon: Flame,
      label: 'Practice streak',
      value: s.streak === 0 ? 'Start today' : `${s.streak} day${s.streak === 1 ? '' : 's'}`,
      sub: 'missed days never punish — just begin again',
    },
    {
      icon: HelpCircle,
      label: 'Quiz accuracy',
      value: pct(s.quizAccuracy),
      sub: `${s.totalQuizAttempts} answers given`,
    },
    {
      icon: Ear,
      label: 'Ear-training accuracy',
      value: pct(s.earAccuracy),
      sub: 'notes reproduced by ear',
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {cards.map((c) => (
        <div key={c.label} className="rounded-2xl border border-parchment bg-[#fffdf6] p-4 shadow-sm">
          <c.icon className="h-5 w-5 text-saffron-deep" aria-hidden />
          <p className="mt-2 font-serif text-2xl text-ink">{c.value}</p>
          <p className="text-sm font-medium text-ink">{c.label}</p>
          <p className="mt-0.5 text-xs leading-snug text-ink-soft">{c.sub}</p>
        </div>
      ))}
    </div>
  );
}
