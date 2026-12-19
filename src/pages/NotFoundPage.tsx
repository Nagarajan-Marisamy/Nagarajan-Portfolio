import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldAlert } from 'lucide-react';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center px-4 py-20">
      <div className="surface-card max-w-md w-full rounded-2xl p-8 text-center">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent)]">
          <ShieldAlert className="h-6 w-6" aria-hidden="true" />
        </span>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-strong)]">
          Error 404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          The route you requested does not exist. Let&apos;s get you back to the portfolio.
        </p>
        <Link
          to="/"
          className="btn-press mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#060E1A] hover:bg-[var(--accent-strong)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return home</span>
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
