import { CalendarDays } from "lucide-react";
import type { News } from "@/lib/types";
import { dayMonth, formatDate } from "@/lib/site";
import { Badge } from "@/components/ui/badge";

export function NewsCard({ item, onOpen }: { item: News; onOpen?: (n: News) => void }) {
  return (
    <article
      className="card-lift group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-black/5 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
      onClick={() => onOpen?.(item)}
      data-testid={`news-card-${item.id}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <Badge className="absolute left-3 top-3 rounded-sm bg-bordeaux text-white">{item.category}</Badge>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-bordeaux">
          <CalendarDays className="size-3.5" /> {formatDate(item.date)}
        </p>
        <h3 className="mt-2 text-lg font-bold leading-snug text-ink" data-testid="news-card-title">{item.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-steel">{item.summary}</p>
      </div>
    </article>
  );
}

export function DateBadge({ iso, className }: { iso: string; className?: string }) {
  const { day, month } = dayMonth(iso);
  return (
    <div className={`flex w-16 shrink-0 flex-col items-center overflow-hidden rounded-md border border-black/10 bg-white text-center shadow-sm ${className ?? ""}`} data-testid="date-badge">
      <span className="w-full bg-bordeaux py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">{month}</span>
      <span className="font-heading py-1.5 text-2xl font-black italic text-ink">{day}</span>
    </div>
  );
}
