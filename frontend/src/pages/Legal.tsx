import { Link } from "react-router-dom";
import { SITE } from "@/lib/site";

interface Section { id: string; title: string; body: string }

const LEGAL: Section[] = [
  { id: "editeur", title: "1. Éditeur du site", body: `Association JJT78 — Judo & Jiu-Jitsu Brésilien Trappes. Siège social : [adresse à compléter], ${SITE.city}. N° RNA : [à compléter]. Directeur de la publication : [nom du président].` },
  { id: "hebergeur", title: "2. Hébergement", body: "Hébergeur : [nom de l'hébergeur], [adresse], [téléphone]." },
  { id: "propriete", title: "3. Propriété intellectuelle", body: "L'ensemble des contenus (textes, logo, photographies) est la propriété du JJT78 ou de leurs auteurs respectifs. Toute reproduction sans autorisation est interdite." },
  { id: "responsabilite", title: "4. Responsabilité", body: "Le club s'efforce de fournir des informations exactes et à jour, sans pouvoir garantir l'absence d'erreur. Les horaires peuvent évoluer en cours de saison." },
  { id: "contact", title: "5. Contact", body: `Pour toute question : ${SITE.email}.` },
];

const PRIVACY: Section[] = [
  { id: "responsable", title: "1. Responsable du traitement", body: "L'association JJT78, représentée par son président, est responsable des données collectées sur ce site." },
  { id: "donnees", title: "2. Données collectées", body: "Via les formulaires de pré-inscription et de contact : nom, âge, téléphone, e-mail et message. Ces informations sont transmises au club par WhatsApp et conservées pour le suivi de votre demande." },
  { id: "finalites", title: "3. Finalités", body: "Gestion des demandes d'information et des inscriptions, communication sur la vie du club. Aucune donnée n'est vendue ou cédée à des tiers." },
  { id: "duree", title: "4. Durée de conservation", body: "Les données sont conservées pendant la durée nécessaire au traitement de votre demande, et au plus 3 ans après le dernier contact." },
  { id: "droits", title: "5. Vos droits (RGPD)", body: `Vous disposez d'un droit d'accès, de rectification, d'effacement et d'opposition. Pour l'exercer : ${SITE.email}. Vous pouvez aussi saisir la CNIL.` },
  { id: "cookies", title: "6. Cookies", body: "Ce site n'utilise pas de cookies publicitaires. Seul un cookie technique est utilisé pour l'espace administrateur." },
];

export default function Legal({ kind }: { kind: "mentions" | "privacy" }) {
  const sections = kind === "mentions" ? LEGAL : PRIVACY;
  const title = kind === "mentions" ? "Mentions légales" : "Politique de confidentialité";
  return (
    <>
      <section className="bg-ink py-16 text-white">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
          <p className="tagline !text-bordeaux-light">Informations légales</p>
          <h1 className="display-title mt-3 text-4xl md:text-5xl" data-testid="legal-title">{title}</h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1100px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-[220px_1fr]">
        <nav className="h-fit space-y-1 md:sticky md:top-24" data-testid="legal-toc">
          {sections.map((s) => <a key={s.id} href={`#${s.id}`} className="block rounded px-3 py-1.5 text-sm text-steel hover:bg-white hover:text-bordeaux">{s.title}</a>)}
          <Link to={kind === "mentions" ? "/confidentialite" : "/mentions-legales"} className="mt-4 block px-3 text-sm font-semibold text-bordeaux">
            {kind === "mentions" ? "Politique de confidentialité →" : "Mentions légales →"}
          </Link>
        </nav>
        <div className="space-y-8 rounded-lg bg-white p-8 shadow-sm">
          {sections.map((s) => (
            <article key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="text-xl font-bold text-ink">{s.title}</h2>
              <p className="mt-2 text-steel">{s.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
