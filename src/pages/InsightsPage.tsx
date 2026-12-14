import { Link } from "react-router-dom";
import { SignupForm } from "../components/SignupForm";
import { COMING_SOON, ISSUE, LEDE } from "../data/article";
import { asset } from "../lib/paths";
import { usePageTitle } from "../lib/title";

export function InsightsPage() {
  usePageTitle("Insights | Zarasi Life");

  return (
    <div className="mx-auto max-w-site px-4 py-12 md:px-8 md:py-16">
      <header className="max-w-3xl">
        <p className="kicker">Zarasi Life</p>
        <h1 className="display mt-4 text-5xl sm:text-6xl lg:text-7xl">
          Practical ideas for people who run the store.
        </h1>
        <p className="reading mt-6 max-w-measure">
          Practical product and store-growth ideas, one a week.
        </p>
      </header>

      <section className="mt-14" aria-labelledby="insights-heading">
        <h2 id="insights-heading" className="display text-4xl md:text-5xl">
          Insights
        </h2>

        <article className="card mt-8 overflow-hidden">
          <Link to={ISSUE.path} className="grid gap-0 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <img
              src={asset("images/cart-flow.jpg")}
              alt="Illustration of a shopping cart, laptop and phone with a checkout flow ending in a checkmark"
              className="h-56 w-full object-cover sm:h-72 md:h-full md:min-h-80"
            />
            <div className="flex flex-col gap-4 p-6 sm:p-8 md:p-10">
              <p className="kicker">{ISSUE.issue}</p>
              <h3 className="display text-4xl leading-tight">{ISSUE.title}</h3>
              <p className="text-base text-muted">
                <time dateTime={ISSUE.dateTime}>{ISSUE.date}</time>
                <span aria-hidden="true"> · </span>
                {ISSUE.readingTime}
              </p>
              <p className="reading">{LEDE}</p>
              <p className="link mt-auto pt-2 font-semibold">Read the issue</p>
            </div>
          </Link>
        </article>

        <ul className="mt-5 grid gap-5 md:grid-cols-3">
          {COMING_SOON.map((item) => (
            <li key={item.issue} className="card flex flex-col gap-3 p-6 md:p-7">
              <p className="kicker">Coming soon</p>
              <h3 className="text-xl font-semibold leading-snug text-ink">{item.issue}</h3>
              <p className="reading">{item.title}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 max-w-3xl">
        <SignupForm
          id="subscribe"
          heading="One idea a week."
          body="A short note on product and store growth, with the occasional free template. Issue 1’s checkout audit sheet is the first."
          buttonLabel="Subscribe"
        />
      </section>
    </div>
  );
}
