import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, ArrowRight } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { LogoBadge, Wordmark } from "@/components/Logo";
import { cn } from "@/lib/utils";

export const NAV_LINKS = [
  { to: "/", label: "Accueil", id: "accueil" },
  { to: "/le-club", label: "Le club", id: "le-club" },
  { to: "/disciplines", label: "Disciplines", id: "disciplines" },
  { to: "/horaires", label: "Horaires & Inscriptions", id: "horaires" },
  { to: "/actualites", label: "Actualités", id: "actualites" },
  { to: "/competitions", label: "Compétitions", id: "competitions" },
  { to: "/evenements", label: "Événements", id: "evenements" },
  { to: "/galerie", label: "Galerie", id: "galerie" },
  { to: "/contact", label: "Contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur-xl" data-testid="site-header">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center gap-6 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-3" data-testid="nav-logo-link">
          <LogoBadge className="size-11" />
          <Wordmark className="hidden sm:block" />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-0.5 xl:flex" data-testid="desktop-nav">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              data-testid={`nav-link-${l.id}`}
              className={({ isActive }) =>
                cn(
                  "relative whitespace-nowrap rounded px-2.5 py-2 text-[13px] font-medium transition-colors duration-200",
                  isActive ? "text-white after:absolute after:inset-x-2.5 after:-bottom-[15px] after:h-0.5 after:bg-bordeaux-light" : "text-white/65 hover:text-white",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 xl:ml-0">
          <Link to="/inscriptions" className="btn-bordeaux hidden !py-2.5 sm:inline-flex" data-testid="nav-join-button">
            Rejoindre le club <ArrowRight className="size-4" />
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className="inline-flex size-10 items-center justify-center rounded-md border border-white/15 text-white xl:hidden"
              data-testid="mobile-menu-button"
              aria-label="Ouvrir le menu"
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="dark w-[300px] border-white/10 bg-ink text-white" data-testid="mobile-menu">
              <SheetTitle className="flex items-center gap-3 px-5 pt-5">
                <LogoBadge className="size-10" /> <Wordmark />
              </SheetTitle>
              <nav className="mt-6 flex flex-col px-3">
                {NAV_LINKS.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === "/"}
                    onClick={() => setOpen(false)}
                    data-testid={`mobile-nav-link-${l.id}`}
                    className={({ isActive }) =>
                      cn("rounded-md px-3 py-3 text-base font-medium transition-colors", isActive ? "bg-bordeaux text-white" : "text-white/75 hover:bg-white/5")
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
              </nav>
              <div className="px-5 pt-4">
                <Link to="/inscriptions" onClick={() => setOpen(false)} className="btn-bordeaux w-full" data-testid="mobile-join-button">
                  Rejoindre le club
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
