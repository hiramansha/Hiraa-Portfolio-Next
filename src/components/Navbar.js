"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
export default function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved !== "light";
    setDark(isDark);
    document.documentElement.classList.toggle("dark-theme", isDark);
  }, []);
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark-theme", next);
  };
  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/skills", label: "Skills" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" }
  ];
  return (
    <header className="hira-main-header">
      <div className="hira-nav-inner">
        <Link href="/" className="hira-brand" onClick={() => setOpen(false)}>Hira Mansha</Link>
        <nav className={"hira-nav-links " + (open ? "open" : "")}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={pathname === l.href ? "active" : ""}>{l.label}</Link>
          ))}
        </nav>
        <div className="hira-nav-actions">
          <button type="button" onClick={toggleTheme} className="hira-theme-btn" aria-label="Toggle Theme">{dark ? "☀️ Light" : "🌙 Dark"}</button>
          <button type="button" onClick={() => setOpen(!open)} className="hira-menu-btn" aria-label="Menu">☰</button>
        </div>
      </div>
    </header>
  );
}
