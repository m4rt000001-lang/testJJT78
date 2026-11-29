import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, LogIn } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { LogoBadge } from "@/components/Logo";
import { Seigaiha } from "@/components/Seigaiha";
import { apiPost, ApiError } from "@/lib/api";
import { useMe } from "@/lib/data";
import { beginSession } from "@/lib/session";
import { IMAGES } from "@/lib/site";
import type { AdminUser } from "@/lib/types";

export default function AdminLogin() {
  const navigate = useNavigate();
  const me = useMe();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useMutation({
    mutationFn: () => apiPost<AdminUser>("/auth/login", { email, password }),
    onSuccess: () => { beginSession(); navigate("/admin", { replace: true }); },
    onError: (e) => toast.error(e instanceof ApiError && e.status === 401 ? "Identifiants incorrects" : "Connexion impossible"),
  });

  if (me.data) return <Navigate to="/admin" replace />;

  function submit(e: FormEvent) {
    e.preventDefault();
    login.mutate();
  }

  return (
    <div className="dark grid min-h-screen bg-ink text-white lg:grid-cols-2">
      <div className="relative flex flex-col justify-center px-6 py-12 sm:px-12">
        <Seigaiha className="text-bordeaux/20 [mask-image:linear-gradient(to_top,black,transparent_50%)]" />
        <div className="relative mx-auto w-full max-w-sm">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-white/50 hover:text-white" data-testid="admin-login-back-link"><ArrowLeft className="size-4" /> Retour au site</Link>
          <div className="mt-10 flex items-center gap-4">
            <LogoBadge className="size-16" />
            <div>
              <h1 className="display-title text-2xl">Espace administrateur</h1>
              <p className="flex items-center gap-1 text-sm text-white/50"><Lock className="size-3.5" /> Connexion sécurisée</p>
            </div>
          </div>
          <form onSubmit={submit} className="mt-10 space-y-5" data-testid="admin-login-form">
            <div className="space-y-1.5">
              <Label htmlFor="adm-email">Identifiant ou e-mail</Label>
              <Input id="adm-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 bg-white/5" data-testid="admin-login-email-input" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="adm-pwd">Mot de passe</Label>
              <Input id="adm-pwd" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 bg-white/5" data-testid="admin-login-password-input" />
            </div>
            <button type="submit" disabled={login.isPending} className="btn-bordeaux w-full disabled:opacity-60" data-testid="admin-login-submit-button">
              <LogIn className="size-4" /> {login.isPending ? "Connexion…" : "Se connecter"}
            </button>
          </form>
          <button type="button" onClick={() => { setEmail("admin@jjt78.fr"); setPassword("jjt78admin"); }}
            className="mt-6 w-full rounded-md border border-dashed border-white/15 p-3 text-left text-xs text-white/50 transition-colors hover:border-white/30 hover:text-white/80" data-testid="admin-login-demo-fill">
            Compte de démonstration : <span className="font-mono text-white/80">admin@jjt78.fr</span> / <span className="font-mono text-white/80">jjt78admin</span> — cliquer pour remplir
          </button>
        </div>
      </div>
      <div className="relative hidden overflow-hidden lg:block">
        <img src={IMAGES.belt} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
        <p className="display-title absolute bottom-12 left-12 text-5xl">Plus qu'un club,<br /><span className="text-bordeaux-light">une famille.</span></p>
      </div>
      <Toaster richColors />
    </div>
  );
}
