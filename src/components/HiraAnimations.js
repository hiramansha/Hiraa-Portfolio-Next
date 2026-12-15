"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function HiraAnimations() {
  const pathname = usePathname();
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    const fillBars = () => {
      document.querySelectorAll("[data-width], [data-percent], [data-progress], .skill-progress, .progress-fill, .bar-fill, .skill-bar-fill").forEach((bar) => {
        const val = bar.getAttribute("data-width") || bar.getAttribute("data-percent") || bar.getAttribute("data-progress") || bar.style.width;
        if (val) bar.style.width = String(val).includes("%") ? val : val + "%";
      });
      document.querySelectorAll(".glass-panel, section, div").forEach((box) => {
        const txt = box.textContent || "";
        const m = txt.match(/\b(7[5-9]|8[0-9]|9[0-9]|100)%\b/);
        if (m && box.children.length <= 4) {
          const inner = box.querySelector("div > div, span > span");
          if (inner && inner.offsetHeight <= 24 && inner.parentElement && inner.parentElement.offsetWidth > 80) {
            inner.style.width = m[1] + "%";
            inner.style.background = "linear-gradient(90deg, #e07a16, #2a9d8f)";
          }
        }
      });
    };
    fillBars();
    const t = setTimeout(fillBars, 120);
    return () => clearTimeout(t);
  }, [pathname]);
  return null;
}
