"use client";
import Link from "next/link";
export default function Footer(){
  return(
    <footer className="footer">
      <div className="container footer-content">
        <p>© 2026 Hira Mansha. All rights reserved.</p>
        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
