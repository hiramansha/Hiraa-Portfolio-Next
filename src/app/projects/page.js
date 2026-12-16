"use client";

import { useState } from "react";

const PROJECTS = [{"cat":"frontend","badge":"E-COMMERCE","title":"Online Gift Store (HiraShoporaa)","img":"/images/shoporaa.png","fb":"https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80","desc":"Online gift store with a shopping cart, user accounts, order history and an admin dashboard.","role":"Built the storefront with category filters and cart, admin pages for products, orders and users, and an Express + MongoDB backend.","stack":["HTML5","CSS3","JavaScript","Express","MongoDB"],"links":[{"href":"https://github.com/hiramansha/HiraShoporaa","label":"Code","icon":"fab fa-github","accent":false},{"href":"https://hiramansha.github.io/HiraShoporaa/","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"frontend","badge":"WEB APP","title":"AASRA Foundation","img":"/images/aasra.png","fb":"https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=800&q=80","desc":"Bilingual welfare platform for people in Lahore, with donation pledges, volunteer applications and help requests.","role":"Built the public pages with a language switch, an admin dashboard and the backend that stores submissions.","stack":["HTML5","CSS3","JavaScript","Express","MongoDB"],"links":[{"href":"https://github.com/hiramansha/AASRA-Foundation","label":"GitHub","icon":"fab fa-github","accent":false},{"href":"https://hiramansha.github.io/AASRA-Foundation/","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"api","badge":"FULL-STACK","title":"TaskFlow | Task Management System","img":"/images/taskflow.png","fb":"https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80","desc":"Task manager where users sign in, add tasks and filter their work.","role":"Built the responsive interface and a REST API with user authentication and a database.","stack":["JavaScript","Node.js","Express","MongoDB","REST API"],"links":[{"href":"https://hiramansha.github.io/TaskFlow-Task-Management-System/","label":"Frontend","icon":"fas fa-external-link-alt","accent":true},{"href":"https://cloudflare-backend.23-st-028.workers.dev/","label":"Backend API","icon":"fas fa-server","accent":false}]},{"cat":"frontend","badge":"WEB APP","title":"JobNest","img":"/images/jobnest.png","fb":"https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80","desc":"Job portal where users can search, save and apply for jobs, and post new openings.","role":"Built the search and filter screens, saved jobs, applications and job posting flows.","stack":["HTML5","CSS3","JavaScript","Local Storage"],"links":[{"href":"https://github.com/hiramansha/JobNest","label":"GitHub","icon":"fab fa-github","accent":false},{"href":"https://hiramansha.github.io/JobNest/","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"api","badge":"REST API","title":"Weather Forecast App","img":"/images/weatherapp.png","fb":"https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=800&q=80","desc":"Weather app with city search, current-location forecast and air quality.","role":"Connected the Open-Meteo APIs and the browser location feature, and updated the page without reloading.","stack":["JavaScript","Open-Meteo API","Geolocation"],"links":[{"href":"https://github.com/hiramansha/WeatherApp","label":"Code","icon":"fab fa-github","accent":false},{"href":"https://hiramansha.github.io/WeatherApp/","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"frontend","badge":"WEB APP","title":"Ayto HomeFinder","img":"/images/homefinder.png","fb":"https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80","desc":"Modern real estate property finder with clean UI cards and structured search experience.","role":"Built property listing cards, clean search layout, and responsive real estate UI.","stack":["React","TypeScript","TanStack Start","Vercel"],"links":[{"href":"https://github.com/hiramansha/ayto-homefinder","label":"GitHub","icon":"fab fa-github","accent":false},{"href":"https://ayto-homefinder.vercel.app","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"frontend","badge":"WEB APP","title":"Explore with Hira","img":"/images/explore.png","fb":"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80","desc":"Country explorer: search or pick any country and see its flag and details.","role":"Built the searchable country dropdown, detail view and light/dark theme.","stack":["HTML5","CSS3","JavaScript"],"links":[{"href":"https://github.com/hiramansha/Explore-with-Hira","label":"GitHub","icon":"fab fa-github","accent":false},{"href":"https://hiramansha.github.io/Explore-with-Hira/","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"api","badge":"FULL-STACK","title":"Hiraa Portfolio Next","img":"/images/portfolio-next.png","fb":"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80","desc":"Personal developer portfolio built with Next.js showcasing software engineering projects, skills, and contact.","role":"Built responsive multi-page portfolio architecture, light/dark theme toggle, smooth navigation, and contact integration.","stack":["Next.js","React","JavaScript","CSS3","Vercel"],"links":[{"href":"https://github.com/hiramansha/Hiraa-Portfolio-Next","label":"GitHub","icon":"fab fa-github","accent":false},{"href":"https://hiraa-portfolio-next-ochre.vercel.app","label":"Live Demo","icon":"fas fa-external-link-alt","accent":true}]},{"cat":"api","badge":"FULL-STACK","title":"Hira.dev Full-Stack Portfolio","img":"/images/portfolio.png","fb":"https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80","desc":"Earlier version of my portfolio, with five responsive pages and light/dark themes.","role":"Built the multi-page layout and a serverless contact form backed by Cloudflare D1.","stack":["HTML/CSS/JS","Cloudflare D1","Vercel"],"links":[{"href":"https://github.com/hiramansha/Hiraa-Portfolio","label":"Code","icon":"fab fa-github","accent":false},{"href":"https://hiraa-portfolio.vercel.app","label":"Live","icon":"fas fa-external-link-alt","accent":true}]}];
const TABS = [["all","All Projects (9)"],["frontend","Frontend & UI (5)"],["api","APIs & Full-Stack (4)"]];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const filtered = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);
  return (
    <main className="section-pad pf-page-enter">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "28px" }} className="pf-hero-rise">
          <p className="kicker-pill">HOME / PROJECTS</p>
          <h1 style={{ fontSize: "36px", margin: "10px 0", letterSpacing: "-0.02em" }}>MY PROJECTS</h1>
          <p style={{ color: "var(--muted)", maxWidth: "640px", margin: "0 auto", lineHeight: 1.65 }}>Responsive web applications, REST API integrations, and full-stack projects built by Hira Mansha.</p>
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap", marginBottom: "32px" }} className="pf-tabs-rise">
          {TABS.map(([key, label]) => {
            const active = filter === key;
            return (
              <button key={key} type="button" onClick={() => setFilter(key)} className="pf-filter-btn" style={{ padding: "9px 18px", borderRadius: "999px", border: active ? "1px solid var(--accent)" : "1px solid rgba(148,163,184,0.22)", background: active ? "var(--accent)" : "rgba(15,23,42,0.72)", color: active ? "#090d16" : "var(--text)", fontWeight: 600, fontSize: "13px", cursor: "pointer", transition: "transform 0.25s cubic-bezier(0.22,1,0.36,1), background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease" }}>{label}</button>
            );
          })}
        </div>
        <div className="grid-3">
          {filtered.map((p, idx) => (
            <div key={p.title} className="glass-panel project-item pf-card-motion" data-cat={p.cat} style={{ animationDelay: `${Math.min(idx * 65, 450)}ms` }}>
              <div className="project-thumb" onClick={() => setSelected(p)} style={{ cursor: "pointer", borderRadius: "12px", overflow: "hidden", marginBottom: "14px" }}>
                <img src={p.img} alt={p.title} onError={(e) => { e.currentTarget.src = p.fb; }} className="pf-thumb-img" style={{ width: "100%", height: "180px", objectFit: "cover", display: "block" }} />
              </div>
              <span className="kicker-pill">{p.badge}</span>
              <h3 style={{ fontSize: "18px", margin: "8px 0 6px" }}>{p.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: "13.5px", marginBottom: "10px", lineHeight: 1.55 }}>{p.desc}</p>
              <p style={{ color: "var(--muted)", fontSize: "12.5px", marginBottom: "12px", lineHeight: 1.5 }}><strong>What I did:</strong> {p.role}</p>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "14px" }}>{p.stack.map((t) => <span key={t} className="tag-pill pf-pill">{t}</span>)}</div>
              <div style={{ display: "flex", gap: "14px", fontSize: "13px", fontWeight: 600, flexWrap: "wrap" }}>
                {p.links.map((l) => <a key={l.href + l.label} href={l.href} target="_blank" rel="noreferrer" className="pf-link" style={{ color: l.accent ? "var(--accent)" : "var(--muted)", textDecoration: "none" }}><i className={l.icon} /> {l.label}</a>)}
              </div>
            </div>
          ))}
        </div>
        {selected && (
          <div onClick={() => setSelected(null)} className="pf-modal-backdrop" style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", zIndex: 999 }}>
            <div className="glass-panel pf-modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "560px", width: "100%", padding: "24px" }}>
              <img src={selected.img} alt={selected.title} onError={(e) => { e.currentTarget.src = selected.fb; }} style={{ width: "100%", height: "210px", objectFit: "cover", borderRadius: "12px", marginBottom: "14px" }} />
              <h3 style={{ fontSize: "20px", marginBottom: "8px" }}>{selected.title}</h3>
              <p style={{ color: "var(--muted)", marginBottom: "10px", lineHeight: 1.6 }}>{selected.desc}</p>
              <p style={{ color: "var(--muted)", fontSize: "13px", marginBottom: "16px", lineHeight: 1.55 }}><strong>What I did:</strong> {selected.role}</p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
                {selected.links.map((l) => <a key={l.href + l.label} href={l.href} target="_blank" rel="noreferrer" style={{ padding: "8px 16px", borderRadius: "999px", background: l.accent ? "var(--accent)" : "rgba(148,163,184,0.16)", color: l.accent ? "#090d16" : "var(--text)", fontWeight: 600, fontSize: "13px", textDecoration: "none" }}>{l.label}</a>)}
                <button type="button" onClick={() => setSelected(null)} style={{ padding: "8px 16px", borderRadius: "999px", border: "1px solid rgba(148,163,184,0.25)", background: "transparent", color: "var(--text)", fontWeight: 600, fontSize: "13px", cursor: "pointer" }}>Close</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
