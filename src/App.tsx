import { Routes, Route } from "react-router-dom";
import { PublicLayout } from "@/components/Layout";
import Home from "@/pages/Home";
import Club from "@/pages/Club";
import Disciplines from "@/pages/Disciplines";
import DisciplineDetail from "@/pages/DisciplineDetail";
import Horaires from "@/pages/Horaires";
import Inscriptions from "@/pages/Inscriptions";
import Actualites from "@/pages/Actualites";
import Competitions from "@/pages/Competitions";
import Evenements from "@/pages/Evenements";
import Galerie from "@/pages/Galerie";
import Contact from "@/pages/Contact";
import Legal from "@/pages/Legal";
import NotFound from "@/pages/NotFound";
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminDashboard from "@/pages/admin/AdminDashboard";

// One <Route> per page in src/pages; BrowserRouter already wraps this in main.tsx.
export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/le-club" element={<Club />} />
        <Route path="/disciplines" element={<Disciplines />} />
        <Route path="/disciplines/judo" element={<DisciplineDetail kind="judo" />} />
        <Route path="/disciplines/jjb" element={<DisciplineDetail kind="jjb" />} />
        <Route path="/horaires" element={<Horaires />} />
        <Route path="/inscriptions" element={<Inscriptions />} />
        <Route path="/actualites" element={<Actualites />} />
        <Route path="/competitions" element={<Competitions />} />
        <Route path="/evenements" element={<Evenements />} />
        <Route path="/galerie" element={<Galerie />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mentions-legales" element={<Legal kind="mentions" />} />
        <Route path="/confidentialite" element={<Legal kind="privacy" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminDashboard />} />
    </Routes>
  );
}
