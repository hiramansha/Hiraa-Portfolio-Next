"use client";
import Link from "next/link";
export default function Footer(){
  return(
    <footer className="hm-footer" aria-label="Site Footer">
      <div className="hm-footer-container">
        <div className="hm-footer-grid">
          <div className="hm-footer-brand-col">
            <div className="hm-footer-logo-row">
              <span className="hm-hex-badge" aria-hidden="true">
                <svg viewBox="0 0 44 48" width="38" height="42">
                  <defs>
                    <linearGradient id="hmHexGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#d9822b" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#2a9d8f" stopOpacity="0.28" />
                    </linearGradient>
                  </defs>
                  <polygon points="22,2 42,13.5 42,36.5 22,48 2,36.5 2,13.5" fill="url(#hmHexGrad)" stroke="#d9822b" strokeWidth="1.8" />
                  <text x="22" y="29" textAnchor="middle" fill="#c9721e" fontSize="13" fontWeight="800" fontFamily="sans-serif">HM</text>
                </svg>
              </span>
              <span className="hm-wordmark">HIRA <span className="hm-dotdev">.DEV</span></span>
            </div>
            <p className="hm-footer-bio">Software Engineering student at PTUT Lahore &amp; Full-Stack Web Developer building fast, scalable, and responsive digital solutions.</p>
            <div className="hm-social-row">
              <a href="https://github.com/hiramansha" target="_blank" rel="noreferrer" aria-label="GitHub" className="hm-hex-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.02c-3.22.7-3.9-1.38-3.9-1.38-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.72 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.18 1.19a11.1 11.1 0 0 1 5.8 0c2.21-1.5 3.18-1.19 3.18-1.19.63 1.6.23 2.78.11 3.07.74.81 1.19 1.85 1.19 3.11 0 4.45-2.71 5.42-5.29 5.71.41.36.78 1.07.78 2.15v3.19c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hm-hex-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6.94 8.5H3.56V19.5h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-2.77-1.48-4.06-3.45-4.06-1.59 0-2.3.87-2.7 1.49V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.87-1.35 1.89-1.35 1.33 0 1.86 1.02 1.86 2.51v5.88h3.38v-6.64Z"/></svg>
              </a>
              <a href="mailto:hiramansha527@gmail.com" aria-label="Email" className="hm-hex-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2v.2l8 5 8-5V8H4Zm16 8v-5.4l-7.47 4.67a1 1 0 0 1-1.06 0L4 10.6V16h16Z"/></svg>
              </a>
              <a href="https://wa.me/923055767049" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="hm-hex-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.46 15.08L2.2 22l5.06-1.33A9.93 9.93 0 1 0 12.04 2Zm5.76 14.12c-.24.68-1.4 1.3-1.92 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.83-4.21-4.98-4.41-.15-.2-1.19-1.58-1.19-3.01 0-1.43.75-2.13 1.02-2.42.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.25.6.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.71-.17 1.39Z"/></svg>
              </a>
            </div>
          </div>
          <div className="hm-footer-col">
            <h3>PAGES</h3>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/skills">Skills</Link></li>
              <li><Link href="/projects">Projects</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="hm-footer-col">
            <h3>SERVICES</h3>
            <ul>
              <li><Link href="/skills">Web App Development</Link></li>
              <li><Link href="/skills">API &amp; Backend Systems</Link></li>
              <li><Link href="/skills">Database &amp; Cloud</Link></li>
              <li><Link href="/skills">UI / UX &amp; AI Media</Link></li>
            </ul>
          </div>
          <div className="hm-footer-col hm-contact-col">
            <h3>GET IN TOUCH</h3>
            <ul>
              <li><a href="mailto:hiramansha527@gmail.com">✉ hiramansha527@gmail.com</a></li>
              <li><a href="tel:+923055767049">☎ +92 305 5767049</a></li>
              <li><span>📍 Johar Town, Lahore</span></li>
              <li><a href="/Hira_Mansha_CV.pdf" download>⬇ Download CV</a></li>
            </ul>
          </div>
        </div>
        <div className="hm-footer-bottom">
          <span>© 2026 Hira Mansha. All rights reserved.</span>
          <span>Built with HTML, CSS, JS &amp; Next.js ♥</span>
        </div>
      </div>
    </footer>
  );
}
