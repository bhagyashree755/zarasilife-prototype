import { Link } from "react-router-dom";
import { usePageTitle } from "../lib/title";

export function NotFoundPage() {
  usePageTitle("Page not found | Zarasi Life");

  return (
    <section className="mx-auto max-w-site px-4 py-20 md:px-8">
      <h1 className="display text-5xl">This page is not in the prototype.</h1>
      <p className="reading mt-5 max-w-measure">
        The review covers four pages: the insights index, Issue 1, the thank-you page, and the store audit.
      </p>
      <Link to="/digital/insights" className="btn mt-8">
        Back to insights
      </Link>
    </section>
  );
}
