import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { InPageLink } from "../components/InPageLink";
import { usePageTitle } from "../lib/title";

const DELIVERABLES = [
  {
    title: "A phone pass of your checkout",
    body: "We buy, or walk as far as the payment step, on a phone over mobile data. The recording is part of the note.",
  },
  {
    title: "A written findings note",
    body: "Cost, trust and friction, in plain words. Each finding says what we saw and why it matters.",
  },
  {
    title: "A short list of fixes",
    body: "Ordered so a developer or agency can pick them up. Not a retained project, and not a slide deck.",
  },
  {
    title: "One round of email questions",
    body: "After you have read the note. The offer stops there.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Book",
    body: "Tell us the store URL and what already hurts. The price on this page is what you pay. It is still a placeholder.",
  },
  {
    n: "02",
    title: "We shop it",
    body: "A phone, a timer, and the same checklist as Issue 1. We watch the recording back.",
  },
  {
    n: "03",
    title: "You get the note",
    body: "A written audit, fixed in scope. There is no sales call in this offer.",
  },
];

const FINDINGS = [
  {
    area: "Cost",
    level: "high",
    label: "High impact",
    finding: "Shipping appears only after the address step. The last total is not the total the cart showed.",
  },
  {
    area: "Trust",
    level: "high",
    label: "High impact",
    finding: "The payment step names no provider. Returns are two menus away from the cart.",
  },
  {
    area: "Friction",
    level: "medium",
    label: "Medium impact",
    finding: "An account is required before payment, and the form asks for more than the order needs.",
  },
];

const FAQS = [
  {
    q: "How much does it cost?",
    a: "The price is not set. It is shown on this page as ₹[price] until it is decided.",
  },
  {
    q: "What do I actually get?",
    a: "A written audit of one store: the phone pass, the findings, a short fix list, and one round of email questions.",
  },
  {
    q: "How is this different from the free template?",
    a: "The template is the checklist you fill in yourself. The paid audit is Zarasi doing that pass and writing it up.",
  },
  {
    q: "Does my store have to be on Magento?",
    a: "No. The pass is what a shopper goes through. The platform can be noted. It is not a condition of the offer.",
  },
  {
    q: "Is there a free 30-minute call?",
    a: "Not as the way to buy this. A free 30-minute call is a separate idea, and it is still undecided. It is not the offer on this page.",
  },
  {
    q: "How soon does the note arrive?",
    a: "Turnaround will be stated with the price. It is not set in this prototype.",
  },
];

