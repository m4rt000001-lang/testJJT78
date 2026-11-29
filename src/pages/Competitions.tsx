import { Medal, MapPin, CalendarDays } from "lucide-react";
import { DataState, PageHero } from "@/components/Layout";
import { useList } from "@/lib/data";
import { formatDate, IMAGES } from "@/lib/site";

const MEDALS = [
  { key: "gold", label: "Or", cls: "bg-[#FEF3C7] text-[#78350F] ring-[#D4AF37]" },
  { key: "silver", label: "Argent", cls: "bg-slate-100 text-slate-700 ring-slate-300" },
  { key: "bronze", label: "Bronze", cls: "bg-orange-100 text-orange-900 ring-orange-300" },
] as const;

export default function Competitions() {
  const { data, isLoading, isError } = useList("competitions");
  const items = isError ? [] : data ?? [];
  const totals = MEDALS.map((m) => items.reduce((s, c) => s + c[m.key], 0));
  return (
    <>
      <PageHero eyebrow="Nos résultats, nos athlètes" title="Compétitions" subtitle="Les dernières performances des combattants du JJT78." image={IMAGES.hero} />
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-3" data-testid="medal-totals">
          {MEDALS.map((m, i) => (
            <div key={m.key} className="flex items-center gap-4 rounded-lg bg-ink p-5 text-white">
              <span className={`inline-flex size-12 items-center justify-center rounded-full ring-2 ${m.cls}`}><Medal className="size-6" /></span>
              <div><div className="font-heading text-3xl font-black italic leading-none" data-testid={`medal-total-${m.key}`}>{totals[i]}</div><div className="text-xs uppercase tracking-widest text-white/60">Médailles d'{m.label.toLowerCase()}</div></div>
            </div>
          ))}
        </div>

        <h2 className="display-title mt-14 text-3xl">Nos derniers résultats</h2>
        <div className="mt-6 space-y-4">
          <DataState loading={isLoading} empty={!isLoading && items.length === 0} label="Aucun résultat publié." />
          {items.map((c) => (
            <article key={c.id} className="card-lift grid gap-5 rounded-lg border border-black/5 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)] md:grid-cols-[1fr_auto]" data-testid={`competition-card-${c.id}`}>
              <div>
                <h3 className="text-xl font-bold text-ink" data-testid="competition-name">{c.name}</h3>
                <p className="mt-1 flex flex-wrap gap-4 text-sm text-steel">
                  <span className="flex items-center gap-1"><CalendarDays className="size-4 text-bordeaux" />{formatDate(c.date)}</span>
                  {c.location && <span className="flex items-center gap-1"><MapPin className="size-4 text-bordeaux" />{c.location}</span>}
                </p>
                {c.podiums.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.podiums.map((p) => <li key={p} className="rounded-sm bg-paper px-2.5 py-1 text-xs font-medium text-anthracite ring-1 ring-black/5">{p}</li>)}
                  </ul>
                )}
              </div>
              <div className="flex items-start gap-2">
                {MEDALS.map((m) => (
                  <div key={m.key} className={`flex min-w-16 flex-col items-center rounded-md px-3 py-2 ring-1 ${m.cls}`}>
                    <span className="font-heading text-2xl font-black italic">{c[m.key]}</span>
                    <span className="text-[10px] font-bold uppercase">{m.label}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
