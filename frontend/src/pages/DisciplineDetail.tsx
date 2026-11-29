import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { JoinBanner, PageHero, SectionHeading } from "@/components/Layout";
import { IMAGES } from "@/lib/site";
import { cn } from "@/lib/utils";

interface Detail {
  title: string; eyebrow: string; subtitle: string; image: string; side: string;
  intro: string[]; pillars: { title: string; text: string }[]; belts: { name: string; color: string }[];
  groups: string[];
}

const DATA: Record<"judo" | "jjb", Detail> = {
  judo: {
    title: "Judo", eyebrow: "La voie de la souplesse", subtitle: "Un art martial olympique, éducatif et exigeant.", image: IMAGES.judo, side: IMAGES.dojo,
    intro: [
      "Créé au Japon en 1882 par Jigoro Kano, le judo repose sur un principe simple : utiliser la force de l'adversaire plutôt que s'y opposer.",
      "Au JJT78, le judo est enseigné dès 4 ans. Les cours alternent apprentissage des chutes (ukemi), techniques de projection (nage-waza), contrôle au sol (ne-waza) et randoris.",
    ],
    pillars: [
      { title: "Nage-waza", text: "Les projections debout, cœur spectaculaire du judo." },
      { title: "Ne-waza", text: "Immobilisations, clés et étranglements au sol." },
      { title: "Code moral", text: "Politesse, courage, sincérité, honneur, modestie, respect, contrôle de soi, amitié." },
    ],
    belts: [
      { name: "Blanche", color: "#FFFFFF" }, { name: "Jaune", color: "#FACC15" }, { name: "Orange", color: "#F97316" },
      { name: "Verte", color: "#16A34A" }, { name: "Bleue", color: "#2563EB" }, { name: "Marron", color: "#7C2D12" }, { name: "Noire", color: "#0B0B0C" },
    ],
    groups: ["Baby judo 4-5 ans", "Enfants 6-9 ans", "Ados 10-14 ans", "Adultes loisir", "Compétiteurs"],
  },
  jjb: {
    title: "Jiu-Jitsu Brésilien", eyebrow: "L'art du combat au sol", subtitle: "Technique, stratégie et self-défense.", image: IMAGES.jjb, side: IMAGES.openMat,
    intro: [
      "Héritier du judo japonais, le Jiu-Jitsu Brésilien a été développé au Brésil par la famille Gracie. Il permet à un pratiquant plus léger de contrôler un adversaire plus lourd grâce au levier et au positionnement.",
      "Au JJT78, les cours se pratiquent en Gi (kimono) et en No-Gi. Chaque séance comprend échauffement, technique, drills et sparring (« rolls »).",
    ],
    pillars: [
      { title: "Gardes & passages", text: "Le jeu de positions qui fait toute la richesse du JJB." },
      { title: "Finalisations", text: "Clés articulaires et étranglements, toujours en sécurité." },
      { title: "Gi & No-Gi", text: "Deux approches complémentaires, kimono ou tenue de grappling." },
    ],
    belts: [
      { name: "Blanche", color: "#FFFFFF" }, { name: "Bleue", color: "#2563EB" }, { name: "Violette", color: "#7E22CE" },
      { name: "Marron", color: "#7C2D12" }, { name: "Noire", color: "#0B0B0C" },
    ],
    groups: ["JJB Kids 8-13 ans", "Adultes débutants", "Adultes Gi tous niveaux", "No-Gi", "Open mat"],
  },
};

export default function DisciplineDetail({ kind }: { kind: "judo" | "jjb" }) {
  const d = DATA[kind];
  return (
    <>
      <PageHero eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle} image={d.image} />
      <section className="mx-auto grid max-w-[1400px] gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
        <div data-testid={`discipline-detail-${kind}`}>
          <SectionHeading eyebrow="Présentation" title={`Le ${kind === "judo" ? "judo" : "JJB"} au JJT78`} />
          <div className="mt-6 space-y-4 text-steel">{d.intro.map((p) => <p key={p}>{p}</p>)}</div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {d.pillars.map((p) => (
              <div key={p.title} className="rounded-lg border-l-4 border-bordeaux bg-white p-5 shadow-sm">
                <h3 className="font-bold text-ink">{p.title}</h3><p className="mt-1 text-sm text-steel">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-6">
          <img src={d.side} alt={d.title} className="aspect-[4/3] w-full rounded-lg object-cover" />
          <div className="rounded-lg bg-ink p-6 text-white">
            <h3 className="display-title text-xl">Cours proposés</h3>
            <ul className="mt-4 space-y-2">{d.groups.map((g) => <li key={g} className="flex items-center gap-2 text-sm text-white/80"><Check className="size-4 text-bordeaux-light" />{g}</li>)}</ul>
            <Link to="/horaires" className="btn-bordeaux mt-6 w-full" data-testid="discipline-schedule-link">Voir les horaires <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <SectionHeading eyebrow="Progression" title="Les ceintures" />
          <div className="mt-8 flex flex-wrap gap-3" data-testid="belt-list">
            {d.belts.map((b) => (
              <div key={b.name} className="flex items-center gap-3 rounded-md border border-black/10 bg-paper px-4 py-3">
                <span className={cn("h-3 w-10 rounded-sm ring-1 ring-black/15")} style={{ backgroundColor: b.color }} />
                <span className="text-sm font-semibold text-ink">{b.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <JoinBanner />
    </>
  );
}