export function CommerceAuditPage() {
  usePageTitle("Store audit | Zarasi Life");
  const [booked, setBooked] = useState(false);

  function onBook(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Prototype only. Booking and payment are not connected.
    // In production this is where a checkout or booking request would be created.
    // Do not add a payment secret to this client.
    setBooked(true);
  }

  return (
    <div className="mx-auto max-w-site px-4 py-12 md:px-8 md:py-16">
      <header className="max-w-3xl">
        <p className="kicker">Zarasi store audit</p>
        <h1 className="display mt-4 text-5xl sm:text-6xl lg:text-7xl">A written audit of your store. One offer.</h1>
        <p className="reading mt-6 max-w-measure">
          Checkout, cost, trust and friction. Reviewed on a phone, returned as a fixed-scope note you can hand to the
          person who will fix it.
        </p>
        <p className="rule-accent mt-8 inline-block pt-4">
          <span className="block text-sm font-semibold text-ink">Price</span>
          <span className="mt-1 block text-4xl font-semibold tracking-tight text-ink">₹[price]</span>
          <span className="mt-1 block text-base text-muted">Placeholder. Not set yet.</span>
        </p>
        <p className="mt-8 max-w-measure text-base leading-7 text-ink">
          <InPageLink id="free-call" className="link">
            A free 30-minute call
          </InPageLink>{" "}
          is not this offer. Whether to keep one is still undecided.
        </p>
      </header>

      <section className="mt-16 max-w-3xl">
        <h2 className="display text-4xl md:text-5xl">The problem</h2>
        <div className="reading mt-6 max-w-measure space-y-5">
          <p>
            Most carts leave before they pay. The reasons are rarely the button colour. Shoppers cite extra cost, slow
            delivery, trust, a forced account, and a checkout that runs too long. You can see the obvious breaks
            yourself in half an hour.{" "}
            <Link to="/digital/insights/checkout-audit" className="link">
              Issue 1 is that half hour
            </Link>
            , with the numbers left as published.
          </p>
          <p>
            The paid audit is for when you want that pass done for you, written down, and limited to a single store. It
            is not a discovery call, and it is not an open-ended project.
          </p>
        </div>
      </section>

      <section className="mt-16 max-w-3xl" aria-labelledby="deliverables-heading">
        <h2 id="deliverables-heading" className="display text-4xl md:text-5xl">
          What you get
        </h2>
        <p className="reading mt-4">Four things, then it stops.</p>
        <ol className="mt-6 divide-y divide-line border-y border-line">
          {DELIVERABLES.map((item, index) => (
            <li key={item.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 py-6">
              <span className="pt-1 text-sm font-semibold text-accent">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-xl font-semibold leading-snug text-ink">{item.title}</h3>
                <p className="reading mt-2">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 max-w-3xl">
        <h2 className="display text-4xl md:text-5xl">How it works</h2>
        <p className="reading mt-4">Three steps.</p>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.n} className="card p-6">
              <p className="text-sm font-semibold text-accent">{step.n}</p>
              <h3 className="mt-3 text-xl font-semibold text-ink">{step.title}</h3>
              <p className="reading mt-3">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <h2 className="display text-4xl md:text-5xl">Sample findings preview</h2>
        <p className="reading mt-4 max-w-measure">
          What the note looks like. Sample. Not a real store. Not a client.
        </p>
        <ul className="mt-8 grid gap-4 lg:grid-cols-3">
          {FINDINGS.map((item) => (
            <li key={item.area} className="card p-6">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-semibold text-ink">{item.area}</h3>
                <span className={`tag tag-${item.level}`}>
                  <span className="tag-dot" aria-hidden="true" />
                  {item.label}
                </span>
              </div>
              <p className="reading mt-3">{item.finding}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 max-w-3xl">
        <h2 className="display text-4xl md:text-5xl">Before you book</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-2">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-4 py-3 text-lg font-semibold text-ink">
                {item.q}
                <span className="text-accent group-open:hidden" aria-hidden="true">
                  +
                </span>
                <span className="hidden text-accent group-open:inline" aria-hidden="true">
                  –
                </span>
              </summary>
              <p className="reading max-w-measure pb-4">{item.a}</p>
            </details>
          ))}
        </div>
        <p id="free-call" className="mt-8 max-w-measure text-base leading-7 text-ink">
          The live site still mentions a free 30-minute call. On this page it stays a side note. Keeping or dropping
          that call is an open decision.
        </p>
      </section>

      <section id="book" className="mt-16 max-w-xl">
        <div className="card p-6 sm:p-8">
          <h2 className="display text-4xl">Book the paid audit</h2>
          <p className="rule-accent mt-4 inline-block pt-3 text-3xl font-semibold text-ink">
            ₹[price]
            <span className="mt-1 block text-base font-normal text-muted">Placeholder. Not set yet.</span>
          </p>
          <p className="mt-4 text-base leading-7 text-ink">Nothing on this form is sent. Payment is not connected.</p>
          {booked ? (
            <p className="reading mt-8 border border-line bg-bg px-4 py-5" role="status">
              This is a prototype. Nothing was booked and nothing was sent. When the price is set, this is where
              payment and confirmation will go.
            </p>
          ) : (
            <form onSubmit={onBook} method="post" className="mt-8 space-y-5">
              <div>
                <label htmlFor="book-name" className="mb-2 block text-sm font-semibold text-ink">
                  Name
                </label>
                <input id="book-name" name="name" required autoComplete="name" className="field" />
              </div>
              <div>
                <label htmlFor="book-email" className="mb-2 block text-sm font-semibold text-ink">
                  Email
                </label>
                <input id="book-email" name="email" type="email" required autoComplete="email" className="field" />
              </div>
              <div>
                <label htmlFor="book-store" className="mb-2 block text-sm font-semibold text-ink">
                  Store URL
                </label>
                <input id="book-store" name="store" type="url" required placeholder="https://" className="field" />
              </div>
              <button type="submit" className="btn">
                Book the paid audit
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
