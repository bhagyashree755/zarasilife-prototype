import { Link } from "react-router-dom";
import { Comments } from "../components/Comments";
import { ShareBar } from "../components/ShareBar";
import { SignupForm } from "../components/SignupForm";
import {
  AUDIT_INTRO,
  CHECKLIST,
  ISSUE,
  LEDE,
  ONE_TOOL,
  PHONE_CAPTION,
  SOURCES,
  STAT_AVERAGE,
  STAT_BENCHMARK,
  WHY_GUEST,
  WHY_INDIA,
  WHY_LENGTH,
  WHY_MISSING,
  WHY_REASONS,
} from "../data/article";
import { asset } from "../lib/paths";
import { usePageTitle } from "../lib/title";

function focusSignup() {
  document.getElementById("signup-end")?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => {
    document.getElementById("signup-end-email")?.focus();
  }, 400);
}

export function CheckoutAuditPage() {
  usePageTitle(`${ISSUE.title} | Zarasi Life`);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-16">
      <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold">
        <Link to="/digital/insights" className="hover:text-plum">
          Insights
        </Link>
        <span aria-hidden="true"> · </span>
        {ISSUE.issue}
      </p>
      <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.05] tracking-[-0.02em] text-plum sm:text-5xl md:text-6xl">
        {ISSUE.title}
      </h1>
      <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
        <time dateTime={ISSUE.dateTime}>{ISSUE.date}</time>
        <span aria-hidden="true">·</span>
        <span>{ISSUE.readingTime}</span>
        <span aria-hidden="true">·</span>
        <a
          href={ISSUE.authorHref}
          target="_blank"
          rel="noreferrer"
          className="text-plum underline decoration-gold underline-offset-4"
        >
          {ISSUE.author}
        </a>
      </p>
      <div className="mt-6">
        <ShareBar title={ISSUE.title} />
      </div>

      <figure className="mt-10">
        <img
          src={asset("images/cart-flow.jpg")}
          alt="Illustration of a shopping cart, laptop and phone with a checkout flow ending in a checkmark"
          className="w-full"
        />
      </figure>

      <div className="mt-10 space-y-6 text-[1.05rem] leading-[1.75] text-ink">
        <p className="lede">{LEDE}</p>

        <div className="space-y-5 border-y border-[color:var(--zd-line)] py-8">
          <p>
            <strong className="font-serif text-5xl font-medium leading-none tracking-[-0.02em] text-plum">
              70.22%
            </strong>{" "}
            {STAT_AVERAGE}
          </p>
          <p>
            Baymard’s 2026 benchmark also found that{" "}
            <strong className="font-semibold">59%</strong> {STAT_BENCHMARK}
          </p>
        </div>

        <h2 className="pt-4 font-serif text-3xl tracking-[-0.02em] text-plum sm:text-4xl">
          Why shoppers walk away
        </h2>
        <p>{WHY_REASONS}</p>
        <p>{WHY_MISSING}</p>
        <p>{WHY_LENGTH}</p>
        <p>{WHY_GUEST}</p>
        <p>{WHY_INDIA}</p>
      </div>

      <div className="my-12">
        <SignupForm
          id="signup-mid"
          eyebrow="Midway, if this is useful"
          heading="Get the next idea, and this template."
          body="Subscribe and the thank-you page gives you the checkout audit template. One practical note a week after that."
          buttonLabel="Subscribe"
        />
      </div>

      <div className="space-y-6 text-[1.05rem] leading-[1.75] text-ink">
        <figure>
          <img
            src={asset("images/phone-timer.jpg")}
            alt="Illustration of a phone showing a simple checkout form with a stopwatch beside it"
            className="w-full"
          />
          <figcaption className="mt-3 text-sm text-muted">{PHONE_CAPTION}</figcaption>
        </figure>

        <h2 className="pt-4 font-serif text-3xl tracking-[-0.02em] text-plum sm:text-4xl">
          The 30-minute audit
        </h2>
        <p>{AUDIT_INTRO}</p>

        <figure>
          <img
            src={asset("images/checklist.jpg")}
            alt="Illustration of a clipboard checklist with ticked boxes and a magnifying glass"
            className="w-full"
          />
        </figure>

        <div className="border border-[color:var(--zd-line)] bg-ivory px-5 py-7 sm:px-8">
          <h3 className="font-serif text-2xl tracking-[-0.02em] text-plum">Checkout audit checklist</h3>
          <ul className="mt-5 space-y-3">
            {CHECKLIST.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <span
                  aria-hidden="true"
                  className="mt-1 inline-block h-4 w-4 shrink-0 border border-plum"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <h2 className="pt-4 font-serif text-3xl tracking-[-0.02em] text-plum sm:text-4xl">One tool</h2>
        <p>{ONE_TOOL}</p>

        <div className="border border-[color:var(--zd-line)] bg-cream px-5 py-7 sm:px-8">
          <h3 className="font-serif text-2xl tracking-[-0.02em] text-plum">Want this as a copyable sheet?</h3>
          <p className="mt-3 leading-relaxed text-muted">
            Get the checklist template, free. If you would rather have the audit done for you, the
            paid Zarasi store audit is a separate, fixed-scope offer.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={focusSignup}
              className="bg-plum px-6 py-4 text-center text-[0.7rem] uppercase tracking-[0.2em] text-cream transition-opacity hover:opacity-85 sm:tracking-[0.26em]"
            >
              Get the free template
            </button>
            <Link
              to="/digital/commerce-audit"
              className="px-2 py-3 text-center text-sm text-plum underline decoration-gold underline-offset-4"
            >
              See the paid store audit
            </Link>
          </div>
        </div>
      </div>

      <p className="mt-10 text-sm leading-relaxed text-muted">
        <span className="uppercase tracking-[0.18em] text-gold">Sources: </span>
        {SOURCES.map((source, index) => (
          <span key={source.href}>
            {index > 0 ? " · " : null}
            <a
              href={source.href}
              target="_blank"
              rel="noreferrer"
              className="text-plum underline decoration-gold/70 underline-offset-4"
            >
              {source.label}
            </a>
          </span>
        ))}
      </p>

      <p className="mt-8 font-serif text-2xl text-plum">
        Thanks for reading,
        <br />
        <a
          href={ISSUE.authorHref}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-gold underline-offset-4"
        >
          Shree
        </a>
      </p>

      <div className="mt-12">
        <SignupForm
          id="signup-end"
          eyebrow="The free template"
          heading="Send me the checkout audit template."
          body="Subscribe, and the next page has the download. The file itself is still a placeholder in this prototype."
          buttonLabel="Get the free template"
        />
      </div>

      <section
        id="your-next-step"
        aria-labelledby="next-step-title"
        className="mt-12 border border-[color:var(--zd-line)] bg-ivory"
      >
        <div className="border-b border-[color:var(--zd-line)] px-5 py-6 sm:px-8">
          <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold">Your next step</p>
          <h2
            id="next-step-title"
            className="mt-3 font-serif text-3xl tracking-[-0.02em] text-plum sm:text-4xl"
          >
            Use the sheet, or hand the pass to Zarasi.
          </h2>
        </div>
        <div className="grid md:grid-cols-2">
          <div className="px-5 py-7 sm:px-8">
            <p className="text-[0.62rem] uppercase tracking-[0.28em] text-rose">01 · Free</p>
            <h3 className="mt-3 font-serif text-2xl text-plum">Checkout audit template</h3>
            <p className="mt-3 leading-relaxed text-muted">
              The same ten lines, as a sheet you can copy. Subscribe above and the thank-you page
              holds the download.
            </p>
            <button
              type="button"
              onClick={focusSignup}
              className="mt-5 inline-flex min-h-11 items-center text-[0.7rem] uppercase tracking-[0.2em] text-plum underline decoration-gold underline-offset-4"
            >
              Get the free template
            </button>
          </div>
          <div className="border-t border-[color:var(--zd-line)] px-5 py-7 sm:px-8 md:border-l md:border-t-0">
            <p className="text-[0.62rem] uppercase tracking-[0.28em] text-rose">02 · Paid</p>
            <h3 className="mt-3 font-serif text-2xl text-plum">Zarasi store audit</h3>
            <p className="mt-3 leading-relaxed text-muted">
              One written audit of your store. Fixed scope. No sales call in the offer.
            </p>
            <Link
              to="/digital/commerce-audit"
              className="mt-5 inline-block bg-plum px-6 py-4 text-[0.7rem] uppercase tracking-[0.2em] text-cream transition-opacity hover:opacity-85"
            >
              See the store audit
            </Link>
          </div>
        </div>
      </section>

      <div className="mt-10">
        <ShareBar title={ISSUE.title} />
      </div>

      <Comments />
    </article>
  );
}
