"use client";

import Link from "next/link";
import { useState } from "react";

const PROJECTS = [{"cat":"frontend","badge":"E-COMMERCE","title":"Online Gift Store (HiraShoporaa)","img":"/images/shoporaa.png","fb":"https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80","desc":"Web-based online gift store featuring product listings, category browsing, and responsive UI.","role":"Built responsive product listings, category browsing, and e-commerce storefront UI.","stack":["HTML5","CSS3","JavaScript"],"links":[{"href":"https://github.com/hiramansha/HiraShoporaa","label":"Code","icon":"fab fa-github","accent":false},{"href":"https://hiramansha.github.io/HiraShoporaa/","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"frontend","badge":"WEB APP","title":"Ayto HomeFinder","img":"/images/homefinder.png","fb":"https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80","desc":"Modern real estate property finder with clean UI cards and structured search experience.","role":"Built property listing cards, clean search layout, and responsive real estate UI.","stack":["HTML5","CSS3","JavaScript","Vercel"],"links":[{"href":"https://github.com/hiramansha","label":"GitHub","icon":"fab fa-github","accent":false},{"href":"https://ayto-homefinder.vercel.app","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"api","badge":"REST API","title":"Weather Forecast App","img":"/images/weatherapp.png","fb":"https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=800&q=80","desc":"Real-time city weather search powered by asynchronous JavaScript & Weather REST API.","role":"Integrated live weather REST API with asynchronous JavaScript and dynamic DOM updates.","stack":["JavaScript","Fetch API","JSON"],"links":[{"href":"https://github.com/hiramansha/WeatherApp","label":"Code","icon":"fab fa-github","accent":false},{"href":"https://hiramansha.github.io/WeatherApp/","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"api","badge":"FULL-STACK","title":"Hira.dev Full-Stack Portfolio","img":"/images/portfolio.png","fb":"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80","desc":"Multi-page portfolio connected to a serverless REST API and Cloudflare D1 SQL database.","role":"Built multi-page portfolio layout connected with serverless API and Cloudflare D1 database.","stack":["HTML/CSS/JS","Cloudflare D1","Vercel"],"links":[{"href":"https://github.com/hiramansha/Hiraa-Portfolio","label":"Code","icon":"fab fa-github","accent":false},{"href":"https://hiraa-portfolio.vercel.app","label":"Live","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"frontend","badge":"WEB APP","title":"AASRA Foundation","img":"/images/aasra.png","fb":"https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80","desc":"Community and welfare foundation website presenting mission, initiatives, and outreach information.","role":"Designed and implemented structured sections, accessible layout, and responsive web presentation.","stack":["HTML5","CSS3","JavaScript","GitHub Pages"],"links":[{"href":"https://github.com/hiramansha/AASRA-Foundation","label":"GitHub","icon":"fab fa-github","accent":false},{"href":"https://hiramansha.github.io/AASRA-Foundation/","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"frontend","badge":"WEB APP","title":"JobNest","img":"/images/jobnest.png","fb":"https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80","desc":"Job listing and opportunity discovery platform with clean navigation and responsive interface.","role":"Created job browsing interface, clean card layouts, and published live web build.","stack":["HTML5","CSS3","JavaScript","GitHub Pages"],"links":[{"href":"https://github.com/hiramansha/JobNest","label":"GitHub","icon":"fab fa-github","accent":false},{"href":"https://hiramansha.github.io/JobNest/","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"api","badge":"FULL-STACK","title":"TaskFlow | Task Management System","img":"/images/taskflow.png","fb":"https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80","desc":"Task management web application pairing a responsive frontend interface with a serverless backend service.","role":"Implemented task management UI and connected frontend flows with Cloudflare backend API endpoints.","stack":["HTML5","CSS3","JavaScript","Cloudflare Workers","REST API"],"links":[{"href":"https://hiramansha.github.io/TaskFlow-Task-Management-System/","label":"Frontend","icon":"fas fa-external-link-alt","accent":true},{"href":"https://cloudflare-backend.23-st-028.workers.dev/","label":"Backend API","icon":"fas fa-server","accent":false}]},{"cat":"frontend","badge":"WEB APP","title":"Explore with Hira","img":"/images/explore.png","fb":"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80","desc":"Travel and exploration web showcase highlighting destinations and interactive browsing.","role":"Designed visual layout, responsive page structure, and deployed live showcase.","stack":["HTML5","CSS3","JavaScript","GitHub Pages"],"links":[{"href":"https://github.com/hiramansha/Explore-with-Hira","label":"GitHub","icon":"fab fa-github","accent":false},{"href":"https://hiramansha.github.io/Explore-with-Hira/","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"api","badge":"FULL-STACK","title":"Hiraa Portfolio Next","img":"/images/portfolio-next.png","fb":"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80","desc":"Personal developer portfolio built with Next.js showcasing software engineering projects, skills, and contact.","role":"Built responsive multi-page portfolio architecture, light/dark theme toggle, smooth navigation, and contact integration.","stack":["Next.js","React","JavaScript","CSS3","Vercel"],"links":[{"href":"https://github.com/hiramansha/Hiraa-Portfolio-Next","label":"GitHub","icon":"fab fa-github","accent":false},{"href":"https://hiraa-portfolio-next-ochre.vercel.app","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]}];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);
  return (
    <main className="section-pad">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <p className="kicker-pill">HOME / PROJECTS</p>
          <h1 style={{ fontSize: "36px", margin: "10px 0" }}>MY PROJECTS</h1>
          <p style={{ color: "var(--muted)", maxWidth: "640px", margin: "0 auto" }}>Responsive web applications, REST API integrations, and full-stack projects built by Hira Mansha.</p>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap", marginBottom: "32px" }}>
          <button type="button" onClick={() => setFilter("all")} style={{ padding: "9px 18px", borderRadius: "999px", border: filter === "all" ? "1px solid var(--accent)" : "1px solid rgba(148,163,184,0.22)", background: filter === "all" ? "var(--accent)" : "rgba(15,23,42,0.65)", color: filter === "all" ? "#090d16" : "var(--text)", fontWeight: 600, fontSize: "13px", cursor: "pointer" }}>All Projects (9)</button>
          <button type="button" onClick={() => setFilter("frontend")} style={{ padding: "9px 18px", borderRadius: "999px", border: filter === "frontend" ? "1px solid var(--accent)" : "1px solid rgba(148,163,184,0.22)", background: filter === "frontend" ? "var(--accent)" : "rgba(15,23,42,0.65)", color: filter === "frontend" ? "#090d16" : "var(--text)", fontWeight: 600, fontSize: "13px", cursor: "pointer" }}>Frontend &amp; UI (5)</button>
          <button type="button" onClick={() => setFilter("api")} style={{ padding: "9px 18px", borderRadius: "999px", border: filter === "api" ? "1px solid var(--accent)" : "1px solid rgba(148,163,184,0.22)", background: filter === "api" ? "var(--accent)" : "rgba(15,23,42,0.65)", color: filter === "api" ? "#090d16" : "var(--text)", fontWeight: 600, fontSize: "13px", cursor: "pointer" }}>APIs &amp; Full-Stack (4)</button>
        </div>
        <div className="grid-3">
          {filtered.map((p) => (
            <div key={p.title} className="glass-panel project-item" data-cat={p.cat}>
              <div className="project-thumb" onClick={() => setSelected(p)} style={{ cursor: "pointer" }}>
                <img src={p.img} alt={p.title} onError={(e) => { e.currentTarget.src = p.fb; }} />
              </div>
              <span className="kicker-pill">{p.badge}</span>
              <h3 style={{ fontSize: "18px", marginBottom: "6px" }}>{p.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: "13.5px", marginBottom: "10px" }}>{p.desc}</p>
              <p style={{ color: "var(--muted)", fontSize: "12.5px", marginBottom: "12px" }}><strong>What I did:</strong> {p.role}</p>
              <div style={{ marginBottom: "14px" }}>{p.stack.map((t) => <span key={t} className="tag-pill">{t}</span>)}</div>
              <div style={{ display: "flex", gap: "14px", fontSize: "13px", fontWeight: 600, flexWrap: "wrap" }}>
                {p.links.map((l) => <a key={l.href + l.label} href={l.href} target="_blank" rel="noreferrer" style={{ color: l.accent ? "var(--accent)" : "var(--muted)", textDecoration: "none" }}><i className={l.icon} /> {l.label}</a>)}
              </div>
            </div>
          ))}
        </div>
        {selected && (
          <div onClick={() => setSelected(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.72)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 999 }}>
            <div className="glass-panel" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "560px", width: "100%", padding: "24px" }}>
              <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>{selected.title}</h3>
              <p style={{ color: "var(--muted)", marginBottom: "10px" }}>{selected.desc}</p>
              <p style={{ color: "var(--muted)", fontSize: "13px", marginBottom: "14px" }}><strong>What I did:</strong> {selected.role}</p>
              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                {selected.links.map((l) => <a key={l.href + l.label} href={l.href} target="_blank" rel="noreferrer" className="btn-primary">{l.label}</a>)}
                <button type="button" onClick={() => setSelected(null)} className="btn-secondary">Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
