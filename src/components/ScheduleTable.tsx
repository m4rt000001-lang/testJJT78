import { useMemo, useState, type ReactNode } from "react";
import { Clock, MapPin } from "lucide-react";
import { useList } from "@/lib/data";
import { DAYS, type Day } from "@/lib/types";
import { cn } from "@/lib/utils";

type DFilter = "all" | "judo" | "jjb";
const D_LABEL: Record<DFilter, string> = { all: "Toutes", judo: "Judo", jjb: "JJB" };

function Pill({ active, onClick, children, testid }: { active: boolean; onClick: () => void; children: ReactNode; testid: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testid}
      data-active={active}
      className={cn(
        "rounded-md px-4 py-2 text-sm font-semibold transition-[background-color,color,transform] duration-200 active:scale-95",
        active ? "bg-bordeaux text-white shadow-sm" : "bg-white text-anthracite ring-1 ring-black/10 hover:bg-black/5",
      )}
    >
      {children}
    </button>
  );
}

export default function ScheduleTable() {
  const { data, isLoading, isError } = useList("schedules");
  const [disc, setDisc] = useState<DFilter>("all");
  const [day, setDay] = useState<Day | "all">("all");

  const usedDays = useMemo(() => DAYS.filter((d) => (data ?? []).some((s) => s.day === d)), [data]);
  const rows = useMemo(
    () =>
      (isError ? [] : data ?? [])
        .filter((s) => (disc === "all" || s.discipline === disc) && (day === "all" || s.day === day))
        .sort((a, b) => DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || a.start.localeCompare(b.start)),
    [data, isError, disc, day],
  );

  return (
    <div data-testid="schedule-table">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(D_LABEL) as DFilter[]).map((d) => (
            <Pill key={d} active={disc === d} onClick={() => setDisc(d)} testid={`filter-discipline-${d}`}>{D_LABEL[d]}</Pill>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Pill active={day === "all"} onClick={() => setDay("all")} testid="filter-day-all">Tous les jours</Pill>
          {usedDays.map((d) => (
            <Pill key={d} active={day === d} onClick={() => setDay(d)} testid={`filter-day-${d.toLowerCase()}`}>{d.slice(0, 3)}.</Pill>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-lg border border-black/5 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
        <div className="hidden grid-cols-[140px_110px_1fr_160px_150px] bg-ink px-5 py-3 text-xs font-bold uppercase tracking-wider text-white/70 md:grid">
          <span>Jour</span><span>Discipline</span><span>Cours</span><span>Horaire</span><span>Lieu</span>
        </div>
        {isLoading && <div className="h-40 animate-pulse bg-black/5" />}
        {!isLoading && rows.length === 0 && (
          <p className="p-8 text-center text-steel" data-testid="schedule-empty">Aucun créneau pour ce filtre.</p>
        )}
        {rows.map((s) => (
          <div key={s.id} data-testid={`schedule-row-${s.id}`}
            className="grid grid-cols-2 gap-2 border-b border-black/5 px-5 py-4 text-sm transition-colors last:border-0 hover:bg-paper md:grid-cols-[140px_110px_1fr_160px_150px] md:items-center">
            <span className="font-bold text-ink">{s.day}</span>
            <span>
              <span className={cn("inline-block rounded-sm px-2 py-0.5 text-xs font-bold uppercase", s.discipline === "judo" ? "bg-ink text-white" : "bg-bordeaux text-white")}>
                {s.discipline === "judo" ? "Judo" : "JJB"}
              </span>
            </span>
            <span className="col-span-2 font-medium text-anthracite md:col-span-1" data-testid="schedule-row-level">{s.level}</span>
            <span className="flex items-center gap-1.5 font-semibold text-ink"><Clock className="size-3.5 text-bordeaux" />{s.start} – {s.end}</span>
            <span className="flex items-center gap-1.5 text-steel"><MapPin className="size-3.5" />{s.location}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
