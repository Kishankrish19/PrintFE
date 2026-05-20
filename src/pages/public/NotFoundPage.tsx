import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="page-content page-center">
      <div className="empty-state-card">
        <p className="eyebrow">Page not found</p>
        <h1>Lost in the print queue?</h1>
        <p>The page you are looking for does not exist. Return to the store homepage.</p>
        <Link className="button" to="/">
          Go home
        </Link>
      </div>
    </section>
  );
}
