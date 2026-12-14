import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { scrollToId } from "../lib/scroll";

type InPageLinkProps = {
  id: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

/** Jump to an element on this page. The href stays the current hash route. */
export function InPageLink({ id, className, children, onClick }: InPageLinkProps) {
  const { pathname } = useLocation();

  return (
    <a
      href={`#${pathname}`}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        onClick?.();
        scrollToId(id);
        if (id === "content") document.getElementById(id)?.focus();
      }}
    >
      {children}
    </a>
  );
}
