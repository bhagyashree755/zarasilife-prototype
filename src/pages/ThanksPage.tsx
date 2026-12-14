import { Link } from "react-router-dom";
import { usePageTitle } from "../lib/title";

export function ThanksPage() {
  usePageTitle("You're in | Zarasi Life");

  return (
    <>
      <section className="relative overflow-hidden bg-cream">
        <div className="zd-aurora" aria-hidden="true" />
        <div className="relative mx-auto max-w-site px-4 py-16 md:px-10 md:py-28 xl:px-16">
          <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold sm:tracking-[0.34em]">
            Zarasi Life
          </p>
          <h1 className="mt-5 max-w-3xl font-serif text-[2.4rem] leading-[1.05] tracking-[-0.02em] text-plum sm:text-6xl">
            You’re in.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            The weekly note is yours. Practical product and store-growth ideas, one a week. This
            prototype did not send or store your address.
          </p>
          <a
            href="#template"
            className="mt-10 inline-block bg-plum px-6 py-4 text-center text-[0.7rem] uppercase tracking-[0.2em] text-cream transition-opacity hover:opacity-85 sm:px-8 sm:tracking-[0.26em]"
          >
            Download the checkout audit template
          </a>
          <p className="mt-4 text-sm text-muted">Placeholder link. The file is not attached yet.</p>
        </div>
      </section>

      <section id="template" className="mx-auto max-w-site px-4 py-14 md:px-10 md:py-20 xl:px-16">
        <div className="max-w-2xl border border-[color:var(--zd-line)] bg-ivory p-6 sm:p-10">
          <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold">Placeholder</p>
          <h2 className="mt-3 font-serif text-3xl tracking-[-0.02em] text-plum sm:text-4xl">
            Checkout audit template
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            This download is a placeholder (<code>#template</code>). No file is included in the
            prototype. In the real site, the button will point at the sheet.
          </p>
        </div>

        <div className="mt-10 max-w-2xl">
          <p className="text-base leading-relaxed text-muted">
            When you want the same checklist walked on your own store, there is one paid offer.{" "}
            <Link
              to="/digital/commerce-audit"
              className="text-plum underline decoration-gold underline-offset-4"
            >
              Read about the Zarasi store audit
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
