"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function HiraAnimations(){
  const pathname = usePathname();
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    document.querySelectorAll("[data-width], [data-percent], [data-progress], .skill-progress, .progress-fill, .bar-fill, .skill-bar-fill").forEach((el) => {
      const raw = el.getAttribute("data-width") || el.getAttribute("data-percent") || el.getAttribute("data-progress") || el.style.width;
      if (raw) el.style.width = String(raw).includes("%") ? String(raw) : String(raw) + "%";
    });
  }, [pathname]);
  return null;
}
