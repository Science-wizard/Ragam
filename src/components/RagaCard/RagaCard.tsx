import { CheckCircle2, Clock, Heart, Signal } from 'lucide-react';
import { useRagamStore } from '../../store/progressStore';
import { swaraSymbol } from '../../engine/swaraMapping';
import { DIFFICULTY_LABEL, type Raga } from '../../types/raga';

export default function RagaCard({ raga }: { raga: Raga }) {
  const navigate = useRagamStore((s) => s.navigate);
  const completed = useRagamStore((s) => Boolean(s.completedLessons[raga.id]));
  const explored = useRagamStore((s) => Boolean(s.exploredRagas[raga.id]));

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-parchment bg-[#fffdf6] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
    >
      <div
        className="h-2"
        style={{ background: `linear-gradient(90deg, ${raga.hue}, #d8c49a)` }}
        aria-hidden
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-saffron-deep">
              Raga {raga.order} · {raga.thaat}
            </p>
            <h3 className="mt-1 font-serif text-2xl leading-tight text-ink">
              {raga.name}{' '}
              <span className="font-hindi text-base text-ink-soft">{raga.hindiName}</span>
            </h3>
          </div>
          {completed ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-[11px] font-semibold text-emerald-800">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Done
            </span>
          ) : explored ? (
            <span className="rounded-full bg-paper px-2 py-1 text-[11px] font-semibold text-ink-soft">
              Explored
            </span>
          ) : null}
        </div>

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
          {raga.introduction}
        </p>

        <dl className="mt-4 space-y-1.5 text-[13px] text-ink-soft">
          <div className="flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5 text-maroon" aria-hidden />
            <span>{raga.mood}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-indigo-soft" aria-hidden />
            <span>{raga.time}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Signal className="h-3.5 w-3.5 text-saffron-deep" aria-hidden />
            <span>
              {DIFFICULTY_LABEL[raga.difficulty]} · Vadi {swaraSymbol(raga.vadi)}
            </span>
          </div>
        </dl>

        <div className="mt-4 flex flex-wrap gap-1" aria-hidden>
          {raga.aroha.map((s, i) => (
            <span
              key={i}
              className="rounded bg-paper px-1.5 py-0.5 font-serif text-xs text-ink"
            >
              {swaraSymbol(s)}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate({ name: 'raga', ragaId: raga.id })}
          className="mt-5 inline-flex items-center justify-center rounded-full bg-midnight px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-deep"
          aria-label={`Open lesson: Raga ${raga.name}`}
        >
          Open lesson
        </button>
      </div>
    </article>
  );
}
