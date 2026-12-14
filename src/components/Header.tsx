import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { asset } from "../lib/paths";

const linkClass =
  "text-[0.72rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-plum xl:tracking-[0.2em]";

const externalClass =
  "text-[0.72rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-plum xl:tracking-[0.2em]";

function itemClass(active: boolean) {
  return active ? `${linkClass} text-plum` : linkClass;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className="sticky top-0 z-40 border-b border-[color:var(--zd-line)] bg-[color-mix(in_oklab,var(--zd-ivory)_88%,transparent)] backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-site items-center justify-between px-4 md:px-10 xl:px-16">
        <Link
          to="/digital/insights"
          className="inline-flex items-center gap-3"
          aria-label="Zarasi Life, insights"
        >
          <img
            src={asset("zd-badge.png")}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10"
          />
          <span className="font-serif text-[1.35rem] leading-none tracking-[-0.02em] text-plum">
            Zarasi Life
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Primary">
          <NavLink to="/digital/insights" className={({ isActive }) => itemClass(isActive)}>
            Insights
          </NavLink>
          <NavLink
            to="/digital/commerce-audit"
            className="text-[0.72rem] uppercase tracking-[0.18em] text-plum transition-opacity hover:opacity-80 xl:tracking-[0.2em]"
          >
            Commerce Audit
          </NavLink>
          <a className={externalClass} href="https://zarasilife.com/digital#about" target="_blank" rel="noreferrer">
            About
          </a>
          <a className={externalClass} href="https://zarasilife.com/team" target="_blank" rel="noreferrer">
            Team
          </a>
          <Link
            to="/digital/insights#subscribe"
            className="bg-plum px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.22em] text-cream transition-opacity hover:opacity-85 xl:tracking-[0.24em]"
          >
            Subscribe
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="block w-6 space-y-[5px]" aria-hidden="true">
            <span className="block h-px bg-ink" />
            <span className="block h-px bg-ink" />
            <span className="block h-px bg-ink" />
          </span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-[color:var(--zd-line)] bg-ivory px-4 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col">
            <NavLink
              to="/digital/insights"
              className="py-3 text-sm uppercase tracking-[0.2em] text-ink"
              onClick={() => setOpen(false)}
            >
              Insights
            </NavLink>
            <NavLink
              to="/digital/commerce-audit"
              className="py-3 text-sm uppercase tracking-[0.2em] text-plum"
              onClick={() => setOpen(false)}
            >
              Commerce Audit
            </NavLink>
            <a
              href="https://zarasilife.com/digital#about"
              target="_blank"
              rel="noreferrer"
              className="py-3 text-sm uppercase tracking-[0.2em] text-muted"
              onClick={() => setOpen(false)}
            >
              About
            </a>
            <a
              href="https://zarasilife.com/team"
              target="_blank"
              rel="noreferrer"
              className="py-3 text-sm uppercase tracking-[0.2em] text-muted"
              onClick={() => setOpen(false)}
            >
              Team
            </a>
            <Link
              to="/digital/insights#subscribe"
              className="mt-3 bg-plum px-5 py-4 text-center text-[0.7rem] uppercase tracking-[0.24em] text-cream"
              onClick={() => setOpen(false)}
            >
              Subscribe
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
