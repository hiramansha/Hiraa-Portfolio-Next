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
                    <linearGradient id="hmLogoHexGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#d9822b" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#2a9d8f" stopOpacity="0.45" />
                    </linearGradient>
                  </defs>
                  <polygon points="22,2 42,13.5 42,36.5 22,48 2,36.5 2,13.5" fill="url(#hmLogoHexGrad)" stroke="#c88a3c" strokeWidth="1.2" />
                  <text x="22" y="29" textAnchor="middle" fill="#c9721e" fontSize="13" fontWeight="800" fontFamily="sans-serif">HM</text>
                </svg>
              </span>
              <span className="hm-wordmark">HIRA <span className="hm-dotdev">.DEV</span></span>
            </div>
            <p className="hm-footer-bio">Software Engineering student at PTUT Lahore &amp; Full-Stack Web Developer building fast, scalable, and responsive digital solutions.</p>
            <div className="hm-social-row">
              <a href="https://github.com/hiramansha" target="_blank" rel="noreferrer" aria-label="GitHub" className="hm-hex-icon hm-hex-primary">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.02c-3.22.7-3.9-1.38-3.9-1.38-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.72 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.18 1.19a11.1 11.1 0 0 1 5.8 0c2.21-1.5 3.18-1.19 3.18-1.19.63 1.6.23 2.78.11 3.07.74.81 1.19 1.85 1.19 3.11 0 4.45-2.71 5.42-5.29 5.71.41.36.78 1.07.78 2.15v3.19c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/hira-mansha-7905333b5/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hm-hex-icon">
                <span style={{fontWeight:800,fontSize:"13px",letterSpacing:"-0.5px",lineHeight:1}}>in</span>
              </a>
              <a href="mailto:hiramansha527@gmail.com" aria-label="Email" className="hm-hex-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2v.2l8 5 8-5V8H4Zm16 8v-5.4l-7.47 4.67a1 1 0 0 1-1.06 0L4 10.6V16h16Z"/></svg>
              </a>
              <a href="https://wa.me/923055767049" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="hm-hex-icon">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 9.5c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.3l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.1-.1.3 0 .5.3.5.8 1.1 1.4 1.5.5.4 1.1.6 1.5.7.2 0 .4 0 .5-.1l.4-.5c.1-.1.3-.2.5-.1l1.5.7c.2.1.3.3.3.5v.5c0 .3-.1.6-.5.8-.4.2-1.1.4-2.1.1-1-.3-2.2-1-3.3-2.1-1.1-1.1-1.8-2.3-2.1-3.3-.3-1-.1-1.7.1-2.1z"/></svg>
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
              <li><a href="/Hira_Mansha_Resume.pdf" download>⬇ Download CV</a></li>
            </ul>
          </div>
        </div>
        <div className="hm-footer-bottom">
          <span>© 2026 Hira Mansha. All rights reserved.</span>
          <span>Built with Next.js &amp; React ♥</span>
        </div>
      </div>
    </footer>
  );
}
