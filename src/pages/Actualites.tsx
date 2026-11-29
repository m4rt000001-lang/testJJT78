import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { DataState, PageHero } from "@/components/Layout";
import { NewsCard } from "@/components/Cards";
import { useList } from "@/lib/data";
import { formatDate, IMAGES } from "@/lib/site";
import type { News } from "@/lib/types";

export function NewsDialog({ item, onClose }: { item: News | null; onClose: () => void }) {
  return (
    <Dialog open={!!item} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl overflow-hidden p-0" data-testid="news-dialog">
        {item && (
          <>
            <img src={item.image} alt={item.title} className="aspect-[16/8] w-full object-cover" />
            <div className="space-y-3 p-6">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-bordeaux"><CalendarDays className="size-3.5" />{formatDate(item.date)} · {item.category}</p>
              <DialogTitle className="display-title text-2xl">{item.title}</DialogTitle>
              <DialogDescription className="text-base font-medium text-anthracite">{item.summary}</DialogDescription>
              <p className="whitespace-pre-line text-steel">{item.content}</p>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default function Actualites() {
  const { data, isLoading, isError } = useList("news");
  const [open, setOpen] = useState<News | null>(null);
  const items = isError ? [] : data ?? [];
  return (
    <>
      <PageHero eyebrow="JJT78" title="Actualités" subtitle="Suivez la vie du club : résultats, stages, passages de grades et temps forts." image={IMAGES.nogi} />
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6">
        <DataState loading={isLoading} empty={!isLoading && items.length === 0} label="Aucune actualité pour le moment." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-testid="news-grid">
          {items.map((n) => <NewsCard key={n.id} item={n} onOpen={setOpen} />)}
        </div>
      </section>
      <NewsDialog item={open} onClose={() => setOpen(null)} />
    </>
  );
}
