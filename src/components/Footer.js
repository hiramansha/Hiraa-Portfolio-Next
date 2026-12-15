import Link from "next/link";
export default function Footer() {
  return (
    <footer className="hira-main-footer">
      <div className="hira-footer-inner">
        <div>
          <strong>Hira Mansha</strong>
          <p>Full-Stack Web Developer & UI/UX Designer</p>
        </div>
        <div className="hira-footer-links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="hira-footer-copy">© 2026 Hira Mansha. All rights reserved.</div>
      </div>
    </footer>
  );
}
