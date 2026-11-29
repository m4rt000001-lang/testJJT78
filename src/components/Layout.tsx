import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Seigaiha } from "@/components/Seigaiha";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

export function PublicLayout() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main className="pt-[72px]">
        <Outlet />
      </main>
      <Footer />
      <Toaster richColors />
    </div>
  );
}

export function PageHero({ title, subtitle, image, eyebrow }: { title: string; subtitle?: string; image: string; eyebrow?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white" data-testid="page-hero">
      <img src={image} alt="" className="absolute inset-0 h-full w-full animate-slow-zoom object-cover object-center opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <Seigaiha className="text-bordeaux/30 [mask-image:linear-gradient(to_top,black,transparent_45%)]" />
      <div className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6 md:py-28">
        {eyebrow && <p className="tagline animate-fade-up !text-bordeaux-light">{eyebrow}</p>}
        <h1 className="display-title mt-3 animate-fade-up text-4xl sm:text-5xl md:text-6xl" data-testid="page-hero-title">{title}</h1>
        {subtitle && <p className="mt-4 max-w-xl animate-fade-up text-lg text-white/75 [animation-delay:120ms]">{subtitle}</p>}
        <div className="mt-6 h-1 w-20 bg-bordeaux" />
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, className, light }: { eyebrow?: string; title: string; className?: string; light?: boolean }) {
  return (
    <div className={className}>
      {eyebrow && <p className={cn("tagline", light && "!text-bordeaux-light")}>{eyebrow}</p>}
      <h2 className={cn("display-title mt-2 text-3xl md:text-4xl", light ? "text-white" : "text-ink")}>{title}</h2>
    </div>
  );
}

export function JoinBanner() {
  return (
    <section className="relative overflow-hidden bg-bordeaux text-white" data-testid="join-banner">
      <Seigaiha className="text-white/10 [&_circle[fill]]:fill-bordeaux [mask-image:linear-gradient(to_left,black,transparent_70%)]" />
      <div className="relative mx-auto flex max-w-[1400px] flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="display-title text-3xl md:text-5xl">Rejoignez le club</h2>
          <p className="mt-2 max-w-lg text-white/80">Venez découvrir nos disciplines et intégrer notre équipe. Le premier cours d'essai est offert.</p>
        </div>
        <Link to="/inscriptions" className="inline-flex items-center gap-2 self-start rounded-md bg-white px-6 py-3.5 text-sm font-bold text-bordeaux transition-[transform,background-color] duration-200 hover:bg-paper active:scale-[0.97] md:self-auto" data-testid="join-banner-button">
          S'inscrire maintenant <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}

// Skeleton / empty state for a data-dependent region — the page shell never depends on a fetch.
export function DataState({ loading, empty, label }: { loading: boolean; empty: boolean; label: string }) {
  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-testid="data-loading">
        {[0, 1, 2].map((i) => <div key={i} className="h-48 animate-pulse rounded-lg bg-black/5" />)}
      </div>
    );
  }
  if (empty) {
    return <p className="rounded-lg border border-dashed border-black/15 bg-white p-8 text-center text-steel" data-testid="data-empty">{label}</p>;
  }
  return null;
}
