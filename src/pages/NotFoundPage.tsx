import { Link } from 'react-router-dom';
import { ArrowLeft, WarningCircle } from '@phosphor-icons/react';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center px-4 pt-28 pb-20">
      <div className="surface-card max-w-md w-full rounded-2xl p-8 text-center">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--accent)]">
          <WarningCircle className="h-6 w-6" weight="regular" aria-hidden="true" />
        </span>
        <p className="caption-3 mt-4 font-mono text-[var(--accent-strong)]">
          Error 404
        </p>
        <h1 className="heading-5 mt-2 text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="body-6 mt-2 text-[var(--text-muted)]">
          This route does not exist. Return to the main portfolio to keep exploring.
        </p>
        <Link
          to="/"
          className="btn-press button-sm mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-[#000000] hover:bg-[var(--accent-strong)]"
        >
          <ArrowLeft className="h-4 w-4" weight="regular" aria-hidden="true" />
          <span>Return home</span>
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
