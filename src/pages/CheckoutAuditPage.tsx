import { Link } from "react-router-dom";
import { Comments } from "../components/Comments";
import { InPageLink } from "../components/InPageLink";
import { ReadingProgress } from "../components/ReadingProgress";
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

export function CheckoutAuditPage() {
  usePageTitle(`${ISSUE.title} | Zarasi Life`);

  return (
    <>
      <ReadingProgress targetId="article" />
      <article id="article" className="mx-auto max-w-measure px-4 py-12 md:py-16">
        <p className="text-base text-muted">
          <Link to="/digital/insights" className="link">
            Insights
          </Link>
          <span aria-hidden="true"> · </span>
          {ISSUE.issue}
        </p>
        <h1 className="display mt-4 text-5xl sm:text-6xl">{ISSUE.title}</h1>
        <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-base text-ink">
          <time dateTime={ISSUE.dateTime}>{ISSUE.date}</time>
          <span aria-hidden="true">·</span>
          <span>{ISSUE.readingTime}</span>
          <span aria-hidden="true">·</span>
          <a href={ISSUE.authorHref} target="_blank" rel="noreferrer" className="link">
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

        <div className="prose-article mt-10">
          <p>{LEDE}</p>

          <div className="rule-accent mt-10 space-y-5 pt-6">
            <p>
              <span className="display block text-6xl leading-none">70.22%</span>
              <span className="mt-3 block">{STAT_AVERAGE}</span>
            </p>
            <p>
              Baymard’s 2026 benchmark also found that <strong className="font-semibold">59%</strong> {STAT_BENCHMARK}
            </p>
          </div>

          <h2>Why shoppers walk away</h2>
          <p>{WHY_REASONS}</p>
          <p>{WHY_MISSING}</p>
          <p>{WHY_LENGTH}</p>
          <p>{WHY_GUEST}</p>
          <p>{WHY_INDIA}</p>

          <figure className="mt-10">
            <img
              src={asset("images/phone-timer.jpg")}
              alt="Illustration of a phone showing a simple checkout form with a stopwatch beside it"
              className="w-full"
            />
            <figcaption className="mt-3 text-base text-muted">{PHONE_CAPTION}</figcaption>
          </figure>

          <h2>The 30-minute audit</h2>
          <p>{AUDIT_INTRO}</p>

          <figure className="mt-8">
            <img
              src={asset("images/checklist.jpg")}
              alt="Illustration of a clipboard checklist with ticked boxes and a magnifying glass"
              className="w-full"
            />
          </figure>

          <figure className="flow">
            <figcaption className="kicker">Annotated checkout</figcaption>
            <p className="mt-2 text-base leading-snug text-ink">
              A map of the moment the checklist is about. Not a new statistic.
            </p>
            <ol>
              <li>
                <span className="n">1</span>
                <span>
                  <span className="step-name">Cart</span>
                  <span className="step-note">Shopper still expects this total.</span>
                </span>
              </li>
              <li className="marked">
                <span className="n">2</span>
                <span>
                  <span className="step-name">Address</span>
                  <span className="step-note">Shipping and tax should already be visible.</span>
                </span>
              </li>
              <li>
                <span className="n">3</span>
                <span>
                  <span className="step-name">Pay</span>
                  <span className="step-note">The last total should be the one they expected.</span>
                </span>
              </li>
            </ol>
          </figure>

          <h3>Checkout audit checklist</h3>
          <ul className="audit-sheet">
            {CHECKLIST.map((item) => (
              <li key={item}>
                <span aria-hidden="true" className="audit-mark" />
                <span>{item}</span>
                <span className="yn">Yes / No</span>
              </li>
            ))}
          </ul>
          <aside className="fix-box">
            <p className="kicker">Fix it in 10 minutes</p>
            <p className="mt-2">
              Start with three lines from the checklist. The rest of the pass can wait.
            </p>
            <ol className="mt-3 list-decimal space-y-2 pl-5">
              <li>I can see shipping and tax before I enter my address.</li>
              <li>Guest checkout is offered, with no hard push to create an account.</li>
              <li>Any fee has a name and a reason.</li>
            </ol>
          </aside>

          <h2>One tool</h2>
          <p>{ONE_TOOL}</p>
        </div>

        <div className="mt-12">
          <SignupForm
            id="subscribe"
            heading="Want this as a copyable sheet?"
            body="Get the checklist template, free. If you would rather have the audit done for you, the paid Zarasi store audit is a separate, fixed-scope offer."
            buttonLabel="Get the free template"
          />
        </div>

        <p className="mt-10 text-base leading-7 text-ink">
          <span className="font-semibold">Sources: </span>
          {SOURCES.map((source, index) => (
            <span key={source.href}>
              {index > 0 ? " · " : null}
              <a href={source.href} target="_blank" rel="noreferrer" className="link">
                {source.label}
              </a>
            </span>
          ))}
        </p>

        <p className="reading mt-8">
          Thanks for reading,
          <br />
          <a href={ISSUE.authorHref} target="_blank" rel="noreferrer" className="link">
            Shree
          </a>
        </p>

        <section id="your-next-step" aria-labelledby="next-step-title" className="card mt-12">
          <div className="border-b border-line px-5 py-6 sm:px-8">
            <h2 id="next-step-title" className="display text-4xl">
              Your next step
            </h2>
            <p className="reading mt-3">Use the sheet, or hand the pass to Zarasi.</p>
          </div>
          <div className="grid md:grid-cols-2">
            <div className="px-5 py-7 sm:px-8">
              <h3 className="text-xl font-semibold text-ink">Checkout audit template</h3>
              <p className="reading mt-3">
                The same ten lines, as a sheet you can copy. The form above is the subscribe step, and the thank-you
                page holds the download.
              </p>
              <InPageLink id="subscribe" className="link mt-4 inline-flex min-h-11 items-center font-semibold">
                Get the free template
              </InPageLink>
            </div>
            <div className="border-t border-line px-5 py-7 sm:px-8 md:border-l md:border-t-0">
              <h3 className="text-xl font-semibold text-ink">Zarasi store audit</h3>
              <p className="reading mt-3">
                One written audit of your store. Fixed scope. No sales call in the offer.
              </p>
              <Link to="/digital/commerce-audit" className="link mt-4 inline-flex min-h-11 items-center font-semibold">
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
    </>
  );
}
