import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { asset } from "../lib/paths";
import { InPageLink } from "./InPageLink";

function ctaFor(pathname: string): { id: string; label: string } | null {
  if (pathname.startsWith("/digital/commerce-audit")) {
    return { id: "book", label: "Book the paid audit" };
  }
  if (pathname.startsWith("/subscribe/thanks")) {
    return null;
  }
  if (pathname.startsWith("/digital/insights/checkout-audit")) {
    return { id: "subscribe", label: "Get the free template" };
  }
  if (pathname.startsWith("/digital/insights")) {
    return { id: "subscribe", label: "Subscribe" };
  }
  return null;
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center px-3 text-base font-medium ${
    isActive ? "text-accent underline decoration-2 underline-offset-8" : "text-ink hover:text-accent hover:underline hover:decoration-1 hover:underline-offset-8"
  }`;

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const cta = ctaFor(location.pathname);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-site items-center justify-between gap-3 px-4 md:px-8">
        <Link to="/digital/insights" className="inline-flex min-h-11 items-center gap-2.5" aria-label="Zarasi Life, insights">
          <img src={asset("zd-badge.png")} alt="" width={36} height={36} className="h-9 w-9" />
          <span className="text-base font-semibold tracking-tight text-ink">Zarasi Life</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          <NavLink to="/digital/insights" className={navClass}>
            Insights
          </NavLink>
          <NavLink to="/digital/commerce-audit" className={navClass}>
            Store audit
          </NavLink>
          {cta ? (
            <InPageLink id={cta.id} className="btn ml-3">
              {cta.label}
            </InPageLink>
          ) : null}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="block w-5 space-y-[5px]" aria-hidden="true">
            <span className="block h-0.5 bg-ink" />
            <span className="block h-0.5 bg-ink" />
            <span className="block h-0.5 bg-ink" />
          </span>
        </button>
      </div>

      {cta ? (
        <div className="border-t border-line px-4 py-3 md:hidden">
          <InPageLink id={cta.id} className="btn btn-block" onClick={() => setOpen(false)}>
            {cta.label}
          </InPageLink>
        </div>
      ) : null}

      {open ? (
        <nav id="mobile-nav" className="border-t border-line bg-bg px-4 py-2 md:hidden" aria-label="Mobile">
          <NavLink to="/digital/insights" className="flex min-h-11 items-center text-base font-medium text-ink" onClick={() => setOpen(false)}>
            Insights
          </NavLink>
          <NavLink to="/digital/commerce-audit" className="flex min-h-11 items-center text-base font-medium text-ink" onClick={() => setOpen(false)}>
            Store audit
          </NavLink>
          <a href="https://zarasilife.com/team" target="_blank" rel="noreferrer" className="flex min-h-11 items-center text-base text-accent underline" onClick={() => setOpen(false)}>
            Team
          </a>
        </nav>
      ) : null}
    </header>
  );
}
