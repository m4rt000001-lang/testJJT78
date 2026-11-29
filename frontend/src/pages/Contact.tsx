import { MapPin, Mail, MessageCircle, Clock } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/Layout";
import { ContactForm } from "@/components/Forms";
import { IMAGES, SITE, whatsappUrl } from "@/lib/site";

export default function Contact() {
  const items = [
    { icon: MapPin, label: "Localisation", value: SITE.city, sub: "Plusieurs dojos municipaux — lieu précisé à l'inscription", id: "address" },
    { icon: MessageCircle, label: "WhatsApp", value: SITE.phoneDisplay, href: whatsappUrl("Bonjour JJT78 !"), id: "whatsapp" },
    { icon: Mail, label: "E-mail", value: SITE.email, href: `mailto:${SITE.email}`, id: "email" },
    { icon: Clock, label: "Permanence", value: "Mercredi & samedi", sub: "Aux heures de cours", id: "hours" },
  ];
  return (
    <>
      <PageHero eyebrow="Une question ? Une inscription ?" title="Contact" image={IMAGES.portrait} />
      <section className="mx-auto grid max-w-[1400px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map(({ icon: Icon, label, value, sub, href, id }) => (
              <div key={id} className="rounded-lg bg-white p-5 shadow-[0_10px_30px_rgba(0,0,0,0.05)]" data-testid={`contact-info-${id}`}>
                <Icon className="size-5 text-bordeaux" />
                <p className="mt-3 text-xs font-bold uppercase tracking-widest text-steel">{label}</p>
                {href ? <a href={href} target="_blank" rel="noreferrer" className="mt-1 block font-semibold text-ink hover:text-bordeaux">{value}</a> : <p className="mt-1 font-semibold text-ink">{value}</p>}
                {sub && <p className="mt-1 text-xs text-steel">{sub}</p>}
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-lg border border-black/10 shadow-sm">
            <iframe
              title="Carte de Trappes"
              data-testid="contact-map"
              className="h-[320px] w-full"
              loading="lazy"
              src="https://www.openstreetmap.org/export/embed.html?bbox=1.955%2C48.760%2C2.035%2C48.795&layer=mapnik&marker=48.7775%2C1.9945"
            />
          </div>
        </div>
        <div className="rounded-lg border border-black/5 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.06)] sm:p-8">
          <SectionHeading eyebrow="Écrivez-nous" title="Formulaire de contact" />
          <p className="mt-3 text-sm text-steel">Votre message s'ouvre dans WhatsApp, pré-rempli et prêt à être envoyé au club.</p>
          <div className="mt-6"><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
