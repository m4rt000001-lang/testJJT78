import { Link } from "react-router-dom";
import { FileText, Download, ArrowRight, MapPin } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/Layout";
import ScheduleTable from "@/components/ScheduleTable";
import { IMAGES, SITE } from "@/lib/site";

export function DossierCard() {
  return (
    <div className="relative overflow-hidden rounded-lg bg-bordeaux p-7 text-white" data-testid="dossier-card">
      <FileText className="absolute -right-4 -top-4 size-32 text-white/10" />
      <h3 className="display-title text-2xl">Inscriptions</h3>
      <p className="mt-2 max-w-sm text-sm text-white/80">Téléchargez le dossier d'inscription (fiche adhérent, autorisation parentale, certificat médical) ou pré-inscrivez-vous en ligne.</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={SITE.registrationFile} download className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-bold text-bordeaux transition-transform active:scale-95" data-testid="dossier-download-link">
          <Download className="size-4" /> Télécharger le dossier
        </a>
        <Link to="/inscriptions" className="inline-flex items-center gap-2 rounded-md border border-white/40 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10" data-testid="dossier-preinscription-link">
          Pré-inscription <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}

export default function Horaires() {
  return (
    <>
      <PageHero eyebrow="Saison en cours" title="Horaires & Inscriptions" subtitle="Rejoignez le club ! Trouvez le créneau qui vous correspond." image={IMAGES.belt} />
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6">
        <SectionHeading eyebrow="Planning des cours" title="Les créneaux" />
        <p className="mt-3 flex items-center gap-1.5 text-sm text-steel"><MapPin className="size-4 text-bordeaux" /> Les cours ont lieu dans plusieurs dojos de Trappes — le lieu exact est communiqué à l'inscription.</p>
        <div className="mt-8"><ScheduleTable /></div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <DossierCard />
          <div className="rounded-lg bg-ink p-7 text-white">
            <h3 className="display-title text-2xl">Cours d'essai offert</h3>
            <p className="mt-2 text-sm text-white/70">Venez essayer gratuitement avant de vous engager. Prévoyez une tenue de sport confortable, nous vous prêtons un kimono.</p>
            <Link to="/inscriptions" className="btn-bordeaux mt-5" data-testid="horaires-trial-link">Réserver mon essai <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
