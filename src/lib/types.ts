// Hand-written mirrors of backend/models/content.py — keep in sync with the Pydantic models.
export type Discipline = "judo" | "jjb";
export type Day = "Lundi" | "Mardi" | "Mercredi" | "Jeudi" | "Vendredi" | "Samedi" | "Dimanche";
export type PhotoCategory = "judo" | "jjb" | "evenements";

export const DAYS: Day[] = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];

export interface NewsIn { title: string; summary: string; content: string; image: string; date: string; category: string }
export interface News extends NewsIn { id: string }

export interface ScheduleIn { discipline: Discipline; day: Day; start: string; end: string; level: string; location: string }
export interface Schedule extends ScheduleIn { id: string }

export interface EventIn { title: string; date: string; location: string; description: string; kind: string }
export interface ClubEvent extends EventIn { id: string }

export interface CompetitionIn {
  name: string; date: string; location: string; gold: number; silver: number; bronze: number; podiums: string[];
}
export interface Competition extends CompetitionIn { id: string }

export interface TeacherIn { name: string; discipline: string; grade: string; photo: string; bio: string; order: number }
export interface Teacher extends TeacherIn { id: string }

export interface PhotoIn { url: string; caption: string; category: PhotoCategory }
export interface Photo extends PhotoIn { id: string }

export interface MessageIn {
  kind: "contact" | "inscription"; name: string; phone: string; email: string; discipline: string; message: string;
}
export interface Message extends MessageIn { id: string; created_at: string }

export interface AdminUser { email: string; role: string }

// Resource name → row type. The data layer (lib/data.ts) is keyed on this map.
export interface ResourceMap {
  news: News;
  schedules: Schedule;
  events: ClubEvent;
  competitions: Competition;
  teachers: Teacher;
  gallery: Photo;
}
export type Resource = keyof ResourceMap;
