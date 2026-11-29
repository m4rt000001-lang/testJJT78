import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, MapPin, Mail, MessageCircle, Lock } from "lucide-react";
import { LogoBadge, Wordmark } from "@/components/Logo";
import { Seigaiha } from "@/components/Seigaiha";
import { NAV_LINKS } from "@/components/Navbar";
import { SITE, whatsappUrl } from "@/lib/site";

const SOCIALS = [
  { href: SITE.socials.instagram, icon: Instagram, id: "instagram", label: "Instagram" },
  { href: SITE.socials.facebook, icon: Facebook, id: "facebook", label: "Facebook" },
  { href: SITE.socials.youtube, icon: Youtube, id: "youtube", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white" data-testid="site-footer">
      <Seigaiha className="text-bordeaux/25 [mask-image:linear-gradient(to_left,black,transparent_60%)]" />
      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <LogoBadge className="size-16" />
            <Wordmark />
          </div>
          <p className="display-title mt-6 text-2xl" data-testid="footer-slogan">
            Plus qu'un club,<br /><span className="text-bordeaux-light">une famille.</span>
          </p>
          <p className="mt-3 text-sm text-white/55">Apprendre · Progresser · Partager</p>
          <div className="mt-6 flex gap-2">
            {SOCIALS.map(({ href, icon: Icon, id, label }) => (
              <a key={id} href={href} target="_blank" rel="noreferrer" aria-label={label} data-testid={`footer-social-${id}`}
                className="inline-flex size-10 items-center justify-center rounded-md border border-white/15 text-white/80 transition-[background-color,color,border-color] duration-200 hover:border-bordeaux hover:bg-bordeaux hover:text-white">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Liens rapides</h4>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV_LINKS.slice(0, 5).map((l) => (
              <li key={l.to}><Link to={l.to} className="text-white/75 transition-colors hover:text-white" data-testid={`footer-link-${l.id}`}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Le club</h4>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV_LINKS.slice(5).map((l) => (
              <li key={l.to}><Link to={l.to} className="text-white/75 transition-colors hover:text-white" data-testid={`footer-link-${l.id}`}>{l.label}</Link></li>
            ))}
            <li><Link to="/inscriptions" className="text-white/75 transition-colors hover:text-white" data-testid="footer-link-inscriptions">Inscriptions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">Nous trouver</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/75">
            <li className="flex gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-bordeaux-light" /> {SITE.city}</li>
            <li className="flex gap-2"><Mail className="mt-0.5 size-4 shrink-0 text-bordeaux-light" /> <a href={`mailto:${SITE.email}`} className="hover:text-white" data-testid="footer-email">{SITE.email}</a></li>
            <li className="flex gap-2"><MessageCircle className="mt-0.5 size-4 shrink-0 text-bordeaux-light" /> <a href={whatsappUrl("Bonjour JJT78 !")} target="_blank" rel="noreferrer" className="hover:text-white" data-testid="footer-whatsapp">WhatsApp</a></li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-4 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>© {new Date().getFullYear()} JJT78 — Judo & Jiu-Jitsu Brésilien Trappes</span>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/mentions-legales" className="hover:text-white" data-testid="footer-legal-link">Mentions légales</Link>
            <Link to="/confidentialite" className="hover:text-white" data-testid="footer-privacy-link">Politique de confidentialité</Link>
            <Link to="/admin" className="inline-flex items-center gap-1 text-white/30 hover:text-white/70" data-testid="footer-admin-link">
              <Lock className="size-3" /> Espace administrateur
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
