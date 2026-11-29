import { Fragment } from "react";
import type { ResourceConfig } from "@/components/admin/ResourceManager";
import { formatDate } from "@/lib/site";
import { DAYS } from "@/lib/types";

const thumb = (src: string) => (src ? <img src={src} alt="" className="h-10 w-14 rounded object-cover" /> : <span className="text-steel">—</span>);
const DISC = [{ value: "judo", label: "Judo" }, { value: "jjb", label: "JJB" }];

export const NEWS_CONFIG: ResourceConfig<"news"> = {
  resource: "news", title: "Actualités", singular: "Article",
  fields: [
    { key: "title", label: "Titre", type: "text", required: true },
    { key: "date", label: "Date", type: "date", required: true },
    { key: "category", label: "Catégorie", type: "text" },
    { key: "image", label: "Image", type: "image" },
    { key: "summary", label: "Résumé", type: "textarea" },
    { key: "content", label: "Contenu", type: "textarea" },
  ],
  columns: [
    { label: "Image", render: (r) => thumb(r.image) },
    { label: "Titre", render: (r) => <span className="font-semibold">{r.title}</span> },
    { label: "Date", render: (r) => formatDate(r.date) },
    { label: "Catégorie", render: (r) => r.category },
  ],
  defaults: { category: "Club" },
};

export const SCHEDULES_CONFIG: ResourceConfig<"schedules"> = {
  resource: "schedules", title: "Horaires", singular: "Créneau",
  fields: [
    { key: "discipline", label: "Discipline", type: "select", options: DISC, required: true },
    { key: "day", label: "Jour", type: "select", options: DAYS.map((d) => ({ value: d, label: d })), required: true },
    { key: "start", label: "Début", type: "time", required: true },
    { key: "end", label: "Fin", type: "time", required: true },
    { key: "level", label: "Cours / niveau", type: "text", required: true },
    { key: "location", label: "Lieu", type: "text" },
  ],
  columns: [
    { label: "Jour", render: (r) => r.day },
    { label: "Discipline", render: (r) => (r.discipline === "judo" ? "Judo" : "JJB") },
    { label: "Horaire", render: (r) => `${r.start} – ${r.end}` },
    { label: "Cours", render: (r) => r.level },
  ],
  defaults: { discipline: "judo", day: "Lundi", location: "Trappes" },
};

export const EVENTS_CONFIG: ResourceConfig<"events"> = {
  resource: "events", title: "Événements & stages", singular: "Événement",
  fields: [
    { key: "title", label: "Titre", type: "text", required: true },
    { key: "date", label: "Date", type: "date", required: true },
    { key: "kind", label: "Type (Stage, Tournoi…)", type: "text" },
    { key: "location", label: "Lieu", type: "text" },
    { key: "description", label: "Description", type: "textarea" },
  ],
  columns: [
    { label: "Date", render: (r) => formatDate(r.date) },
    { label: "Titre", render: (r) => <span className="font-semibold">{r.title}</span> },
    { label: "Type", render: (r) => r.kind },
    { label: "Lieu", render: (r) => r.location },
  ],
  defaults: { kind: "Stage", location: "Trappes" },
};

export const COMPETITIONS_CONFIG: ResourceConfig<"competitions"> = {
  resource: "competitions", title: "Compétitions", singular: "Compétition",
  fields: [
    { key: "name", label: "Nom", type: "text", required: true },
    { key: "date", label: "Date", type: "date", required: true },
    { key: "location", label: "Lieu", type: "text" },
    { key: "gold", label: "Médailles d'or", type: "number" },
    { key: "silver", label: "Médailles d'argent", type: "number" },
    { key: "bronze", label: "Médailles de bronze", type: "number" },
    { key: "podiums", label: "Podiums (un par ligne)", type: "list" },
  ],
  columns: [
    { label: "Date", render: (r) => formatDate(r.date) },
    { label: "Nom", render: (r) => <span className="font-semibold">{r.name}</span> },
    { label: "Médailles", render: (r) => <Fragment>🥇{r.gold} · 🥈{r.silver} · 🥉{r.bronze}</Fragment> },
  ],
  defaults: { gold: "0", silver: "0", bronze: "0" },
};

export const TEACHERS_CONFIG: ResourceConfig<"teachers"> = {
  resource: "teachers", title: "Professeurs", singular: "Professeur",
  fields: [
    { key: "name", label: "Nom", type: "text", required: true },
    { key: "discipline", label: "Discipline", type: "text", required: true },
    { key: "grade", label: "Grade / diplôme", type: "text" },
    { key: "photo", label: "Photo", type: "image" },
    { key: "bio", label: "Présentation", type: "textarea" },
    { key: "order", label: "Ordre d'affichage", type: "number" },
  ],
  columns: [
    { label: "Photo", render: (r) => thumb(r.photo) },
    { label: "Nom", render: (r) => <span className="font-semibold">{r.name}</span> },
    { label: "Discipline", render: (r) => r.discipline },
    { label: "Grade", render: (r) => r.grade },
  ],
  defaults: { order: "10" },
};

export const GALLERY_CONFIG: ResourceConfig<"gallery"> = {
  resource: "gallery", title: "Galerie photos", singular: "Photo",
  fields: [
    { key: "url", label: "Image", type: "image", required: true },
    { key: "caption", label: "Légende", type: "text" },
    { key: "category", label: "Catégorie", type: "select", required: true, options: [...DISC, { value: "evenements", label: "Événements" }] },
  ],
  columns: [
    { label: "Photo", render: (r) => thumb(r.url) },
    { label: "Légende", render: (r) => r.caption },
    { label: "Catégorie", render: (r) => ({ judo: "Judo", jjb: "JJB", evenements: "Événements" })[r.category] },
  ],
  defaults: { category: "judo" },
};
