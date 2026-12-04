"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Sets a per-page canonical URL based on the current pathname.
 * Replaces the previous static canonical (which pointed every page at the
 * homepage and caused Google to treat all subpages as duplicates).
 */
export function CanonicalUrl() {
  const pathname = usePathname();

  useEffect(() => {
    const base = (process.env.NEXT_PUBLIC_APP_URL || window.location.origin).replace(/\/$/, "");
    const canonical = `${base}${pathname === "/" ? "/" : pathname}`;

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, [pathname]);

  return null;
}
