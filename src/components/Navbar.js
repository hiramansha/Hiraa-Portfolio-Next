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
    const applyTheme = (mode) => {
      const isLight = mode === "light";
      document.documentElement.setAttribute("data-theme", mode);
      document.body.setAttribute("data-theme", mode);
      ["light-theme", "light-mode", "light"].forEach((cls) => {
        document.documentElement.classList.toggle(cls, isLight);
        document.body.classList.toggle(cls, isLight);
      });
      const btn = h.querySelector("button[id*=theme i], button[class*=theme i], button[aria-label*=theme i], #themeToggle, #theme-toggle, .theme-toggle");
      if (btn) {
        const icon = btn.querySelector("i");
        if (icon) icon.className = isLight ? "fas fa-moon" : "fas fa-sun";
      }
    };
    applyTheme(localStorage.getItem("theme") || "dark");
    const btn = h.querySelector("button[id*=theme i], button[class*=theme i], button[aria-label*=theme i], #themeToggle, #theme-toggle, .theme-toggle");
    if (btn) {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        const isLight = document.documentElement.getAttribute("data-theme") === "light";
        const next = isLight ? "dark" : "light";
        localStorage.setItem("theme", next);
        applyTheme(next);
      };
    }
    const menuBtn = h.querySelector("#menuToggle, #menu-toggle, .menu-toggle, .hamburger");
    const navMenu = h.querySelector(".nav-links, .nav-menu, nav ul, nav");
    if (menuBtn && navMenu) {
      menuBtn.onclick = (e) => {
        e.preventDefault();
        navMenu.classList.toggle("active");
      };
    }
  }, [pathname]);

  return <header ref={headerRef} className="nav-wrap" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "\r\n    <div class=\"nav-wrap\">\r\n      <a href=\"/\" class=\"logo\"><span class=\"logo-mark\">HM</span> Hira<span>.dev</span></a>\r\n      <ul class=\"nav-links\" id=\"navLinks\">\r\n        <li><a href=\"/\" class=\"active\">Home</a></li>\r\n        <li><a href=\"/about\">About</a></li>\r\n        <li><a href=\"/skills\">Skills</a></li>\r\n        <li><a href=\"/projects\">Projects</a></li>\r\n        <li><a href=\"/contact\">Contact</a></li>\r\n      </ul>\r\n      <div class=\"nav-actions\">\r\n        <button class=\"icon-btn\" id=\"themeToggle\" title=\"Switch Theme\"><i class=\"fas fa-moon\" id=\"themeIcon\"></i></button>\r\n        <a href=\"Hira_Mansha_Resume.pdf\" download class=\"cv-btn\"><i class=\"fas fa-download\"></i> CV</a>\r\n        <button class=\"icon-btn mobile-toggle\" id=\"mobileToggle\" title=\"Menu\"><i class=\"fas fa-bars\"></i></button>\r\n      </div>\r\n    </div>\r\n  " }} />;
}
