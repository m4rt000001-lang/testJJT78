import { useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { DataState, PageHero } from "@/components/Layout";
import { useList } from "@/lib/data";
import { IMAGES } from "@/lib/site";
import type { PhotoCategory } from "@/lib/types";
import { cn } from "@/lib/utils";

const FILTERS: { id: "all" | PhotoCategory; label: string }[] = [
  { id: "all", label: "Tous" }, { id: "judo", label: "Judo" }, { id: "jjb", label: "JJB" }, { id: "evenements", label: "Événements" },
];

export default function Galerie() {
  const { data, isLoading, isError } = useList("gallery");
  const [filter, setFilter] = useState<"all" | PhotoCategory>("all");
  const [idx, setIdx] = useState<number | null>(null);
  const photos = (isError ? [] : data ?? []).filter((p) => filter === "all" || p.category === filter);
  const current = idx !== null ? photos[idx] : undefined;
  const step = (d: number) => setIdx((i) => (i === null ? i : (i + d + photos.length) % photos.length));

  return (
    <>
      <PageHero eyebrow="Nos moments en images" title="Galerie" image={IMAGES.openMat} />
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6">
        <div className="flex flex-wrap gap-2" data-testid="gallery-filters">
          {FILTERS.map((f) => (
            <button key={f.id} type="button" onClick={() => setFilter(f.id)} data-testid={`gallery-filter-${f.id}`} data-active={filter === f.id}
              className={cn("rounded-md px-4 py-2 text-sm font-semibold transition-[background-color,color,transform] duration-200 active:scale-95",
                filter === f.id ? "bg-bordeaux text-white" : "bg-white text-anthracite ring-1 ring-black/10 hover:bg-black/5")}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="mt-8">
          <DataState loading={isLoading} empty={!isLoading && photos.length === 0} label="Aucune photo dans cette catégorie." />
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3" data-testid="gallery-grid">
            {photos.map((p, i) => (
              <button key={p.id} type="button" onClick={() => setIdx(i)} data-testid={`gallery-photo-${p.id}`}
                className="group relative mb-4 block w-full overflow-hidden rounded-lg bg-ink">
                <img src={p.url} alt={p.caption} loading="lazy" className={cn("w-full object-cover transition-transform duration-700 group-hover:scale-105", i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]")} />
                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink/85 via-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-sm font-semibold text-white">{p.caption}</span>
                  <ZoomIn className="size-5 text-white" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!current} onOpenChange={(o) => !o && setIdx(null)}>
        <DialogContent className="max-w-5xl border-white/10 bg-ink p-2 text-white sm:max-w-5xl" data-testid="gallery-lightbox">
          {current && (
            <div className="relative">
              <img src={current.url} alt={current.caption} className="max-h-[78vh] w-full rounded object-contain" />
              <DialogTitle className="px-2 py-3 text-base font-semibold text-white">{current.caption}</DialogTitle>
              {photos.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 hover:bg-bordeaux" data-testid="lightbox-prev" aria-label="Précédente"><ChevronLeft className="size-5" /></button>
                  <button type="button" onClick={() => step(1)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 hover:bg-bordeaux" data-testid="lightbox-next" aria-label="Suivante"><ChevronRight className="size-5" /></button>
                </>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
