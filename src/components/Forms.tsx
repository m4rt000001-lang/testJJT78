import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { logMessage } from "@/lib/data";
import { openWhatsApp } from "@/lib/site";

const DISCIPLINE_LABELS: Record<string, string> = { judo: "Judo", jjb: "Jiu-Jitsu Brésilien", both: "Judo + JJB" };

// Both club forms dispatch through WhatsApp (pre-filled message) and log a copy for the admin.
export function InscriptionForm() {
  const [f, setF] = useState({ name: "", age: "", phone: "", discipline: "judo", message: "" });
  const set = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: v }));

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!f.name.trim() || !f.age.trim()) {
      toast.error("Merci d'indiquer le nom et l'âge du pratiquant.");
      return;
    }
    const discipline = DISCIPLINE_LABELS[f.discipline];
    const text = `Bonjour JJT78, je souhaite me pré-inscrire au club.\nNom : ${f.name}\nÂge : ${f.age}\nDiscipline : ${discipline}${f.phone ? `\nTéléphone : ${f.phone}` : ""}${f.message ? `\nMessage : ${f.message}` : ""}`;
    logMessage({ kind: "inscription", name: f.name, phone: f.phone, email: "", discipline, message: `Âge : ${f.age}. ${f.message}`.trim() });
    openWhatsApp(text);
    toast.success("Votre demande s'ouvre dans WhatsApp — il ne reste qu'à l'envoyer !");
  }

  return (
    <form onSubmit={submit} className="space-y-4" data-testid="inscription-form">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="ins-name">Nom et prénom *</Label>
          <Input id="ins-name" value={f.name} onChange={(e) => set("name")(e.target.value)} placeholder="Ex : Inès Benali" data-testid="inscription-name-input" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ins-age">Âge *</Label>
          <Input id="ins-age" value={f.age} onChange={(e) => set("age")(e.target.value)} placeholder="Ex : 9 ans" data-testid="inscription-age-input" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="ins-phone">Téléphone</Label>
          <Input id="ins-phone" value={f.phone} onChange={(e) => set("phone")(e.target.value)} placeholder="06 12 34 56 78" data-testid="inscription-phone-input" />
        </div>
        <div className="space-y-1.5">
          <Label>Discipline</Label>
          <Select value={f.discipline} onValueChange={set("discipline")}>
            <SelectTrigger className="w-full" data-testid="inscription-discipline-select">
              <SelectValue>{(v) => DISCIPLINE_LABELS[v as string]}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {Object.entries(DISCIPLINE_LABELS).map(([v, l]) => (
                <SelectItem key={v} value={v} data-testid={`inscription-discipline-${v}`}>{l}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="ins-msg">Message (optionnel)</Label>
        <Textarea id="ins-msg" value={f.message} onChange={(e) => set("message")(e.target.value)} rows={3} placeholder="Niveau, créneau souhaité, questions…" data-testid="inscription-message-input" />
      </div>
      <button type="submit" className="btn-bordeaux w-full sm:w-auto" data-testid="inscription-whatsapp-submit">
        <MessageCircle className="size-4" /> Envoyer ma pré-inscription sur WhatsApp
      </button>
    </form>
  );
}

export function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", message: "" });

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!f.name.trim() || !f.message.trim()) {
      toast.error("Merci d'indiquer votre nom et votre message.");
      return;
    }
    logMessage({ kind: "contact", name: f.name, phone: "", email: f.email, discipline: "", message: f.message });
    openWhatsApp(`Bonjour JJT78, je suis ${f.name}${f.email ? ` (${f.email})` : ""}.\n${f.message}`);
    toast.success("Votre message s'ouvre dans WhatsApp — il ne reste qu'à l'envoyer !");
  }

  return (
    <form onSubmit={submit} className="space-y-4" data-testid="contact-form">
      <div className="space-y-1.5">
        <Label htmlFor="ct-name">Nom *</Label>
        <Input id="ct-name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} data-testid="contact-name-input" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="ct-email">E-mail</Label>
        <Input id="ct-email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} data-testid="contact-email-input" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="ct-msg">Message *</Label>
        <Textarea id="ct-msg" rows={5} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} data-testid="contact-message-input" />
      </div>
      <button type="submit" className="btn-bordeaux" data-testid="contact-whatsapp-submit">
        <MessageCircle className="size-4" /> Envoyer le message sur WhatsApp
      </button>
    </form>
  );
}
