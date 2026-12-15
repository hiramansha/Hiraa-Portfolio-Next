"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
const DEFAULT_PROJECTS = [
  {
    title: "Developer Portfolio & Contact Platform",
    desc: "Responsive personal portfolio showcasing software engineering work, technical skills, and direct message submission.",
    role: "Designed and built multi-page navigation, light/dark theme toggle, responsive layout, and contact form integration.",
    stack: ["Next.js", "React", "JavaScript", "CSS3", "Vercel"],
    live: "https://hiraa-portfolio-next-f4cytm4v2-hira10.vercel.app",
    repo: "https://github.com/hiramansha/Hiraa-Portfolio-Next"
  },
  {
    title: "Full-Stack Web Applications & APIs",
    desc: "Structured web modules with clean UI components, backend request handling, and database-backed workflows.",
    role: "Implemented frontend interfaces, API endpoints/handlers, form validation, and deployment pipelines.",
    stack: ["React", "Node.js", "REST API", "SQL / D1", "Git"],
    live: "https://github.com/hiramansha",
    repo: "https://github.com/hiramansha"
  },
  {
    title: "UI/UX & Responsive Web Interfaces",
    desc: "Modern landing pages and interactive components crafted for mobile, tablet, and desktop screens.",
    role: "Created clean layouts, accessible typography, interactive states, and performance-focused styling.",
    stack: ["HTML5", "CSS3", "JavaScript", "UI/UX", "Responsive Design"],
    live: "https://github.com/hiramansha",
    repo: "https://github.com/hiramansha"
  }
];
export default function ProjectsEnricher(){
  const pathname = usePathname();
  useEffect(() => {
    if (!pathname.startsWith("/projects") && pathname !== "/") return;
    const cards = document.querySelectorAll(".project-card, .card, article, .glass-panel");
    cards.forEach((card, idx) => {
      if (card.dataset.hmEnriched) return;
      const text = (card.innerText || "").trim();
      const hasProjHeading = /project|portfolio|app|system|web|dashboard|api/i.test(text);
      if (!hasProjHeading && pathname !== "/projects") return;
      const item = DEFAULT_PROJECTS[idx % DEFAULT_PROJECTS.length];
      const wrap = document.createElement("div");
      wrap.className = "hm-project-meta-block";
      wrap.innerHTML = `
        <div class="hm-project-role"><strong>What I did:</strong> ${item.role}</div>
        <div class="hm-stack-row">${item.stack.map(s => `<span class="hm-stack-pill">${s}</span>`).join("")}</div>
        <div class="hm-project-actions">
          <a class="hm-proj-btn" href="${item.live}" target="_blank" rel="noreferrer">Live Link ↗</a>
          <a class="hm-proj-btn secondary" href="${item.repo}" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      `;
      card.appendChild(wrap);
      card.dataset.hmEnriched = "1";
    });
  }, [pathname]);
  return null;
}
