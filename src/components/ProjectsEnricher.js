"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function ProjectsEnricher(){
  const pathname = usePathname();
  useEffect(() => {
    const ALL_8 = [
      {
        badge: "FULL-STACK",
        title: "Hiraa Portfolio Next",
        desc: "Personal developer portfolio built with Next.js showcasing software engineering projects, skills, and contact.",
        role: "Built responsive multi-page portfolio architecture, light/dark theme toggle, smooth navigation, and contact integration.",
        stack: ["Next.js", "React", "JavaScript", "CSS3", "Vercel"],
        live: "https://hiraa-portfolio-next-ochre.vercel.app",
        repo: "https://github.com/hiramansha/Hiraa-Portfolio-Next"
      },
      {
        badge: "WEB APP",
        title: "Ayto HomeFinder",
        desc: "Property and home discovery web application designed for browsing listings cleanly across devices.",
        role: "Developed user-friendly search and listing views, responsive UI cards, and deployment setup on Vercel.",
        stack: ["React", "Next.js", "JavaScript", "CSS3", "Vercel"],
        live: "https://ayto-homefinder.vercel.app",
        repo: "https://github.com/hiramansha"
      },
      {
        badge: "WEB APP",
        title: "AASRA Foundation",
        desc: "Community and welfare foundation web application presenting mission, initiatives, and outreach information.",
        role: "Designed and implemented structured sections, accessible layout, and responsive web presentation.",
        stack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
        live: "https://hiramansha.github.io/AASRA-Foundation/",
        repo: "https://github.com/hiramansha/AASRA-Foundation"
      },
      {
        badge: "WEB APP",
        title: "JobNest",
        desc: "Job listing and opportunity discovery web platform with clean navigation and responsive interface.",
        role: "Created job browsing interface, clean card layouts, and published live web build.",
        stack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
        live: "https://hiramansha.github.io/JobNest/",
        repo: "https://github.com/hiramansha/JobNest"
      },
      {
        badge: "FULL-STACK",
        title: "WeatherApp",
        desc: "Full-stack weather application pairing a live frontend with a serverless backend API.",
        role: "Built frontend weather UI, connected live backend worker API, and managed repository structure.",
        stack: ["HTML5", "CSS3", "JavaScript", "Cloudflare Workers", "REST API"],
        live: "https://hiramansha.github.io/WeatherApp/",
        backend: "https://weather-app-backend.23-st-028.workers.dev",
        repo: "https://github.com/hiramansha/WeatherApp"
      },
      {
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
        badge: "FULL-STACK",
        title: "HiraShoporaa (Shopora E-Commerce)",
        desc: "Shopora e-commerce store converted into a full-stack application with Products API, Orders API, and database integration.",
        role: "Converted store into full-stack app by connecting frontend, backend, database, Products API, and Orders API.",
        stack: ["HTML5", "CSS3", "JavaScript", "MongoDB / Database", "Products & Orders API", "Cloudflare Workers"],
        live: "https://hiramansha.github.io/HiraShoporaa/",
        backend: "https://cloudflare-backend.23-st-028.workers.dev",
        repo: "https://github.com/hiramansha/HiraShoporaa"
      },
      {
        badge: "WEB APP",
        title: "Explore with Hira",
        desc: "Travel and exploration web showcase highlighting destinations and interactive browsing.",
        role: "Designed visual layout, responsive page structure, and deployed live showcase.",
        stack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
        live: "https://hiramansha.github.io/Explore-with-Hira/",
        repo: "https://github.com/hiramansha/Explore-with-Hira"
      }
    ];
    const run = () => {
      document.querySelectorAll(".hm-project-meta-block").forEach((el) => el.remove());
      document.querySelectorAll(".hm-generated-project").forEach((el) => el.remove());
      const isProjPage = pathname.startsWith("/projects");
      const projSec = Array.from(document.querySelectorAll("section")).find((s) => !s.closest("header, nav, footer") && /\bprojects\b/i.test((s.querySelector("h1, h2, h3")?.textContent || "")));
      if (!isProjPage && !projSec) return;
      const existingCards = Array.from((projSec || document).querySelectorAll(".project-card, .card, article")).filter((el) => !el.closest("header, nav, footer"));
      const host = existingCards[0]?.parentElement || projSec?.querySelector(".grid, .projects-grid, .cards-grid") || projSec;
      if (!host) return;
      ALL_8.forEach((p) => {
        const exists = Array.from(host.children).some((c) => (c.textContent || "").toLowerCase().includes(p.title.toLowerCase().split(" ")[0]));
        if (exists) return;
        const art = document.createElement("article");
        art.className = existingCards[0]?.className ? existingCards[0].className + " hm-generated-project" : "project-card hm-generated-project";
        art.style.opacity = "1";
        art.style.visibility = "visible";
        const backendBtn = p.backend ? `<a class="hm-proj-btn secondary" href="${p.backend}" target="_blank" rel="noreferrer">Backend API ↗</a>` : "";
        art.innerHTML = `
          <div style="padding:18px;display:flex;flex-direction:column;gap:10px;">
            <span class="hm-stack-pill" style="align-self:flex-start;">${p.badge}</span>
            <h3 style="margin:0;">${p.title}</h3>
            <p style="margin:0;">${p.desc}</p>
            <div class="hm-project-role"><strong>What I did:</strong> ${p.role}</div>
            <div class="hm-stack-row">${p.stack.map((s) => `<span class="hm-stack-pill">${s}</span>`).join("")}</div>
            <div class="hm-project-actions">
              <a class="hm-proj-btn" href="${p.live}" target="_blank" rel="noreferrer">Live Link ↗</a>
              ${backendBtn}
              <a class="hm-proj-btn secondary" href="${p.repo}" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
          </div>
        `;
        host.appendChild(art);
      });
    };
    run();
    const t = setTimeout(run, 150);
    return () => clearTimeout(t);
  }, [pathname]);
  return null;
}
