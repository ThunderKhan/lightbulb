"use client";
import { useEffect } from "react";
export function RevealController() {
  useEffect(() => {
    const elements = [
      ...document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((e) => (e.dataset.in = ""));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.in = "";
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0.15 },
    );
    elements.forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, []);
  return null;
}
