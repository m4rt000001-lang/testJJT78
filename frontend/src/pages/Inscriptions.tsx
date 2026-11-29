import { MessageCircle } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/Layout";
import { InscriptionForm } from "@/components/Forms";
import { DossierCard } from "@/pages/Horaires";
import { IMAGES } from "@/lib/site";

const STEPS = [
  { n: "01", title: "Cours d'essai", text: "Venez découvrir la discipline gratuitement." },
  { n: "02", title: "Pré-inscription", text: "Envoyez votre demande via WhatsApp en un clic." },
  { n: "03", title: "Dossier complet", text: "Fiche adhérent, certificat médical et cotisation." },
  { n: "04", title: "Sur le tatami !", text: "Récupérez votre licence et votre passeport sportif." },
];

const FEES = [
  { label: "Baby judo (4-5 ans)", price: "160 €" },
  { label: "Enfants & ados", price: "200 €" },
  { label: "Adultes Judo", price: "230 €" },
  { label: "Adultes JJB", price: "260 €" },
];

export default function Inscriptions() {
  return (
    <>
      <PageHero eyebrow="Rejoignez-nous" title="Inscriptions" subtitle="Quatre étapes simples pour monter sur le tatami." image={IMAGES.stance} />
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-lg bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]" data-testid={`step-${s.n}`}>
              <span className="font-heading text-4xl font-black italic text-bordeaux/25">{s.n}</span>
              <h3 className="mt-2 font-bold text-ink">{s.title}</h3>
              <p className="mt-1 text-sm text-steel">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-lg border border-black/5 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.06)] sm:p-8">
            <SectionHeading eyebrow="En ligne" title="Formulaire de pré-inscription" />
            <p className="mt-3 flex items-start gap-2 text-sm text-steel">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-bordeaux" />
              Votre demande est envoyée directement au club sur WhatsApp, avec un message pré-rempli.
            </p>
            <div className="mt-6"><InscriptionForm /></div>
          </div>
          <div className="space-y-6">
            <DossierCard />
            <div className="rounded-lg bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.05)]" data-testid="fees-card">
              <h3 className="display-title text-xl">Cotisations annuelles</h3>
              <ul className="mt-4 divide-y divide-black/5">
                {FEES.map((f) => <li key={f.label} className="flex justify-between py-2.5 text-sm"><span className="text-steel">{f.label}</span><span className="font-bold text-ink">{f.price}</span></li>)}
              </ul>
              <p className="mt-3 text-xs text-steel">Licence fédérale incluse. Tarifs dégressifs pour les familles. Pass'Sport accepté.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
