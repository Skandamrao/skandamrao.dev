import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] px-6 text-center text-[var(--text)]">
      <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-sm font-bold">
        <span className="bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] bg-clip-text text-transparent">
          SMR
        </span>
      </div>
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent-2)] uppercase">
        Error 404
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--muted)] sm:text-base">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-[var(--cta-bg)] px-6 py-3 text-sm font-medium text-[var(--cta-text)] transition-opacity hover:opacity-85"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Portfolio
      </Link>
    </main>
  );
}
