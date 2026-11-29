import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-ink px-4 text-center text-white" data-testid="not-found">
      <p className="tagline !text-bordeaux-light">Erreur 404</p>
      <h1 className="display-title mt-3 text-5xl">Ippon ! Page introuvable</h1>
      <Link to="/" className="btn-bordeaux mt-8" data-testid="not-found-home-link">Retour à l'accueil</Link>
    </section>
  );
}
