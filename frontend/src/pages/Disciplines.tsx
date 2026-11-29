import { Link } from "react-router-dom";
import { ArrowRight, Check, ShieldCheck, Dumbbell, Users, Sparkles } from "lucide-react";
import { JoinBanner, PageHero, SectionHeading } from "@/components/Layout";
import { IMAGES } from "@/lib/site";

const ROWS: [string, string, string][] = [
  ["Origine", "Japon, fin du XIXe siècle (Jigoro Kano)", "Brésil, XXe siècle (famille Gracie)"],
  ["Principe", "Projections debout et contrôle au sol", "Combat au sol, clés et étranglements"],
  ["Tenue", "Judogi blanc ou bleu", "Kimono (Gi) ou tenue No-Gi"],
  ["Grades", "Ceintures de couleur jusqu'au Dan", "Blanche, bleue, violette, marron, noire"],
  ["Âge", "Dès 4 ans (baby judo)", "Dès 8 ans (JJB Kids)"],
  ["Compétition", "Sport olympique, FFJDA", "Fédérations IBJJF / CFJJB"],
];

const BENEFITS = [
  { icon: ShieldCheck, title: "Confiance en soi", text: "Savoir chuter, se relever et faire face." },
  { icon: Dumbbell, title: "Condition physique", text: "Force, souplesse, cardio et coordination." },
  { icon: Users, title: "Esprit d'équipe", text: "On progresse grâce à ses partenaires." },
  { icon: Sparkles, title: "Bien-être", text: "Évacuer le stress et se recentrer." },
];

const CARDS = [
  { id: "judo", title: "Judo", img: IMAGES.judo, sub: "Un art martial traditionnel pour se dépasser.", points: ["Techniques variées", "Compétitions", "Valeurs éducatives"] },
  { id: "jjb", title: "Jiu-Jitsu Brésilien", img: IMAGES.jjb, sub: "Un art de combat moderne pour progresser.", points: ["Combat au sol", "Self-défense", "Tous niveaux"] },
];

export default function Disciplines() {
  return (
    <>
      <PageHero eyebrow="Judo & JJB" title="Nos disciplines" subtitle="Deux arts, une même passion." image={IMAGES.stance} />

      <section className="mx-auto grid max-w-[1400px] gap-6 px-4 py-20 sm:px-6 md:grid-cols-2">
        {CARDS.map((c) => (
          <div key={c.id} className="card-lift group overflow-hidden rounded-lg bg-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]" data-testid={`discipline-card-${c.id}`}>
            <div className="relative h-64 overflow-hidden bg-ink">
              <img src={c.img} alt={c.title} className="h-full w-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
              <h2 className="display-title absolute bottom-5 left-6 text-4xl text-white">{c.title}</h2>
            </div>
            <div className="p-6">
              <p className="font-medium text-anthracite">{c.sub}</p>
              <ul className="mt-4 space-y-2">
                {c.points.map((p) => <li key={p} className="flex items-center gap-2 text-sm text-steel"><Check className="size-4 text-bordeaux" />{p}</li>)}
              </ul>
              <Link to={`/disciplines/${c.id}`} className="btn-bordeaux mt-6" data-testid={`discipline-more-${c.id}`}>En savoir plus <ArrowRight className="size-4" /></Link>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
          <SectionHeading eyebrow="Comparatif" title="Judo ou JJB ?" />
          <div className="mt-8 overflow-hidden rounded-lg border border-black/10" data-testid="discipline-comparison">
            <div className="grid grid-cols-[1fr_1.4fr_1.4fr] bg-ink text-sm font-bold uppercase tracking-wide text-white">
              <span className="p-4" /> <span className="p-4">Judo</span> <span className="bg-bordeaux p-4">JJB</span>
            </div>
            {ROWS.map(([k, a, b]) => (
              <div key={k} className="grid grid-cols-[1fr_1.4fr_1.4fr] border-t border-black/5 text-sm odd:bg-paper">
                <span className="p-4 font-bold text-ink">{k}</span><span className="p-4 text-steel">{a}</span><span className="p-4 text-steel">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Pourquoi pratiquer" title="Les bienfaits" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 rounded-lg bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]" data-testid={`benefit-${title}`}>
              <Icon className="size-8 shrink-0 text-bordeaux" />
              <div><h3 className="font-bold text-ink">{title}</h3><p className="mt-1 text-sm text-steel">{text}</p></div>
            </div>
          ))}
        </div>
      </section>
      <JoinBanner />
    </>
  );
}
