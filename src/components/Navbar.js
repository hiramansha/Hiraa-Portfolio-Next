"use client";
import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const hRef = useRef(null);

  const applyExactOriginalTheme = (isDark) => {
    document.documentElement.classList.toggle("dark-theme", isDark);
    document.body.classList.toggle("light-mode", isDark);
    localStorage.setItem("portfolioTheme", isDark ? "dark" : "light");
    document.documentElement.scrollTop = 0; document.body.scrollTop = 0; window.scrollTo({ top: 0, left: 0, behavior: "instant" }); document.documentElement.scrollTop = 0; document.body.scrollTop = 0; window.scrollTo({ top: 0, left: 0, behavior: "instant" }); const h = hRef.current;
    if (h) {
      const icon = h.querySelector("#themeIcon, #themeToggle i, .theme-toggle i");
      if (icon) icon.className = isDark ? "fas fa-sun" : "fas fa-moon";
    }
  };

  useEffect(() => {
    ["/", "/about", "/skills", "/projects", "/contact"].forEach((r) => router.prefetch(r));
    const handleSpaLinks = (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/") || href.endsWith(".pdf") || a.target === "_blank") return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (href !== window.location.pathname) {
        router.push(href, { scroll: true }); document.documentElement.scrollTop = 0; document.body.scrollTop = 0;
      }
      const navMenu = hRef.current && hRef.current.querySelector(".nav-links, .nav-menu, nav ul");
      if (navMenu) navMenu.classList.remove("active");
    };
    document.addEventListener("click", handleSpaLinks);
    return () => document.removeEventListener("click", handleSpaLinks);
  }, [router]);

  useEffect(() => {
    const h = hRef.current;
    if (!h) return;
    h.querySelectorAll("a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === pathname) a.classList.add("active");
      else if (href && href.startsWith("/") && !href.endsWith(".pdf")) a.classList.remove("active");
    });
    const saved = localStorage.getItem("portfolioTheme");
    applyExactOriginalTheme(saved !== "light");
    const old = document.getElementById("orig-site-js");
    if (old) old.remove();
    const s = document.createElement("script");
    s.id = "orig-site-js";
    s.src = "/script.js?v=" + Date.now();
    document.body.appendChild(s);
    const t = setTimeout(() => {
      if (typeof window.__runHiraEffects === "function") window.__runHiraEffects(); if (typeof window.__fillBars === "function") window.__fillBars();
    }, 80);
    return () => clearTimeout(t);
  }, [pathname]);

  const handleHeaderClick = (e) => {
    const btn = e.target.closest("#themeToggle, #theme-toggle, .theme-toggle, button[aria-label*=theme i]");
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      const willBeDark = !document.documentElement.classList.contains("dark-theme");
      applyExactOriginalTheme(willBeDark);
      return;
    }
    const menuBtn = e.target.closest("#menuToggle, #menu-toggle, .menu-toggle, .hamburger");
    if (menuBtn && hRef.current) {
      e.preventDefault();
      const navMenu = hRef.current.querySelector(".nav-links, .nav-menu, nav ul");
      if (navMenu) navMenu.classList.toggle("active");
    }
  };

  return <header ref={hRef} onClick={handleHeaderClick} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "\r\n    <div class=\"nav-wrap\">\r\n      <a href=\"/\" class=\"logo\"><span class=\"logo-mark\">HM</span> Hira<span>.dev</span></a>\r\n      <ul class=\"nav-links\" id=\"navLinks\">\r\n        <li><a href=\"/\" class=\"active\">Home</a></li>\r\n        <li><a href=\"/about\">About</a></li>\r\n        <li><a href=\"/skills\">Skills</a></li>\r\n        <li><a href=\"/projects\">Projects</a></li>\r\n        <li><a href=\"/contact\">Contact</a></li>\r\n      </ul>\r\n      <div class=\"nav-actions\">\r\n        <button class=\"icon-btn\" id=\"themeToggle\" title=\"Switch Theme\"><i class=\"fas fa-moon\" id=\"themeIcon\"></i></button>\r\n        <a href=\"/Hira_Mansha_Resume.docx\" download class=\"cv-btn\"><i class=\"fas fa-download\"></i> CV</a>\r\n        <button class=\"icon-btn mobile-toggle\" id=\"mobileToggle\" title=\"Menu\"><i class=\"fas fa-bars\"></i></button>\r\n      </div>\r\n    </div>\r\n  " }} />;
}
