import { Link } from "react-router-dom";
import { usePageTitle } from "../lib/title";
import { asset } from "../lib/paths";
import { COMING_SOON, ISSUE, LEDE } from "../data/article";
import { SignupForm } from "../components/SignupForm";

export function InsightsPage() {
  usePageTitle("Insights | Zarasi Life");

  return (
    <>
      <section className="relative overflow-hidden bg-cream">
        <div className="zd-aurora" aria-hidden="true" />
        <div className="relative mx-auto max-w-site px-4 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16 xl:px-16">
          <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold sm:tracking-[0.34em]">
            Zarasi Life
          </p>
          <h1 className="mt-5 max-w-3xl font-serif text-[2.1rem] leading-[1.05] tracking-[-0.02em] text-plum sm:text-5xl lg:text-[4.25rem]">
            Practical ideas for people who run the store.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Practical product and store-growth ideas, one a week.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-site px-4 py-14 md:px-10 md:py-20 xl:px-16">
        <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold sm:tracking-[0.34em]">
          The notes
        </p>
        <h2 className="mt-4 font-serif text-4xl tracking-[-0.02em] text-plum sm:text-5xl">
          Insights
        </h2>

        <article className="mt-10 border border-[color:var(--zd-line)] bg-ivory transition duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-card">
          <Link to={ISSUE.path} className="grid gap-0 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <img
              src={asset("images/cart-flow.jpg")}
              alt="Illustration of a shopping cart, laptop and phone with a checkout flow ending in a checkmark"
              className="h-56 w-full object-cover sm:h-72 md:h-full"
            />
            <div className="p-6 sm:p-8 md:p-10">
              <p className="text-[0.62rem] uppercase tracking-[0.28em] text-rose">{ISSUE.issue}</p>
              <h3 className="mt-3 font-serif text-3xl leading-tight tracking-[-0.02em] text-plum sm:text-4xl">
                {ISSUE.title}
              </h3>
              <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">
                <time dateTime={ISSUE.dateTime}>{ISSUE.date}</time>
                <span aria-hidden="true"> · </span>
                {ISSUE.readingTime}
              </p>
              <p className="mt-5 leading-relaxed text-muted">{LEDE}</p>
              <p className="mt-6 text-[0.7rem] uppercase tracking-[0.22em] text-plum">Read the issue</p>
            </div>
          </Link>
        </article>

        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {COMING_SOON.map((item, index) => (
            <li key={item.issue} className="border border-dashed border-[color:var(--zd-line)] bg-ivory p-7">
              <p className="text-[0.62rem] uppercase tracking-[0.28em] text-rose">
                {String(index + 2).padStart(2, "0")}
              </p>
              <p className="mt-4 text-[0.66rem] uppercase tracking-[0.22em] text-gold">Coming soon</p>
              <h3 className="mt-3 font-serif text-2xl leading-tight tracking-[-0.02em] text-plum">
                {item.issue}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{item.title}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="subscribe" className="bg-cream">
        <div className="mx-auto max-w-site px-4 py-14 md:px-10 md:py-20 xl:px-16">
          <SignupForm
            id="signup-index"
            heading="One idea a week."
            body="A short note on product and store growth, with the occasional free template. Issue 1’s checkout audit sheet is the first."
            buttonLabel="Subscribe"
          />
        </div>
      </section>
    </>
  );
}
