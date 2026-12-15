"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const wrapRef = useRef(null);

  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;
    root.querySelectorAll("a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === pathname) a.classList.add("active");
      else if (href && href.startsWith("/") && !href.endsWith(".pdf")) a.classList.remove("active");
    });
    const applyTheme = (mode) => {
      const isLight = mode === "light";
      document.documentElement.classList.toggle("light-theme", isLight);
      document.documentElement.classList.toggle("light-mode", isLight);
      document.body.classList.toggle("light-theme", isLight);
      document.body.classList.toggle("light-mode", isLight);
      document.documentElement.setAttribute("data-theme", mode);
      const btn = root.querySelector("button[id*=theme i], button[class*=theme i], button[aria-label*=theme i], #themeToggle, #theme-toggle, .theme-toggle");
      if (btn) {
        const icon = btn.querySelector("i");
        if (icon) icon.className = isLight ? "fas fa-moon" : "fas fa-sun";
      }
    };
    const saved = localStorage.getItem("theme") || "dark";
    applyTheme(saved);
    const btn = root.querySelector("button[id*=theme i], button[class*=theme i], button[aria-label*=theme i], #themeToggle, #theme-toggle, .theme-toggle");
    if (btn) {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const isCurrentlyLight = document.body.classList.contains("light-theme") || document.body.classList.contains("light-mode");
        const next = isCurrentlyLight ? "dark" : "light";
        localStorage.setItem("theme", next);
        applyTheme(next);
      };
    }
    const menuBtn = root.querySelector("#menuToggle, #menu-toggle, .menu-toggle, .hamburger");
    const navMenu = root.querySelector(".nav-links, .nav-menu, nav ul");
    if (menuBtn && navMenu) {
      menuBtn.onclick = () => navMenu.classList.toggle("active");
    }
  }, [pathname]);

  return <div ref={wrapRef} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "<header>\r\n    <div class=\"nav-wrap\">\r\n      <a href=\"/\" class=\"logo\"><span class=\"logo-mark\">HM</span> Hira<span>.dev</span></a>\r\n      <ul class=\"nav-links\" id=\"navLinks\">\r\n        <li><a href=\"/\" class=\"active\">Home</a></li>\r\n        <li><a href=\"/about\">About</a></li>\r\n        <li><a href=\"/skills\">Skills</a></li>\r\n        <li><a href=\"/projects\">Projects</a></li>\r\n        <li><a href=\"/contact\">Contact</a></li>\r\n      </ul>\r\n      <div class=\"nav-actions\">\r\n        <button class=\"icon-btn\" id=\"themeToggle\" title=\"Switch Theme\"><i class=\"fas fa-moon\" id=\"themeIcon\"></i></button>\r\n        <a href=\"Hira_Mansha_Resume.pdf\" download class=\"cv-btn\"><i class=\"fas fa-download\"></i> CV</a>\r\n        <button class=\"icon-btn mobile-toggle\" id=\"mobileToggle\" title=\"Menu\"><i class=\"fas fa-bars\"></i></button>\r\n      </div>\r\n    </div>\r\n  </header>" }} />;
}
