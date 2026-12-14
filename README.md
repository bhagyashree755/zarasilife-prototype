# Zarasi Life — content funnel prototype

A clickable prototype of a website-first content funnel for [Zarasi Life](https://zarasilife.com). It exists so Shree can review the design and the path from article → newsletter → free template → paid store audit.

This repository does not change the live site. The live app stays on Lovable. Nothing here is wired to beehiiv, analytics, a payment provider, or a database.

**Prototype:** https://bhagyashree755.github.io/zarasilife-prototype/

Stack: Vite, React, TypeScript, Tailwind. Routes use `BrowserRouter` with base `/zarasilife-prototype/`. GitHub Pages serves `404.html` (a copy of `index.html`) so deep links resolve.

## Pages

| Path | What it is |
| --- | --- |
| `/digital/insights` | Blog index. Issue 1 is the real article. Issues 2–4 are marked Coming soon. Newsletter signup at the bottom. |
| `/digital/insights/checkout-audit` | Issue 1, “The 30-minute checkout audit” (Tue 5 Jan 2027, Shree Pagare). Stats and sources are the newsletter text. Signup sits mid-article and again at the end. Share: LinkedIn, X, WhatsApp, copy link. “Your next step” offers the free template, then the paid store audit. |
| `/subscribe/thanks` | Thank-you page. Says they’re in. “Download the checkout audit template” points at `#template` and is labelled a placeholder. One soft link to the paid audit. |
| `/digital/commerce-audit` | Single-offer paid audit. Problem, deliverables, three steps, a sample findings preview (not a real store), FAQ, and one primary action: **Book the paid audit**. Price is `₹[price]`. |

`/` redirects to `/digital/insights`.

Signup forms only route to `/subscribe/thanks`. They do not post anywhere. The spot to replace is marked `BEEHIIV` in `src/components/SignupForm.tsx` (beehiiv embed, or a server-side call to the beehiiv subscriptions API). Do not put a beehiiv API key in the client.

The author name links to the team page on the real site: https://zarasilife.com/team

“Reply audit to this email” is not used. Those lines are a **Get the free template** button, which focuses the signup form. The thank-you page is where the download sits.

## Open decisions

1. **Comments.** This prototype uses an example comment thread, clearly labelled Example. Nothing is posted. The final tool is still undecided: **Hyvor Talk**, or comments built into the site. giscus on GitHub Discussions is a possible free stand-in for the prototype only; it is not the decision. Using it needs GitHub Discussions turned on and the [giscus GitHub App](https://github.com/apps/giscus) installed on this repo.
2. **Audit price.** Shown as `₹[price]` because it is not set. Turnaround is not stated for the same reason.
3. **Free 30-minute call.** It is not the main call to action. It appears once, as a small text link, and again as a short note in the FAQ. Whether to keep that call is still pending. The live commerce page currently leads with it; this prototype does not.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173/zarasilife-prototype/`.

```bash
npm run build
npm run preview
```

## GitHub Pages

`.github/workflows/pages.yml` builds on every push to `main` and deploys the `dist` folder with GitHub Actions.

Pages could not be switched on from this prototype (the GitHub connection cannot change repository settings). Shree needs to set the source once, or the deploy workflow fails before it can publish:

1. Open https://github.com/bhagyashree755/zarasilife-prototype/settings/pages
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. If a deploy has already failed, open https://github.com/bhagyashree755/zarasilife-prototype/actions and re-run **Deploy GitHub Pages**.

No custom domain is configured. Do not add a `CNAME` for zarasilife.com.

GitHub Discussions is also off, and it could not be enabled from here. The article uses example comments, so Discussions is not required for this review. To turn it on later: **Settings → General → Features → Discussions**. giscus would also need the [giscus app](https://github.com/apps/giscus) installed on this repo. That is separate from the open decision between Hyvor Talk and comments built into the site.

## How to port this into Lovable

Do this only after the flow is accepted. Do not paste this prototype over the live Lovable project until then.

1. In the Lovable app (Vite + React + TypeScript + Tailwind, already the stack), add the same four routes. Lovable serves from `/`, so remove `base` in `vite.config.ts`, `routerBasename()`, and the `404.html` copy in the build. Keep `BrowserRouter` without a basename.
2. Copy `src/components`, `src/pages`, `src/data/article.ts`, and the colour / type tokens in `tailwind.config.js` and `src/index.css`. The tokens match the live digital page: plum `#4a1238`, burgundy `#5c183d`, rose `#b85c82`, cream `#fbf7f3`, ivory `#fffdfc`, ink `#211a20`, muted `#6f646c`, gold `#b88a52`, Cormorant for headings, Inter for text.
3. Remove the “Prototype for review” banner.
4. Replace `SignupForm`’s `navigate("/subscribe/thanks")` with the beehiiv embed or a server function that calls beehiiv. Keep the thank-you route.
5. Point **Download the checkout audit template** at the real file. Delete the `#template` placeholder note.
6. Replace `₹[price]` when the price is decided, and decide the free 30-minute call before copying that link.
7. Replace `Comments` with Hyvor Talk or the site’s own comments. Delete the example threads.
8. The booking form on `/digital/commerce-audit` only sets local state. Connect it to whatever will take payment. Do not ship a secret in the client.
9. Header **About** and **Team** currently point at the live site. Inside Lovable they should point at the real in-app routes (`/team`, and the digital page sections).
10. There is no analytics in this repo on purpose. Add it in Lovable only under the existing consent pattern. Do not copy a measurement ID into this prototype.

## What this repo deliberately leaves out

- No Lovable project changes, and no deploy to the live host.
- No analytics, pixels, or consent-banner scripts.
- No real form posts, beehiiv calls, or payment calls.
- No API keys or other secrets.
