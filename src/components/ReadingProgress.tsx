import { useEffect, useState } from "react";

export function ReadingProgress({ targetId }: { targetId: string }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target) return;

    function onScroll() {
      const el = document.getElementById(targetId);
      if (!el) return;
      const start = el.offsetTop;
      const height = el.offsetHeight - window.innerHeight;
      const seen = window.scrollY - start;
      const next = height <= 0 ? 1 : Math.min(1, Math.max(0, seen / height));
      setProgress(next);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [targetId]);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 bg-line"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      aria-label="Reading progress"
    >
      <div className="h-full bg-accent" style={{ width: `${progress * 100}%` }} />
    </div>
  );
}
