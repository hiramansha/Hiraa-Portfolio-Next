import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>© {new Date().getFullYear()} Hira Mansha. Built with Next.js &amp; React.</p>
        <div className="social-links">
          <a href="https://github.com/hiramansha" target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fab fa-github"></i></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
          <Link href="/contact" aria-label="Contact"><i className="fas fa-envelope"></i></Link>
        </div>
      </div>
    </footer>
  );
}
