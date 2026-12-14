import { Link } from "react-router-dom";
import { usePageTitle } from "../lib/title";

export function NotFoundPage() {
  usePageTitle("Page not found | Zarasi Life");

  return (
    <section className="mx-auto max-w-site px-4 py-20 md:px-10 xl:px-16">
      <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold">404</p>
      <h1 className="mt-4 font-serif text-5xl tracking-[-0.02em] text-plum">This page is not in the prototype.</h1>
      <p className="mt-5 max-w-xl leading-relaxed text-muted">
        The review covers four pages: the insights index, Issue 1, the thank-you page, and the
        store audit.
      </p>
      <Link
        to="/digital/insights"
        className="mt-8 inline-block bg-plum px-6 py-4 text-[0.7rem] uppercase tracking-[0.22em] text-cream"
      >
        Back to insights
      </Link>
    </section>
  );
}
