import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Trophy, CalendarDays } from "lucide-react";
import { Seigaiha } from "@/components/Seigaiha";
import { DataState, JoinBanner, SectionHeading } from "@/components/Layout";
import { NewsCard } from "@/components/Cards";
import { NewsDialog } from "@/pages/Actualites";
import { useList } from "@/lib/data";
import { IMAGES } from "@/lib/site";
import type { News } from "@/lib/types";

const PILLARS = [
  { id: "judo", title: "Judo", text: "Tradition, rigueur et dépassement de soi. Du baby judo aux compétiteurs.", img: IMAGES.judo, to: "/disciplines/judo", tag: "La voie de la souplesse" },
  { id: "jjb", title: "JJB", text: "Technique, stratégie et performance au sol. Cours Gi et No-Gi.", img: IMAGES.jjb, to: "/disciplines/jjb", tag: "L'art du combat au sol" },
  { id: "tous", title: "Pour tous", text: "Débutants, enfants, adultes, compétiteurs : chacun trouve sa place.", img: IMAGES.group, to: "/horaires", tag: "Dès 4 ans" },
];

const STATS = [
  { icon: Users, value: "250+", label: "licenciés" },
  { icon: Trophy, value: "40+", label: "médailles / saison" },
  { icon: CalendarDays, value: "14", label: "cours / semaine" },
];

export default function Home() {
  const { data, isLoading, isError } = useList("news");
  const [open, setOpen] = useState<News | null>(null);
  const latest = isError ? [] : (data ?? []).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white" data-testid="home-hero">
        <img src={IMAGES.hero} alt="Combat de JJB" className="absolute inset-0 h-full w-full animate-slow-zoom object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
        <Seigaiha className="text-bordeaux/35 [mask-image:linear-gradient(to_top,black,transparent_40%)]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-72px)] max-w-[1400px] items-center px-4 py-20 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="tagline animate-fade-up !text-bordeaux-light">Apprendre · Progresser · Partager</p>
            <h1 className="display-title mt-5 animate-fade-up text-5xl sm:text-6xl lg:text-7xl xl:text-8xl [animation-delay:80ms]" data-testid="home-hero-title">
              JJT78<br />
              <span className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl">Plus qu'un club,</span><br />
              <span className="text-3xl text-bordeaux-light sm:text-4xl lg:text-5xl xl:text-6xl">une famille.</span>
            </h1>
            <p className="mt-6 max-w-lg animate-fade-up text-lg text-white/75 [animation-delay:160ms]">
              Club de Judo et de Jiu-Jitsu Brésilien à Trappes, dans les Yvelines. Des tatamis ouverts à tous, des enfants aux compétiteurs.
            </p>
            <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:240ms]">
              <Link to="/inscriptions" className="btn-bordeaux !px-7 !py-3.5" data-testid="hero-join-button">Rejoindre le club <ArrowRight className="size-4" /></Link>
              <Link to="/le-club" className="btn-ghost-light !px-7 !py-3.5" data-testid="hero-discover-button">Découvrir le club</Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-3">
              {STATS.map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md">
                  <Icon className="size-5 text-bordeaux-light" />
                  <div><div className="font-heading text-xl font-black italic leading-none">{value}</div><div className="text-xs text-white/60">{label}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="relative z-10 mx-auto -mt-16 max-w-[1400px] px-4 sm:px-6">
        <div className="grid gap-5 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Link key={p.id} to={p.to} data-testid={`pillar-card-${p.id}`}
              className="card-lift group overflow-hidden rounded-lg bg-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]"
              style={{ animationDelay: `${i * 90}ms` }}>
              <div className="relative h-40 overflow-hidden bg-ink">
                <img src={p.img} alt={p.title} className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 to-transparent" />
                <h3 className="display-title absolute bottom-3 left-5 text-3xl text-white">{p.title}</h3>
              </div>
              <div className="p-5">
                <p className="tagline !text-[11px]">{p.tag}</p>
                <p className="mt-2 text-sm text-steel">{p.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-bordeaux transition-[gap] duration-200 group-hover:gap-2">En savoir plus <ArrowRight className="size-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest news */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="La vie du club" title="Actualités" />
          <Link to="/actualites" className="inline-flex items-center gap-1 text-sm font-semibold text-bordeaux hover:underline" data-testid="home-all-news-link">Voir toutes les actualités <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-8">
          <DataState loading={isLoading} empty={!isLoading && latest.length === 0} label="Les actualités arrivent bientôt." />
          <div className="grid gap-6 md:grid-cols-3" data-testid="home-latest-news">
            {latest.map((n) => <NewsCard key={n.id} item={n} onOpen={setOpen} />)}
          </div>
        </div>
      </section>

      <JoinBanner />
      <NewsDialog item={open} onClose={() => setOpen(null)} />
    </>
  );
}
