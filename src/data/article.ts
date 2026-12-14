/** Issue 1, kept as written in the newsletter. Stats and sources are exact. */

export const ISSUE = {
  id: "checkout-audit",
  issue: "Issue 1",
  title: "The 30-minute checkout audit",
  date: "Tue 5 Jan 2027",
  dateTime: "2027-01-05",
  readingTime: "4 min read",
  author: "Shree Pagare",
  authorHref: "https://zarasilife.com/team",
  path: "/digital/insights/checkout-audit",
} as const;

export const LEDE =
  "Roughly seven in ten online carts are abandoned before purchase. Most of the reasons shoppers give are about cost, trust and friction, not button colours, which means you can spot them yourself in about half an hour.";

export const STAT_AVERAGE =
  "is the documented average cart abandonment rate, across 50 studies in Baymard Institute’s list (last updated 28 October 2026). Individual studies range from 55% to 84%, so treat it as typical, not as a forecast for your store.";

export const STAT_BENCHMARK =
  "of leading desktop checkouts are “mediocre” or worse. Only 2% rate as “good”.";

export const WHY_REASONS =
  "Setting aside the 42% who were “just browsing”, the top reasons US shoppers gave Baymard were: extra costs too high (40%), slow delivery (20%), not trusting the site with card details (19%), being forced to create an account (18%), and a checkout that was too long or complicated (17%). Shoppers could pick more than one reason.";

export const WHY_MISSING =
  "Notice what is missing: nobody said the button was the wrong colour. Almost every reason is about cost, time, trust or friction, so that is where I look first.";

export const WHY_LENGTH =
  "On length, Baymard’s testing suggests a good checkout needs only 12 to 14 form elements, while the average US checkout in its benchmark shows 23.48 by default. It says a 20 to 60% reduction is usually possible.";

export const WHY_GUEST =
  "So should guest checkout be the default? With 18% abandoning because a site wanted an account, I would offer guest checkout and invite people to create an account after the purchase, with a clear reason to do it.";

export const WHY_INDIA =
  "If you sell in India, treat these as hypotheses to test against your own funnel data. CSEP’s India E-Commerce Report 2026 describes an almost 50% reliance on cash on delivery, so payment and delivery habits may differ from the US and Europe.";

export const AUDIT_INTRO =
  "Buy something from your own store on your phone, on mobile data, not office wi-fi. Then answer each line with yes or no.";

export const CHECKLIST = [
  "I can see shipping and tax before I enter my address.",
  "The total on the last step is the total I expected.",
  "Returns and refund terms are visible from the cart.",
  "The payment step looks trustworthy and names its providers.",
  "Guest checkout is offered, with no hard push to create an account.",
  "I counted the form fields. Could I remove a third of them?",
  "Any fee has a name and a reason.",
  "A delivery estimate appears before I pay.",
  "A declined card gives a clear next step.",
  "Errors tell me what to fix in plain words, and the page works with one thumb.",
] as const;

export const ONE_TOOL =
  "Your phone’s screen recorder. Record yourself buying from your own store, then watch it back. You will notice hesitations in the recording that you did not feel while doing it.";

export const PHONE_CAPTION = "Set a timer, then buy from your own store on your phone.";

export const SOURCES = [
  {
    label: "Baymard: cart abandonment rate statistics",
    href: "https://baymard.com/lists/cart-abandonment-rate",
  },
  {
    label: "Baymard: Checkout UX 2026",
    href: "https://baymard.com/research-articles/current-state-of-checkout-ux",
  },
  {
    label: "Baymard: reasons for abandonment",
    href: "https://baymard.com/research-articles/ecommerce-checkout-usability-report-and-benchmark",
  },
  {
    label: "CSEP: India E-Commerce Report 2026",
    href: "https://csep.org/wp-content/uploads/2026/07/India-E-Commerce-Report-2026-1.pdf",
  },
] as const;

export const COMING_SOON = [
  {
    issue: "Issue 2",
    title: "What the delivery promise is doing to the cart",
  },
  {
    issue: "Issue 3",
    title: "Guest checkout, and the account you ask for afterwards",
  },
  {
    issue: "Issue 4",
    title: "Name the fee before the last step",
  },
] as const;
