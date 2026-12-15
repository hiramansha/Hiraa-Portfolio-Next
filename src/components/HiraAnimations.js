"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function HiraAnimations(){
  const pathname = usePathname();
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, behavior: "instant" });
    const targets = document.querySelectorAll("section, .glass-panel, .card, .project-card, .skill-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("hm-anim-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    targets.forEach((el) => {
      el.classList.add("hm-anim-ready");
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("hm-anim-visible");
      } else {
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
