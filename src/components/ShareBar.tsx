import { useState } from "react";

const buttonClass =
  "inline-flex min-h-11 items-center justify-center border border-[color:var(--zd-line)] px-3 py-2 text-[0.68rem] uppercase tracking-[0.16em] text-plum transition-colors hover:border-gold";

export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  function pageUrl() {
    return window.location.href;
  }

  function openShare(href: string) {
    window.open(href, "_blank", "noopener,noreferrer");
  }

  async function copyLink() {
    const url = pageUrl();
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  const text = `${title} — Zarasi Life`;

  return (
    <div className="flex flex-wrap gap-2" aria-label="Share this article">
      <button
        type="button"
        className={buttonClass}
        onClick={() =>
          openShare(
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl())}`,
          )
        }
      >
        LinkedIn
      </button>
      <button
        type="button"
        className={buttonClass}
        onClick={() =>
          openShare(
            `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(pageUrl())}`,
          )
        }
      >
        X
      </button>
      <button
        type="button"
        className={buttonClass}
        onClick={() =>
          openShare(`https://wa.me/?text=${encodeURIComponent(`${text} ${pageUrl()}`)}`)
        }
      >
        WhatsApp
      </button>
      <button type="button" className={buttonClass} onClick={copyLink}>
        {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
