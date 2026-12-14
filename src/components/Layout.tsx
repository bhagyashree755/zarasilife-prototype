import { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { InPageLink } from "./InPageLink";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <div className="border-b border-line bg-bg">
        <div className="mx-auto flex max-w-site flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <InPageLink id="content" className="link inline-flex min-h-11 items-center font-semibold">
            Skip to content
          </InPageLink>
          <p className="text-sm leading-6 text-muted">
            Prototype for review. This is not{" "}
            <a className="link" href="https://zarasilife.com" target="_blank" rel="noreferrer">
              zarasilife.com
            </a>
            .
          </p>
        </div>
      </div>
      <Header />
      <main id="content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
