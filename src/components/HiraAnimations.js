"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function HiraAnimations() {
  const pathname = usePathname();
  useEffect(() => {
    const cards = Array.from(document.querySelectorAll(".glass-panel"));
    cards.forEach((el, idx) => {
      el.classList.remove("hira-in");
      el.classList.add("hira-reveal-item");
      el.style.transitionDelay = ((idx % 4) * 70) + "ms";
      if (!el.dataset.spotBound) {
        el.dataset.spotBound = "1";
        el.addEventListener("mousemove", (e) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", (e.clientX - r.left) + "px");
          el.style.setProperty("--my", (e.clientY - r.top) + "px");
        });
      }
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("hira-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    cards.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
