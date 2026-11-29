import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { CalendarDays, Clock, ExternalLink, Image, LayoutDashboard, LogOut, Mail, Newspaper, Trash2, Trophy, Users, Menu } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Toaster } from "@/components/ui/sonner";
import { LogoBadge, Wordmark } from "@/components/Logo";
import ResourceManager from "@/components/admin/ResourceManager";
import { COMPETITIONS_CONFIG, EVENTS_CONFIG, GALLERY_CONFIG, NEWS_CONFIG, SCHEDULES_CONFIG, TEACHERS_CONFIG } from "@/components/admin/configs";
import { useList, useMe, useMessages, useRemove } from "@/lib/data";
import { endSession } from "@/lib/session";
import { cn } from "@/lib/utils";

type Tab = "overview" | "news" | "schedules" | "events" | "competitions" | "teachers" | "gallery" | "messages";

const TABS: { id: Tab; label: string; icon: typeof Newspaper }[] = [
  { id: "overview", label: "Tableau de bord", icon: LayoutDashboard },
  { id: "news", label: "Actualités", icon: Newspaper },
  { id: "schedules", label: "Horaires", icon: Clock },
  { id: "events", label: "Événements", icon: CalendarDays },
  { id: "competitions", label: "Compétitions", icon: Trophy },
  { id: "teachers", label: "Professeurs", icon: Users },
  { id: "gallery", label: "Galerie", icon: Image },
  { id: "messages", label: "Messages", icon: Mail },
];

