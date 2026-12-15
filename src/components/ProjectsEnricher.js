"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ALL_HIRA_PROJECTS } from "./projectsData";
export default function ProjectsEnricher(){
  const pathname = usePathname();
  useEffect(() => {
    const run = () => {
      const isProjPage = pathname.startsWith("/projects");
      const hasProjSection = Array.from(document.querySelectorAll("section, div")).some((s) => !s.closest("header, nav, footer") && /\bprojects\b/i.test((s.querySelector("h1, h2, h3")?.textContent || "")));
      if (!isProjPage && !hasProjSection) return;
      let cards = Array.from(document.querySelectorAll(".project-card, .card, article.project, [data-project]")).filter((el) => !el.closest("header, nav, footer"));
      if (cards.length === 0 && isProjPage) {
        cards = Array.from(document.querySelectorAll("article, .glass-panel")).filter((el) => !el.closest("header, nav, footer"));
      }
      const host = cards[0]?.parentElement || document.querySelector("#projects, .projects-section, .projects-grid, main") || document.body;
      host.style.display = "grid";
      host.style.gridTemplateColumns = "repeat(auto-fit, minmax(290px, 1fr))";
      host.style.gap = "24px";
      if (isProjPage) {
        document.querySelectorAll(".hm-generated-project").forEach((n) => n.remove());
        cards = Array.from(document.querySelectorAll(".project-card, .card, article.project, [data-project], article, .glass-panel")).filter((el) => !el.closest("header, nav, footer") && !el.classList.contains("hm-generated-project"));
        for (let i = cards.length; i < ALL_HIRA_PROJECTS.length; i++) {
          const p = ALL_HIRA_PROJECTS[i];
          const art = document.createElement("article");
          art.className = "project-card card glass-panel hm-generated-project";
          art.style.display = "block";
          art.style.opacity = "1";
          art.style.visibility = "visible";
          art.innerHTML = `<h3 style="margin-top:0">${p.title}</h3><p>${p.desc}</p>`;
          host.appendChild(art);
          cards.push(art);
        }
      }
      cards.slice(0, ALL_HIRA_PROJECTS.length).forEach((card, idx) => {
        const p = ALL_HIRA_PROJECTS[idx];
        card.style.display = "block";
        card.style.opacity = "1";
        card.style.visibility = "visible";
        if (card.classList.contains("hm-generated-project")) {
          const h = card.querySelector("h1, h2, h3, h4");
          const descEl = card.querySelector("p");
          if (h) h.textContent = p.title;
          if (descEl) descEl.textContent = p.desc;
        }
        let meta = card.querySelector(".hm-project-meta-block");
        if (!meta) {
          meta = document.createElement("div");
          meta.className = "hm-project-meta-block";
          card.appendChild(meta);
        }
        meta.style.display = "flex";
        meta.style.opacity = "1";
        meta.style.visibility = "visible";
        const backendBtn = p.backend ? `<a class="hm-proj-btn secondary" href="${p.backend}" target="_blank" rel="noreferrer">Backend API ↗</a>` : "";
        meta.innerHTML = `
          <div class="hm-project-role"><strong>What I did:</strong> ${p.role}</div>
          <div class="hm-stack-row">${p.stack.map((s) => `<span class="hm-stack-pill">${s}</span>`).join("")}</div>
          <div class="hm-project-actions">
            <a class="hm-proj-btn" href="${p.live}" target="_blank" rel="noreferrer">Live Link ↗</a>
            ${backendBtn}
            <a class="hm-proj-btn secondary" href="${p.repo}" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        `;
      });
    };
    run();
    const t1 = setTimeout(run, 150);
    const t2 = setTimeout(run, 500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [pathname]);
  return null;
}
