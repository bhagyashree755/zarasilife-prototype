import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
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
    finding: "Shipping appears only after the address step. The last total is not the total the cart showed.",
  },
  {
    area: "Trust",
    finding: "The payment step names no provider. Returns are two menus away from the cart.",
  },
  {
    area: "Friction",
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
    <>
      <section className="relative overflow-hidden bg-cream">
        <div className="zd-aurora" aria-hidden="true" />
        <div className="relative mx-auto max-w-site px-4 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20 xl:px-16">
          <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold sm:tracking-[0.34em]">
            Zarasi store audit
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-[2.2rem] leading-[1.05] tracking-[-0.02em] text-plum sm:text-5xl lg:text-[4.25rem]">
            A written audit of your store. One offer.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            Checkout, cost, trust and friction. Reviewed on a phone, returned as a fixed-scope
            note you can hand to the person who will fix it.
          </p>
          <p className="mt-8 inline-flex items-baseline gap-3 border border-gold/70 bg-ivory px-4 py-3">
            <span className="font-sans text-3xl font-medium tracking-normal text-plum">₹[price]</span>
            <span className="text-[0.66rem] uppercase tracking-[0.18em] text-gold">Placeholder</span>
          </p>
          <div className="mt-8">
            <a
              href="#book"
              className="inline-block bg-plum px-6 py-4 text-center text-[0.7rem] uppercase tracking-[0.2em] text-cream transition-opacity hover:opacity-85 sm:px-8 sm:tracking-[0.26em]"
            >
              Book the paid audit
            </a>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            <a href="#free-call" className="underline decoration-gold underline-offset-4">
              A free 30-minute call
            </a>{" "}
            is not this offer. Whether to keep one is still undecided.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-site px-4 py-16 md:px-10 md:py-24 xl:px-16">
        <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold sm:tracking-[0.34em]">
          The problem
        </p>
        <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-tight tracking-[-0.02em] text-plum sm:text-5xl">
          Most carts leave before they pay. The reasons are rarely the button colour.
        </h2>
        <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-muted md:text-lg">
          <p>
            Shoppers cite extra cost, slow delivery, trust, a forced account, and a checkout that
            runs too long. You can see the obvious breaks yourself in half an hour.{" "}
            <Link
              to="/digital/insights/checkout-audit"
              className="text-plum underline decoration-gold underline-offset-4"
            >
              Issue 1 is that half hour
            </Link>
            , with the numbers left as published.
          </p>
          <p>
            The paid audit is for when you want that pass done for you, written down, and limited
            to a single store. It is not a discovery call, and it is not an open-ended project.
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-site px-4 py-16 md:px-10 md:py-24 xl:px-16">
          <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold sm:tracking-[0.34em]">
            What you get
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl tracking-[-0.02em] text-plum sm:text-5xl">
            Four things, then it stops.
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {DELIVERABLES.map((item, index) => (
              <li key={item.title} className="border border-[color:var(--zd-line)] bg-ivory p-7 sm:p-9">
                <p className="text-[0.62rem] tracking-[0.3em] text-rose">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-serif text-2xl tracking-[-0.02em] text-plum">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-site px-4 py-16 md:px-10 md:py-24 xl:px-16">
        <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold sm:tracking-[0.34em]">
          How it works
        </p>
        <h2 className="mt-4 font-serif text-4xl tracking-[-0.02em] text-plum sm:text-5xl">
          Three steps.
        </h2>
        <ol className="mt-10 grid gap-px bg-[color:var(--zd-line)] md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.n} className="bg-ivory p-7 sm:p-8">
              <p className="font-serif text-5xl text-rose/70">{step.n}</p>
              <h3 className="mt-4 text-[0.7rem] uppercase tracking-[0.28em] text-plum">{step.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-plum text-cream">
        <div className="mx-auto max-w-site px-4 py-16 md:px-10 md:py-24 xl:px-16">
          <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold sm:tracking-[0.34em]">
            Sample findings preview
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl tracking-[-0.02em] sm:text-5xl">
            What the note looks like.
          </h2>
          <p className="mt-4 max-w-2xl text-sm uppercase tracking-[0.16em] text-gold">
            Sample. Not a real store. Not a client.
          </p>
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {FINDINGS.map((item) => (
              <li key={item.area} className="border border-white/20 bg-white/5 p-7">
                <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold">{item.area}</p>
                <p className="mt-4 font-serif text-2xl leading-snug">{item.finding}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 md:py-24">
        <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold sm:tracking-[0.34em]">FAQ</p>
        <h2 className="mt-4 font-serif text-4xl tracking-[-0.02em] text-plum sm:text-5xl">
          Before you book.
        </h2>
        <div className="mt-8 divide-y divide-[color:var(--zd-line)] border-y border-[color:var(--zd-line)]">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 font-serif text-2xl tracking-[-0.02em] text-plum">
                {item.q}
                <span className="font-sans text-sm text-gold group-open:hidden" aria-hidden="true">
                  +
                </span>
                <span className="hidden font-sans text-sm text-gold group-open:inline" aria-hidden="true">
                  –
                </span>
              </summary>
              <p className="mt-3 max-w-xl leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
        <p id="free-call" className="mt-8 text-sm leading-relaxed text-muted">
          The live site still mentions a free 30-minute call. On this page it stays a side note.
          Keeping or dropping that call is an open decision.
        </p>
      </section>

      <section id="book" className="bg-cream">
        <div className="mx-auto max-w-site px-4 py-16 md:px-10 md:py-24 xl:px-16">
          <div className="mx-auto max-w-xl border border-[color:var(--zd-line)] bg-ivory p-6 sm:p-10">
            <p className="text-[0.66rem] uppercase tracking-[0.28em] text-gold">Book</p>
            <h2 className="mt-3 font-serif text-4xl tracking-[-0.02em] text-plum">
              Book the paid audit
            </h2>
            <p className="mt-3 font-sans text-3xl font-medium text-plum">
              ₹[price]{" "}
              <span className="font-sans text-xs font-normal uppercase tracking-[0.16em] text-gold">
                Placeholder
              </span>
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Nothing on this form is sent. Payment is not connected.
            </p>
            {booked ? (
              <p className="mt-8 border border-gold/60 bg-cream px-4 py-5 leading-relaxed text-plum" role="status">
                This is a prototype. Nothing was booked and nothing was sent. When the price is
                set, this is where payment and confirmation will go.
              </p>
            ) : (
              <form onSubmit={onBook} method="post" action="#book" className="mt-8 space-y-6">
                <div>
                  <label htmlFor="book-name" className="text-[0.66rem] uppercase tracking-[0.22em] text-muted">
                    Name
                  </label>
                  <input
                    id="book-name"
                    name="name"
                    required
                    autoComplete="name"
                    className="mt-2 w-full border-b border-[color:var(--zd-line)] bg-transparent py-3 text-base focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="book-email" className="text-[0.66rem] uppercase tracking-[0.22em] text-muted">
                    Email
                  </label>
                  <input
                    id="book-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className="mt-2 w-full border-b border-[color:var(--zd-line)] bg-transparent py-3 text-base focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="book-store" className="text-[0.66rem] uppercase tracking-[0.22em] text-muted">
                    Store URL
                  </label>
                  <input
                    id="book-store"
                    name="store"
                    type="url"
                    required
                    placeholder="https://"
                    className="mt-2 w-full border-b border-[color:var(--zd-line)] bg-transparent py-3 text-base focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-plum px-6 py-4 text-[0.7rem] uppercase tracking-[0.2em] text-cream transition-opacity hover:opacity-85 sm:px-8 sm:tracking-[0.26em]"
                >
                  Book the paid audit
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