function Messages() {
  const { data, isLoading } = useMessages(true);
  const remove = useRemove("messages");
  const items = data ?? [];
  return (
    <div data-testid="admin-panel-messages">
      <h2 className="display-title text-2xl text-ink">Messages reçus</h2>
      <p className="text-sm text-steel">Copie des demandes envoyées via les formulaires (contact & pré-inscription) avant leur envoi WhatsApp.</p>
      <div className="mt-5 space-y-3">
        {isLoading && <div className="h-24 animate-pulse rounded-lg bg-black/5" />}
        {!isLoading && items.length === 0 && <p className="rounded-lg border border-dashed border-black/15 bg-white p-8 text-center text-steel" data-testid="admin-messages-empty">Aucun message pour le moment.</p>}
        {items.map((m) => (
          <div key={m.id} className="rounded-lg border border-black/10 bg-white p-5" data-testid={`admin-message-${m.id}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge className={cn("rounded-sm", m.kind === "inscription" ? "bg-bordeaux text-white" : "bg-ink text-white")}>{m.kind === "inscription" ? "Pré-inscription" : "Contact"}</Badge>
                <span className="font-semibold text-ink">{m.name}</span>
                {m.discipline && <span className="text-sm text-steel">· {m.discipline}</span>}
              </div>
              <div className="flex items-center gap-2 text-xs text-steel">
                {new Date(m.created_at).toLocaleString("fr-FR")}
                <Button variant="ghost" size="icon-sm" className="text-destructive" aria-label="Supprimer" data-testid={`admin-message-delete-${m.id}`}
                  onClick={() => remove.mutate(m.id, { onSuccess: () => toast.success("Message supprimé") })}>
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
            <p className="mt-2 text-sm text-anthracite">{m.message}</p>
            {(m.phone || m.email) && <p className="mt-2 text-xs text-steel">{[m.phone, m.email].filter(Boolean).join(" · ")}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Overview({ go }: { go: (t: Tab) => void }) {
  const counts = {
    news: useList("news").data?.length,
    schedules: useList("schedules").data?.length,
    events: useList("events").data?.length,
    competitions: useList("competitions").data?.length,
    teachers: useList("teachers").data?.length,
    gallery: useList("gallery").data?.length,
    messages: useMessages(true).data?.length,
  };
  return (
    <div data-testid="admin-overview">
      <h2 className="display-title text-2xl text-ink">Bienvenue 👋</h2>
      <p className="text-sm text-steel">Gérez le contenu du site JJT78 depuis cet espace.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {TABS.filter((t) => t.id !== "overview").map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" onClick={() => go(id)} data-testid={`admin-overview-card-${id}`}
            className="card-lift flex items-center gap-4 rounded-lg border border-black/10 bg-white p-5 text-left">
            <span className="inline-flex size-11 items-center justify-center rounded-md bg-bordeaux/10 text-bordeaux"><Icon className="size-5" /></span>
            <div>
              <div className="font-heading text-3xl font-black italic leading-none text-ink">{counts[id as keyof typeof counts] ?? "–"}</div>
              <div className="text-sm text-steel">{label}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function SideNav({ tab, setTab, email }: { tab: Tab; setTab: (t: Tab) => void; email: string }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 py-5"><LogoBadge className="size-10" /><Wordmark sub={false} /><Badge className="ml-auto rounded-sm bg-bordeaux text-[10px] text-white">Admin</Badge></div>
      <nav className="flex-1 space-y-1 px-3">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" onClick={() => setTab(id)} data-testid={`admin-nav-${id}`}
            className={cn("flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
              tab === id ? "bg-bordeaux text-white" : "text-white/65 hover:bg-white/5 hover:text-white")}>
            <Icon className="size-4" /> {label}
          </button>
        ))}
      </nav>
      <div className="space-y-2 border-t border-white/10 p-4">
        <Link to="/" target="_blank" className="flex items-center gap-2 text-sm text-white/60 hover:text-white" data-testid="admin-view-site-link"><ExternalLink className="size-4" /> Voir le site</Link>
        <p className="truncate text-xs text-white/40" data-testid="admin-user-email">{email}</p>
        <button type="button" onClick={() => endSession("/admin/login")} className="flex items-center gap-2 text-sm text-white/60 hover:text-bordeaux-light" data-testid="admin-logout-button">
          <LogOut className="size-4" /> Se déconnecter
        </button>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const me = useMe();
  const [tab, setTab] = useState<Tab>("overview");
  const [mobile, setMobile] = useState(false);

  if (me.isLoading) return <div className="grid min-h-screen place-items-center bg-ink text-white/60">Chargement…</div>;
  if (!me.data) return <Navigate to="/admin/login" replace />;

  const select = (t: Tab) => { setTab(t); setMobile(false); };

  return (
    <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="sticky top-0 hidden h-screen bg-ink-2 text-white lg:block"><SideNav tab={tab} setTab={select} email={me.data.email} /></aside>
      <div>
        <header className="flex items-center gap-3 border-b border-black/10 bg-white px-4 py-3 lg:hidden">
          <Sheet open={mobile} onOpenChange={setMobile}>
            <SheetTrigger className="inline-flex size-9 items-center justify-center rounded-md border border-black/10" data-testid="admin-mobile-menu-button" aria-label="Menu"><Menu className="size-5" /></SheetTrigger>
            <SheetContent side="left" className="w-[260px] bg-ink-2 p-0 text-white">
              <SheetTitle className="sr-only">Navigation admin</SheetTitle>
              <SideNav tab={tab} setTab={select} email={me.data.email} />
            </SheetContent>
          </Sheet>
          <span className="font-heading font-black italic uppercase">Admin JJT78</span>
        </header>
        <main className="mx-auto max-w-6xl p-4 sm:p-8">
          {tab === "overview" && <Overview go={select} />}
          {tab === "news" && <ResourceManager config={NEWS_CONFIG} />}
          {tab === "schedules" && <ResourceManager config={SCHEDULES_CONFIG} />}
          {tab === "events" && <ResourceManager config={EVENTS_CONFIG} />}
          {tab === "competitions" && <ResourceManager config={COMPETITIONS_CONFIG} />}
          {tab === "teachers" && <ResourceManager config={TEACHERS_CONFIG} />}
          {tab === "gallery" && <ResourceManager config={GALLERY_CONFIG} />}
          {tab === "messages" && <Messages />}
        </main>
      </div>
      <Toaster richColors />
    </div>
  );
}
