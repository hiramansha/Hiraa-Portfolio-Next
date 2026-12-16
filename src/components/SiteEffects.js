"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ROLES = ["Full-Stack Web Developer", "Software Engineering Student", "Frontend & REST API Builder", "UI/UX Enthusiast"];

export default function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const ac = new AbortController();
    const { signal } = ac;
    const timers = [];
    const $$ = (s) => Array.from(document.querySelectorAll(s));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Modal and toast (used by inline onclick attributes)
    window.openProjectModal = (title, img, desc, live, code) => {
      const m = document.getElementById("projectModal");
      if (!m) return;
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalImg").src = "/" + img.replace(/^\//, "");
      document.getElementById("modalDesc").textContent = desc;
      document.getElementById("modalLive").href = live;
      document.getElementById("modalCode").href = code;
      m.classList.add("open");
    };
    window.closeProjectModal = () => document.getElementById("projectModal")?.classList.remove("open");
    window.showToast = (msg) => {
      const t = document.getElementById("toastBox");
      if (!t) return;
      t.textContent = msg;
      t.classList.add("show");
      timers.push(setTimeout(() => t.classList.remove("show"), 2200));
    };
    document.addEventListener("keydown", (e) => e.key === "Escape" && window.closeProjectModal(), { signal });

    // 3D tilt and spotlight on cards (mouse only)
    if (!reduce && window.matchMedia("(hover: hover)").matches) {
      let card = null;
      const reset = () => { if (card) card.style.rotate = ""; card = null; };
      document.addEventListener("pointermove", (e) => {
        const next = e.target.closest?.(".glass-panel, .stat-card, .skill-tile");
        if (next !== card) reset();
        card = next;
        if (!card || card.closest("#projectModal, .pf-modal-backdrop") || card.querySelector("form")) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
        card.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * 14}deg`;
      }, { signal, passive: true });
    }

    // Scroll progress bar
    const bar = document.getElementById("scrollBar");
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
    };
    window.addEventListener("scroll", onScroll, { signal, passive: true });
    onScroll();

    // Typing effect
    const typed = document.getElementById("typedRole");
    if (typed && !reduce) {
      let r = 0, c = ROLES[0].length, del = true;
      const tick = () => {
        c += del ? -1 : 1;
        typed.textContent = ROLES[r].slice(0, c);
        let wait = del ? 45 : 85;
        if (!del && c === ROLES[r].length) { del = true; wait = 1800; }
        else if (del && c === 0) { del = false; r = (r + 1) % ROLES.length; }
        timers.push(setTimeout(tick, wait));
      };
      timers.push(setTimeout(tick, 1800));
    }

    // Count-up for stats
    const countUp = (el) => {
      const m = el.textContent.match(/^([\d.]+)(.*)$/);
      if (!m || reduce) return;
      const end = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, t0 = performance.now();
      const step = (now) => {
        const p = Math.max(0, Math.min((now - t0) / 1200, 1));
        el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(dec) + m[2];
        if (p < 1 && !signal.aborted) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    // One scroll reveal for the whole site
    const targets = $$(".page-header, .stat-card, .glass-panel, .skill-tile, .faq-item, .cta-banner");
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target;
        el.style.transitionDelay = i * 90 + "ms";
        el.classList.add("visible");
        el.querySelectorAll(".bar-fill").forEach((b) => b.dataset.width && (b.style.width = b.dataset.width));
        el.querySelectorAll("strong").forEach((s) => el.classList.contains("stat-card") && countUp(s));
        // drop reveal classes afterwards so hover effects stay quick
        timers.push(setTimeout(() => { el.classList.remove("reveal", "visible"); el.style.transitionDelay = ""; }, 900 + i * 90));
        io.unobserve(el);
      });
    }, { threshold: 0.12 });
    if (!reduce) targets.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
    else $$(".bar-fill").forEach((b) => b.dataset.width && (b.style.width = b.dataset.width));

    // "View" cursor on project images
    const cur = document.getElementById("viewCursor");
    if (cur) {
      document.addEventListener("mousemove", (e) => { cur.style.left = e.clientX + "px"; cur.style.top = e.clientY + "px"; }, { signal, passive: true });
      $$(".project-thumb").forEach((t) => {
        t.addEventListener("mouseenter", () => cur.classList.add("active"), { signal });
        t.addEventListener("mouseleave", () => cur.classList.remove("active"), { signal });
      });
    }

    // FAQ accordion
    $$(".faq-q").forEach((btn) => btn.addEventListener("click", () => {
      const item = btn.parentElement, open = item.classList.contains("open");
      $$(".faq-item").forEach((i) => { i.classList.remove("open"); const s = i.querySelector(".faq-q span"); if (s) s.textContent = "+"; });
      if (!open) { item.classList.add("open"); const s = btn.querySelector("span"); if (s) s.textContent = "×"; }
    }, { signal }));

    return () => { ac.abort(); io.disconnect(); timers.forEach(clearTimeout); };
  }, [pathname]);

  return null;
}
