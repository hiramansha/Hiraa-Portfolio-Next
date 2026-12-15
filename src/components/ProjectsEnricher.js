"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function ProjectsEnricher(){
  const pathname = usePathname();
  useEffect(() => {
    if (!pathname.startsWith("/projects")) return;
    const EXTRA = [
      {
        cat: "frontend",
        badge: "WEB APP",
        title: "AASRA Foundation",
        desc: "Community and welfare foundation web application presenting mission, initiatives, and outreach information.",
        role: "Designed and implemented structured sections, accessible layout, and responsive web presentation.",
        stack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
        live: "https://hiramansha.github.io/AASRA-Foundation/",
        repo: "https://github.com/hiramansha/AASRA-Foundation"
      },
      {
        cat: "frontend",
        badge: "WEB APP",
        title: "JobNest",
        desc: "Job listing and opportunity discovery web platform with clean navigation and responsive interface.",
        role: "Created job browsing interface, clean card layouts, and published live web build.",
        stack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
        live: "https://hiramansha.github.io/JobNest/",
        repo: "https://github.com/hiramansha/JobNest"
      },
      {
        cat: "fullstack",
        badge: "FULL-STACK",
        title: "TaskFlow | Task Management System",
        desc: "Task management web application pairing a responsive frontend interface with a serverless backend service.",
        role: "Implemented task management UI and connected frontend flows with Cloudflare backend API endpoints.",
        stack: ["HTML5", "CSS3", "JavaScript", "Cloudflare Workers", "REST API"],
        live: "https://hiramansha.github.io/TaskFlow-Task-Management-System/",
        backend: "https://cloudflare-backend.23-st-028.workers.dev/",
        repo: "https://github.com/hiramansha"
      },
      {
        cat: "frontend",
        badge: "WEB APP",
        title: "Explore with Hira",
        desc: "Travel and exploration web showcase highlighting destinations and interactive browsing.",
        role: "Designed visual layout, responsive page structure, and deployed live showcase.",
        stack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
        live: "https://hiramansha.github.io/Explore-with-Hira/",
        repo: "https://github.com/hiramansha/Explore-with-Hira"
      },
      {
        cat: "fullstack",
        badge: "FULL-STACK",
        title: "Hiraa Portfolio Next",
        desc: "Personal developer portfolio built with Next.js showcasing software engineering projects, skills, and contact.",
        role: "Built responsive multi-page portfolio architecture, light/dark theme toggle, smooth navigation, and contact integration.",
        stack: ["Next.js", "React", "JavaScript", "CSS3", "Vercel"],
        live: "https://hiraa-portfolio-next-ochre.vercel.app",
        repo: "https://github.com/hiramansha/Hiraa-Portfolio-Next"
      }
    ];
    const sync = () => {
      const cards = Array.from(document.querySelectorAll("article, .project-card, .card")).filter((el) => !el.closest("header, nav, footer"));
      const grid = cards[0]?.parentElement;
      if (!grid) return;
      EXTRA.forEach((p) => {
        const key = p.title.toLowerCase().split(" ")[0];
        if (Array.from(grid.children).some((c) => (c.textContent || "").toLowerCase().includes(key))) return;
        const el = document.createElement("article");
        el.className = (cards[0]?.className || "project-card") + " hm-extra-proj";
        el.dataset.hmCat = p.cat;
        const backendLink = p.backend ? `<a href="${p.backend}" target="_blank" rel="noreferrer">Backend API ↗</a>` : "";
        el.innerHTML = `
          <div style="padding:20px;display:flex;flex-direction:column;gap:12px;">
            <span class="hm-stack-pill" style="align-self:flex-start;">${p.badge}</span>
            <h3 style="margin:0;">${p.title}</h3>
            <p style="margin:0;">${p.desc}</p>
            <div class="hm-project-role"><strong>What I did:</strong> ${p.role}</div>
            <div class="hm-stack-row">${p.stack.map((s) => `<span class="hm-stack-pill">${s}</span>`).join("")}</div>
            <div class="hm-project-actions">
              <a class="hm-proj-btn" href="${p.live}" target="_blank" rel="noreferrer">Live Demo ↗</a>
              ${backendLink}
              <a class="hm-proj-btn secondary" href="${p.repo}" target="_blank" rel="noreferrer">Code ↗</a>
            </div>
          </div>
        `;
        grid.appendChild(el);
      });
      const total = Array.from(grid.children).filter((c) => c.offsetParent !== null).length;
      document.querySelectorAll("button, a, span").forEach((n) => {
        if (/^All Projects\s*\(\d+\)$/i.test((n.textContent || "").trim())) {
          n.textContent = "All Projects (" + total + ")";
        }
      });
    };
    sync();
    const t1 = setTimeout(sync, 200);
    const t2 = setTimeout(sync, 700);
    document.addEventListener("click", () => setTimeout(sync, 80));
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [pathname]);
  return null;
}
