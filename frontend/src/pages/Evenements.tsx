import { MapPin, MessageCircle } from "lucide-react";
import { DataState, PageHero } from "@/components/Layout";
import { DateBadge } from "@/components/Cards";
import { Badge } from "@/components/ui/badge";
import { useUpcomingEvents } from "@/lib/data";
import { IMAGES, formatDate, whatsappUrl } from "@/lib/site";

export default function Evenements() {
  const { data, isLoading, isError } = useUpcomingEvents();
  const items = isError ? [] : data ?? [];
  return (
    <>
      <PageHero eyebrow="Calendrier" title="Événements & Stages" subtitle="Stages, compétitions et temps forts à venir." image={IMAGES.nogi} />
      <section className="mx-auto max-w-[1000px] px-4 py-16 sm:px-6">
        <DataState loading={isLoading} empty={!isLoading && items.length === 0} label="Aucun événement à venir pour le moment." />
        <ol className="relative space-y-6 before:absolute before:bottom-4 before:left-8 before:top-4 before:w-px before:bg-bordeaux/30" data-testid="events-list">
          {items.map((e) => (
            <li key={e.id} className="relative flex gap-5" data-testid={`event-item-${e.id}`}>
              <DateBadge iso={e.date} className="relative z-10" />
              <div className="card-lift flex-1 rounded-lg border border-black/5 bg-white p-5 shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="rounded-sm bg-ink text-white">{e.kind}</Badge>
                  <span className="text-xs text-steel">{formatDate(e.date)}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-ink" data-testid="event-title">{e.title}</h3>
                <p className="mt-1 flex items-center gap-1 text-sm font-medium text-bordeaux"><MapPin className="size-4" />{e.location}</p>
                <p className="mt-2 text-sm text-steel">{e.description}</p>
                <a href={whatsappUrl(`Bonjour JJT78, je souhaite m'inscrire à : ${e.title} (${formatDate(e.date)}).`)} target="_blank" rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-bordeaux hover:underline" data-testid={`event-register-${e.id}`}>
                  <MessageCircle className="size-4" /> S'inscrire via WhatsApp
                </a>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
