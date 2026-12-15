"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function HiraAnimations() {
  const pathname = usePathname();
  useEffect(() => {
    const onScroll = () => {
      const bar = document.getElementById("hira-kinetic-progress");
      const h = document.documentElement;
      if (bar) bar.style.width = ((h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1)) * 100) + "%";
      const vh = window.innerHeight;
      document.querySelectorAll(".glass-panel").forEach((el) => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.min(Math.abs(center - vh / 2) / (vh * 0.85), 1);
        if (!el.matches(":hover")) {
          const scale = (1 - dist * 0.045).toFixed(3);
          const ty = (dist * 14).toFixed(1);
          el.style.transform = "translateY(" + ty + "px) scale(" + scale + ")";
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".glass-panel, h1, h2"));
    els.forEach((el, idx) => {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "hiraKineticEnter 0.75s cubic-bezier(0.16, 1, 0.3, 1) " + ((idx % 6) * 75) + "ms both";
    });
    document.querySelectorAll(".glass-panel").forEach((card) => {
      if (card.dataset.kBound) return;
      card.dataset.kBound = "1";
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
        const rx = ((0.5 - y) * 10).toFixed(2);
        const ry = ((x - 0.5) * 10).toFixed(2);
        card.style.transform = "perspective(750px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-8px) scale(1.025)";
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }, [pathname]);
  return <div id="hira-kinetic-progress" />;
}
