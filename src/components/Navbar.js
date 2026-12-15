"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef(null);

  useEffect(() => {
    const h = headerRef.current;
    if (!h) return;
    h.querySelectorAll("a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === pathname) a.classList.add("active");
      else if (href && href.startsWith("/") && !href.endsWith(".pdf")) a.classList.remove("active");
    });
    const syncTheme = (isLight) => {
      document.documentElement.classList.toggle("light", isLight);
      document.body.classList.toggle("light", isLight);
      const btn = h.querySelector("#themeToggle, #theme-toggle, .theme-toggle, button[aria-label*=theme i]");
      if (btn) {
        const icon = btn.querySelector("i");
        if (icon) icon.className = isLight ? "fas fa-moon" : "fas fa-sun";
      }
    };
    syncTheme(localStorage.getItem("theme") === "light");
    const btn = h.querySelector("#themeToggle, #theme-toggle, .theme-toggle, button[aria-label*=theme i]");
    if (btn) {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const nextLight = !document.body.classList.contains("light");
        localStorage.setItem("theme", nextLight ? "light" : "dark");
        syncTheme(nextLight);
      };
    }
    const menuBtn = h.querySelector("#menuToggle, #menu-toggle, .menu-toggle, .hamburger");
    const navMenu = h.querySelector(".nav-links, .nav-menu, nav ul");
    if (menuBtn && navMenu) {
      menuBtn.onclick = (e) => {
        e.preventDefault();
        navMenu.classList.toggle("active");
      };
    }
  }, [pathname]);

  return (
    <header ref={headerRef} className="navbar">
      <div className="container nav-container">
        <a href="/" className="logo">
          <span className="logo-badge">HM</span>
          <span className="logo-text">HIRA <span className="accent">.DEV</span></span>
        </a>
        <nav className="nav-links" id="navLinks">
          <a href="/" className="nav-link">Home</a>
          <a href="/about" className="nav-link">About</a>
          <a href="/skills" className="nav-link">Skills</a>
          <a href="/projects" className="nav-link">Projects</a>
          <a href="/contact" className="nav-link">Contact</a>
        </nav>
        <div className="nav-actions">
          <button id="themeToggle" className="theme-toggle" aria-label="Toggle theme">
            <i className="fas fa-sun"></i>
          </button>
          <a href="/Hira_Mansha_Resume.pdf" download className="btn-cv">
            <i className="fas fa-download"></i> CV
          </a>
          <button id="menuToggle" className="menu-toggle" aria-label="Menu">
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>
    </header>
  );
}
