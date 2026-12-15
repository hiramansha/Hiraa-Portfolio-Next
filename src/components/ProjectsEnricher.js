"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ALL_HIRA_PROJECTS } from "./projectsData";
export default function ProjectsEnricher(){
  const pathname = usePathname();
  useEffect(() => {
    if (!pathname.startsWith("/projects")) return;
    const container = document.querySelector(".projects-grid, .grid, .cards-grid, main") || document.body;
    let cards = Array.from(document.querySelectorAll(".project-card, .card, article.project, [data-project]"));
    if (cards.length === 0) {
      cards = Array.from(document.querySelectorAll("article, .glass-panel")).filter((el) => !el.closest("header, nav, footer"));
    }
    const targetParent = cards[0]?.parentElement || container;
    const existingCount = cards.length;
    for (let i = existingCount; i < ALL_HIRA_PROJECTS.length; i++) {
      const p = ALL_HIRA_PROJECTS[i];
      const art = document.createElement("article");
      art.className = "project-card card glass-panel hm-generated-project";
      art.innerHTML = `
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      `;
      targetParent.appendChild(art);
      cards.push(art);
    }
    cards.slice(0, ALL_HIRA_PROJECTS.length).forEach((card, idx) => {
      const p = ALL_HIRA_PROJECTS[idx];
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
  }, [pathname]);
  return null;
}
