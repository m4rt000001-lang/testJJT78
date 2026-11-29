import { Heart, HandHeart, Flame, Smile } from "lucide-react";
import { DataState, JoinBanner, PageHero, SectionHeading } from "@/components/Layout";
import { useList } from "@/lib/data";
import { IMAGES } from "@/lib/site";

const VALUES = [
  { icon: Heart, title: "Respect", text: "Du partenaire, du professeur, du tatami. Le salut ouvre et ferme chaque combat." },
  { icon: HandHeart, title: "Partage", text: "Les plus gradés transmettent aux plus jeunes : on progresse ensemble." },
  { icon: Flame, title: "Dépassement", text: "Repousser ses limites à chaque entraînement, en loisir comme en compétition." },
  { icon: Smile, title: "Convivialité", text: "Un club familial où l'on vient pour le sport et où l'on reste pour les gens." },
];

export default function Club() {
  const { data, isLoading, isError } = useList("teachers");
  const teachers = isError ? [] : data ?? [];
  return (
    <>
      <PageHero eyebrow="Depuis plus de 20 ans à Trappes" title="Le club" subtitle="Une histoire, des valeurs, un esprit d'équipe." image={IMAGES.group} />

      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Notre histoire" title="Né sur les tatamis de Trappes" />
          <div className="mt-6 space-y-4 text-steel" data-testid="club-history">
            <p>Le JJT78 est né de la passion d'une poignée de judokas trappistes, décidés à offrir aux enfants du quartier un lieu d'apprentissage exigeant et bienveillant.</p>
            <p>Au fil des saisons, le club s'est ouvert au Jiu-Jitsu Brésilien, attirant adolescents et adultes en quête d'un art martial moderne et technique. Aujourd'hui, judokas et pratiquants de JJB partagent les mêmes tapis et les mêmes valeurs.</p>
            <p>Réparti sur plusieurs dojos de Trappes, le club accueille chaque saison plus de 250 licenciés, du baby judo aux compétiteurs régionaux et nationaux.</p>
          </div>
        </div>
        <div className="relative">
          <img src={IMAGES.dojo} alt="Dojo du club" className="aspect-[4/3] w-full rounded-lg object-cover shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]" />
          <div className="absolute -bottom-6 -left-4 rounded-md bg-bordeaux px-6 py-4 text-white shadow-xl sm:-left-8">
            <div className="font-heading text-4xl font-black italic leading-none">250+</div>
            <div className="text-xs uppercase tracking-widest text-white/80">licenciés</div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <SectionHeading eyebrow="Ce qui nous unit" title="Nos valeurs" />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card-lift rounded-lg border border-black/5 bg-paper p-6" data-testid={`value-card-${title.toLowerCase()}`}>
                <div className="inline-flex size-12 items-center justify-center rounded-md bg-bordeaux text-white"><Icon className="size-6" /></div>
                <h3 className="display-title mt-5 text-xl">{title}</h3>
                <p className="mt-2 text-sm text-steel">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Ceintures noires & pédagogues" title="Notre équipe" />
        <div className="mt-10">
          <DataState loading={isLoading} empty={!isLoading && teachers.length === 0} label="L'équipe sera présentée prochainement." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" data-testid="teachers-grid">
            {teachers.map((t) => (
              <div key={t.id} className="card-lift group overflow-hidden rounded-lg bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)]" data-testid={`teacher-card-${t.id}`}>
                <div className="aspect-[4/5] overflow-hidden bg-ink">
                  <img src={t.photo} alt={t.name} loading="lazy" className="h-full w-full object-cover grayscale transition-[filter,transform] duration-500 group-hover:scale-105 group-hover:grayscale-0" />
                </div>
                <div className="border-t-4 border-bordeaux p-5">
                  <h3 className="text-lg font-bold text-ink" data-testid="teacher-name">{t.name}</h3>
                  <p className="text-sm font-semibold text-bordeaux">{t.discipline}</p>
                  <p className="mt-1 text-xs text-steel">{t.grade}</p>
                  {t.bio && <p className="mt-3 text-sm text-steel">{t.bio}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <JoinBanner />
    </>
  );
}
