import { Link } from "react-router-dom";
import { asset } from "../lib/paths";

const item = "inline-flex min-h-11 items-center text-base link";

export function Footer() {
  return (
    <footer className="mt-8 border-t border-line bg-bg">
      <div className="mx-auto grid max-w-site gap-8 px-4 py-12 md:grid-cols-[minmax(0,1.4fr)_auto] md:items-end md:px-8 md:py-16">
        <div>
          <p className="display max-w-xl text-3xl md:text-5xl">
            Practical product and store-growth ideas, one a week.
          </p>
          <ul className="mt-8 flex flex-col">
            <li>
              <Link className={item} to="/digital/insights">
                Insights
              </Link>
            </li>
            <li>
              <Link className={item} to="/digital/insights/checkout-audit">
                Issue 1 · Checkout audit
              </Link>
            </li>
            <li>
              <Link className={item} to="/digital/commerce-audit">
                Commerce Audit
              </Link>
            </li>
            <li>
              <a className={item} href="https://zarasilife.com/team" target="_blank" rel="noreferrer">
                Founder &amp; Leadership
              </a>
            </li>
            <li>
              <a className={item} href="https://zarasilife.com/terms" target="_blank" rel="noreferrer">
                Terms &amp; Conditions
              </a>
            </li>
            <li>
              <a className={item} href="https://zarasilife.com" target="_blank" rel="noreferrer">
                zarasilife.com
              </a>
            </li>
          </ul>
        </div>
        <img
          src={asset("zd-badge.png")}
          alt="Zarasi Digital"
          width={96}
          height={96}
          className="h-20 w-20 md:h-24 md:w-24"
        />
      </div>
      <div className="mx-auto max-w-site border-t border-line px-4 py-4 text-sm text-muted md:px-8">
        © 2026 Zarasi Life. All rights reserved.
      </div>
    </footer>
  );
}
