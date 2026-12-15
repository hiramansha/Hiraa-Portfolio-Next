"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const hRef = useRef(null);

  const applyBothThemes = (mode) => {
    const isLight = mode === "light";
    const targets = [document.documentElement, document.body];
    targets.forEach((el) => {
      el.classList.toggle("light", isLight);
      el.classList.toggle("light-mode", isLight);
      el.classList.toggle("light-theme", isLight);
      el.classList.toggle("dark", !isLight);
      el.classList.toggle("dark-mode", !isLight);
      el.classList.toggle("dark-theme", !isLight);
      el.setAttribute("data-theme", isLight ? "light" : "dark");
    });
    localStorage.setItem("theme", mode);
    localStorage.setItem("hira_theme", mode);
    const h = hRef.current;
    if (h) {
      const btn = h.querySelector("button[id*=theme i], button[class*=theme i], button[aria-label*=theme i], #themeToggle, #theme-toggle, .theme-toggle");
      if (btn) {
        const icon = btn.querySelector("i");
        if (icon) icon.className = isLight ? "fas fa-moon" : "fas fa-sun";
      }
    }
  };

  useEffect(() => {
    const h = hRef.current;
    if (!h) return;
    h.querySelectorAll("a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === pathname) a.classList.add("active");
      else if (href && href.startsWith("/") && !href.endsWith(".pdf")) a.classList.remove("active");
    });
    const saved = localStorage.getItem("hira_theme") || localStorage.getItem("theme");
    applyBothThemes(saved === "light" ? "light" : "dark");
    const old = document.getElementById("orig-site-js");
    if (old) old.remove();
    const s = document.createElement("script");
    s.id = "orig-site-js";
    s.src = "/script.js?v=" + Date.now();
    document.body.appendChild(s);
  }, [pathname]);

  const handleHeaderClick = (e) => {
    const btn = e.target.closest("button[id*=theme i], button[class*=theme i], button[aria-label*=theme i], #themeToggle, #theme-toggle, .theme-toggle");
    if (btn) {
      e.preventDefault();
      e.stopPropagation();
      const current = document.documentElement.getAttribute("data-theme") === "light" || document.body.classList.contains("light") || document.body.classList.contains("light-mode");
      applyBothThemes(current ? "dark" : "light");
      return;
    }
    const menuBtn = e.target.closest("#menuToggle, #menu-toggle, .menu-toggle, .hamburger");
    if (menuBtn && hRef.current) {
      e.preventDefault();
      const navMenu = hRef.current.querySelector(".nav-links, .nav-menu, nav ul");
      if (navMenu) navMenu.classList.toggle("active");
    }
  };

  return <header ref={hRef} onClick={handleHeaderClick} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "\r\n    <div class=\"nav-wrap\">\r\n      <a href=\"/\" class=\"logo\"><span class=\"logo-mark\">HM</span> Hira<span>.dev</span></a>\r\n      <ul class=\"nav-links\" id=\"navLinks\">\r\n        <li><a href=\"/\" class=\"active\">Home</a></li>\r\n        <li><a href=\"/about\">About</a></li>\r\n        <li><a href=\"/skills\">Skills</a></li>\r\n        <li><a href=\"/projects\">Projects</a></li>\r\n        <li><a href=\"/contact\">Contact</a></li>\r\n      </ul>\r\n      <div class=\"nav-actions\">\r\n        <button class=\"icon-btn\" id=\"themeToggle\" title=\"Switch Theme\"><i class=\"fas fa-moon\" id=\"themeIcon\"></i></button>\r\n        <a href=\"Hira_Mansha_Resume.pdf\" download class=\"cv-btn\"><i class=\"fas fa-download\"></i> CV</a>\r\n        <button class=\"icon-btn mobile-toggle\" id=\"mobileToggle\" title=\"Menu\"><i class=\"fas fa-bars\"></i></button>\r\n      </div>\r\n    </div>\r\n  " }} />;
}
