import { Link } from "react-router-dom";
import { asset } from "../lib/paths";

const quiet = "text-sm text-[color-mix(in_oklab,var(--zd-cream)_80%,transparent)] hover:text-cream";

export function Footer() {
  return (
    <footer className="bg-plum py-16 text-cream">
      <div className="mx-auto grid max-w-site gap-10 px-4 md:px-10 xl:px-16">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 md:gap-16">
          <p className="min-w-0 font-serif text-2xl leading-tight tracking-[-0.02em] text-[color-mix(in_oklab,var(--zd-cream)_85%,transparent)] md:text-4xl">
            <span className="block">Practical product</span>
            <span className="block">and store-growth ideas,</span>
            <span className="block">one a week.</span>
          </p>
          <img
            src={asset("zd-badge.png")}
            alt="Zarasi Digital"
            width={128}
            height={128}
            className="h-auto w-20 shrink-0 justify-self-end md:w-32"
          />
        </div>
        <ul className="space-y-3">
          <li>
            <Link className={quiet} to="/digital/insights">
              Insights
            </Link>
          </li>
          <li>
            <Link className={quiet} to="/digital/insights/checkout-audit">
              Issue 1 · Checkout audit
            </Link>
          </li>
          <li>
            <Link className={quiet} to="/digital/commerce-audit">
              Commerce Audit
            </Link>
          </li>
          <li>
            <Link className={quiet} to="/digital/insights#subscribe">
              Subscribe
            </Link>
          </li>
          <li>
            <a className={quiet} href="https://zarasilife.com/team" target="_blank" rel="noreferrer">
              Founder &amp; Leadership
            </a>
          </li>
          <li>
            <a className={quiet} href="https://zarasilife.com/terms" target="_blank" rel="noreferrer">
              Terms &amp; Conditions
            </a>
          </li>
          <li>
            <a className={quiet} href="https://zarasilife.com" target="_blank" rel="noreferrer">
              zarasilife.com
            </a>
          </li>
        </ul>
      </div>
      <div className="mx-auto mt-12 max-w-site border-t border-white/15 px-4 pt-6 text-[0.68rem] uppercase tracking-[0.22em] text-[color-mix(in_oklab,var(--zd-cream)_55%,transparent)] md:px-10 xl:px-16">
        © 2026 Zarasi Life. All rights reserved.
      </div>
    </footer>
  );
}
