import { Link } from "react-router-dom";
import { InPageLink } from "../components/InPageLink";
import { usePageTitle } from "../lib/title";

export function ThanksPage() {
  usePageTitle("You're in | Zarasi Life");

  return (
    <div className="mx-auto max-w-site px-4 py-14 md:px-8 md:py-20">
      <div className="max-w-measure">
        <p className="kicker">Zarasi Life</p>
        <h1 className="display mt-4 text-5xl sm:text-6xl">You’re in.</h1>
        <p className="reading mt-6 max-w-measure">
          The weekly note is yours. Practical product and store-growth ideas, one a week. This prototype did not send
          or store your address.
        </p>
        <InPageLink id="template" className="btn mt-8">
          Download the checkout audit template
        </InPageLink>
        <p className="mt-4 text-base text-muted">Placeholder link. The file is not attached yet.</p>
      </div>

      <section id="template" className="mt-14 max-w-measure">
        <div className="card p-6 sm:p-8">
          <h2 className="display text-4xl">Checkout audit template</h2>
          <p className="reading mt-4">
            This download is a placeholder. No file is included in the prototype. In the real site, the button
            will point at the sheet.
          </p>
        </div>
        <p className="reading mt-8">
          When you want the same checklist walked on your own store, there is one paid offer.{" "}
          <Link to="/digital/commerce-audit" className="link">
            Read about the Zarasi store audit
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
