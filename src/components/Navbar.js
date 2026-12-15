"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    header.querySelectorAll("a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === pathname || (pathname === "/" && href === "/")) {
        a.classList.add("active");
      } else if (href && href.startsWith("/") && !href.endsWith(".pdf")) {
        a.classList.remove("active");
      }
    });
    const themeBtn = header.querySelector("#themeToggle, .theme-toggle, button[aria-label*=theme i], button[id*=theme i]");
    const applyTheme = (t) => {
      document.documentElement.setAttribute("data-theme", t);
      document.body.setAttribute("data-theme", t);
      if (t === "light") {
        document.documentElement.classList.add("light-theme", "light-mode");
        document.body.classList.add("light-theme", "light-mode");
      } else {
        document.documentElement.classList.remove("light-theme", "light-mode");
        document.body.classList.remove("light-theme", "light-mode");
      }
      if (themeBtn) {
        const icon = themeBtn.querySelector("i");
        if (icon) icon.className = t === "light" ? "fas fa-moon" : "fas fa-sun";
      }
    };
    const saved = localStorage.getItem("theme") || "dark";
    applyTheme(saved);
    if (themeBtn) {
      themeBtn.onclick = () => {
        const next = (document.documentElement.getAttribute("data-theme") === "light") ? "dark" : "light";
        localStorage.setItem("theme", next);
        applyTheme(next);
      };
    }
    const menuBtn = header.querySelector("#menuToggle, .menu-toggle, .hamburger");
    const navMenu = header.querySelector(".nav-links, .nav-menu, nav ul");
    if (menuBtn && navMenu) {
      menuBtn.onclick = () => navMenu.classList.toggle("active");
    }
  }, [pathname]);
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "<header>\r\n    <div class=\"nav-wrap\">\r\n      <a href=\"/\" class=\"logo\"><span class=\"logo-mark\">HM</span> Hira<span>.dev</span></a>\r\n      <ul class=\"nav-links\" id=\"navLinks\">\r\n        <li><a href=\"/\" class=\"active\">Home</a></li>\r\n        <li><a href=\"/about\">About</a></li>\r\n        <li><a href=\"/skills\">Skills</a></li>\r\n        <li><a href=\"/projects\">Projects</a></li>\r\n        <li><a href=\"/contact\">Contact</a></li>\r\n      </ul>\r\n      <div class=\"nav-actions\">\r\n        <button class=\"icon-btn\" id=\"themeToggle\" title=\"Switch Theme\"><i class=\"fas fa-moon\" id=\"themeIcon\"></i></button>\r\n        <a href=\"Hira_Mansha_Resume.pdf\" download class=\"cv-btn\"><i class=\"fas fa-download\"></i> CV</a>\r\n        <button class=\"icon-btn mobile-toggle\" id=\"mobileToggle\" title=\"Menu\"><i class=\"fas fa-bars\"></i></button>\r\n      </div>\r\n    </div>\r\n  </header>" }} />;
}
