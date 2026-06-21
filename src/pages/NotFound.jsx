import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] items-center justify-center py-16 text-center">
      <div>
        <p className="text-sm font-black uppercase tracking-[0.2em] text-pinkx">404</p>
        <h1 className="mt-3 text-5xl font-black text-ink">Page not found.</h1>
        <p className="mt-4 text-muted">This page does not exist.</p>
        <Link to="/" className="btn-primary mt-8">Back Home</Link>
      </div>
    </section>
  );
}
