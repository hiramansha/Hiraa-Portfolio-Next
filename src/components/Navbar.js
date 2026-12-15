"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const hRef = useRef(null);

  useEffect(() => {
    const h = hRef.current;
    if (!h) return;
    h.querySelectorAll("a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === pathname) a.classList.add("active");
      else if (href && href.startsWith("/") && !href.endsWith(".pdf")) a.classList.remove("active");
    });
    const syncTheme = (isLight) => {
      document.documentElement.classList.toggle("light", isLight);
      document.body.classList.toggle("light", isLight);
      const btn = h.querySelector("button[id*=theme i], button[class*=theme i], button[aria-label*=theme i], #themeToggle, #theme-toggle, .theme-toggle");
      if (btn) {
        const icon = btn.querySelector("i");
        if (icon) icon.className = isLight ? "fas fa-moon" : "fas fa-sun";
      }
    };
    syncTheme(localStorage.getItem("theme") === "light");
    const btn = h.querySelector("button[id*=theme i], button[class*=theme i], button[aria-label*=theme i], #themeToggle, #theme-toggle, .theme-toggle");
    if (btn) {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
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

  return <header ref={hRef} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "\r\n    <div class=\"nav-wrap\">\r\n      <a href=\"/\" class=\"logo\"><span class=\"logo-mark\">HM</span> Hira<span>.dev</span></a>\r\n      <ul class=\"nav-links\" id=\"navLinks\">\r\n        <li><a href=\"/\" class=\"active\">Home</a></li>\r\n        <li><a href=\"/about\">About</a></li>\r\n        <li><a href=\"/skills\">Skills</a></li>\r\n        <li><a href=\"/projects\">Projects</a></li>\r\n        <li><a href=\"/contact\">Contact</a></li>\r\n      </ul>\r\n      <div class=\"nav-actions\">\r\n        <button class=\"icon-btn\" id=\"themeToggle\" title=\"Switch Theme\"><i class=\"fas fa-moon\" id=\"themeIcon\"></i></button>\r\n        <a href=\"Hira_Mansha_Resume.pdf\" download class=\"cv-btn\"><i class=\"fas fa-download\"></i> CV</a>\r\n        <button class=\"icon-btn mobile-toggle\" id=\"mobileToggle\" title=\"Menu\"><i class=\"fas fa-bars\"></i></button>\r\n      </div>\r\n    </div>\r\n  " }} />;
}
