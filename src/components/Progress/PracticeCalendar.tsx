import { CalendarDays } from 'lucide-react';
import { useRagamStore } from '../../store/progressStore';
import { useProgressSummary } from '../../hooks/useProgress';

/**
 * Practice calendar (README §9): the last five weeks, one cell per day
 * labelled with that day's raga. Filled cells = days you practised.
 * Clicking a day opens that day's raga lesson.
 */
export default function PracticeCalendar() {
  const navigate = useRagamStore((s) => s.navigate);
  const { calendar } = useProgressSummary(35);

  return (
    <div className="rounded-2xl border border-parchment bg-[#fffdf6] p-5 shadow-sm">
      <h3 className="flex items-center gap-2 font-serif text-lg text-ink">
        <CalendarDays className="h-5 w-5 text-saffron-deep" aria-hidden />
        Your practice days
      </h3>
      <p className="mt-1 text-sm text-ink-soft">
        Each day carries its own raga. Gold = you practised; tap a day to revisit its lesson.
      </p>
      <div className="mt-4 grid grid-cols-7 gap-1.5" role="list" aria-label="Practice calendar, last 35 days">
        {calendar.map((day) => (
          <button
            key={day.dateKey}
            type="button"
            role="listitem"
            onClick={() => navigate({ name: 'raga', ragaId: day.ragaId })}
            aria-label={`${day.date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} — Raga ${day.ragaName}${day.practiced ? ', practised' : ''}${day.isToday ? ', today' : ''}`}
            title={`${day.date.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })} · ${day.ragaName}`}
            className={`flex aspect-square flex-col items-center justify-center rounded-lg border text-center transition-all hover:scale-[1.04] ${
              day.practiced
                ? 'border-saffron bg-saffron text-white'
                : 'border-parchment bg-paper/60 text-ink-soft hover:border-gold'
            } ${day.isToday ? 'ring-2 ring-midnight ring-offset-1 ring-offset-ivory' : ''}`}
          >
            <span className="text-[10px] font-semibold uppercase">
              {day.date.toLocaleDateString(undefined, { weekday: 'narrow' })}
            </span>
            <span className="font-serif text-base leading-none">{day.date.getDate()}</span>
            <span className={`mt-0.5 max-w-full truncate px-0.5 text-[9px] ${day.practiced ? 'text-white/90' : ''}`}>
              {day.ragaName.split(' ')[0]}
            </span>
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-4 text-xs text-ink-soft">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded bg-saffron" aria-hidden /> Practised
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded border-2 border-midnight bg-paper" aria-hidden /> Today
        </span>
      </div>
    </div>
  );
}
