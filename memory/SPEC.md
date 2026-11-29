# JJT78 — App Spec

Site vitrine + espace admin pour le club de Judo & JJB JJT78 (Trappes, 78). Français.
Stack: React/Vite/TS/Tailwind/shadcn (frontend) + FastAPI/Mongo (backend). (User asked Next.js+Supabase initially; chose to build on this template. Data layer isolated in `frontend/src/lib/data.ts` for a later Supabase swap.)

## Public routes
/, /le-club, /disciplines, /disciplines/judo, /disciplines/jjb, /horaires, /inscriptions, /actualites, /competitions, /evenements, /galerie, /contact, /mentions-legales, /confidentialite. Unknown → 404 page.
- Forms (pré-inscription on /inscriptions, contact on /contact) open WhatsApp (wa.me/33600000000 placeholder, `lib/site.ts`) with a prefilled message AND log a copy via POST /api/messages (visible in admin "Messages").
- /horaires: schedule table, filters discipline (all/judo/jjb) + day. Dossier PDF at /dossier-inscription-jjt78.pdf (demo).
- /evenements uses GET /api/events/upcoming (date >= today Europe/Paris).
- Logo: SVG badge in `components/Logo.tsx`; set `LOGO_SRC` when the official file is provided.

## Admin
/admin/login (demo creds in .env: ADMIN_EMAIL / ADMIN_PASSWORD), /admin dashboard (tabs: overview, news, schedules, events, competitions, teachers, gallery, messages). Session = JWT httpOnly cookie `jjt78_session` (secure, samesite lax).

## API (all under /api)
- auth: POST /auth/login, GET /auth/me, POST /auth/logout
- CRUD per resource news|schedules|events|competitions|teachers|gallery: GET /{r} (public), POST /{r}, PUT /{r}/{id}, DELETE /{r}/{id} (admin)
- GET /events/upcoming; POST /messages (public), GET/DELETE /messages (admin)

## Data model (backend/models/content.py ↔ frontend/src/lib/types.ts)
News{title,summary,content,image,date,category}, Schedule{discipline judo|jjb, day Lundi..Dimanche, start,end,level,location}, Event{title,date,location,description,kind}, Competition{name,date,location,gold,silver,bronze,podiums[]}, Teacher{name,discipline,grade,photo,bio,order}, Photo{url,caption,category judo|jjb|evenements}, Message{kind contact|inscription,name,phone,email,discipline,message,created_at}

## Seed (backend/seed.py, idempotent: only fills empty collections)
6 news, 14 schedules (7 judo/7 jjb), 5 upcoming events (relative to today), 4 competitions, 4 teachers (Samuel Thomas, Coach Sarah, Coach Julien, Coach Marine), 9 gallery photos.
