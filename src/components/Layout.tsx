import { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-ivory text-ink">
      <p className="bg-cream px-4 py-2 text-center text-[0.68rem] uppercase tracking-[0.18em] text-plum sm:tracking-[0.22em]">
        Prototype for review. This is not{" "}
        <a className="underline decoration-gold underline-offset-4" href="https://zarasilife.com" target="_blank" rel="noreferrer">
          zarasilife.com
        </a>
        .
      </p>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
