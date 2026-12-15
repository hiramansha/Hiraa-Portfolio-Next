"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function HiraAnimations() {
  const pathname = usePathname();
  useEffect(() => {
    const onScroll = () => {
      const bar = document.getElementById("hira-top-progress");
      if (bar) {
        const h = document.documentElement;
        bar.style.width = ((h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1)) * 100) + "%";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const cards = document.querySelectorAll(".glass-panel");
    cards.forEach((c, i) => {
      c.style.animation = "none";
      void c.offsetWidth;
      c.style.animation = "hiraCardEnter 0.65s cubic-bezier(0.16, 1, 0.3, 1) " + ((i % 6) * 75) + "ms both";
      if (!c.dataset.boundTilt) {
        c.dataset.boundTilt = "1";
        c.addEventListener("mousemove", (e) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          c.style.transform = "perspective(750px) rotateX(" + (-y * 7).toFixed(2) + "deg) rotateY(" + (x * 7).toFixed(2) + "deg) translateY(-7px) scale(1.015)";
        });
        c.addEventListener("mouseleave", () => { c.style.transform = ""; });
      }
    });
  }, [pathname]);
  return (
    <>
      <div id="hira-top-progress" />
      <div className="hira-bg-orbs"><span className="orb-a" /><span className="orb-b" /></div>
      <div className="hira-marquee-bar">
        <div className="hira-marquee-track">
          <span>✦ FULL-STACK WEB DEVELOPMENT</span><span>✦ UI/UX & GRAPHIC DESIGN</span><span>✦ NEXT.JS & REACT</span><span>✦ C++ / JAVA / PYTHON</span><span>✦ CREATIVE PROBLEM SOLVING</span>
          <span>✦ FULL-STACK WEB DEVELOPMENT</span><span>✦ UI/UX & GRAPHIC DESIGN</span><span>✦ NEXT.JS & REACT</span><span>✦ C++ / JAVA / PYTHON</span><span>✦ CREATIVE PROBLEM SOLVING</span>
        </div>
      </div>
    </>
  );
}
