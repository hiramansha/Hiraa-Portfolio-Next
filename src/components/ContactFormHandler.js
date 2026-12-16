"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Web3Forms emails each message to the address linked to this key (safe to be public)
const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = "179c2302-382c-4f99-982a-e8e927295a27";

export default function ContactFormHandler() {
  const pathname = usePathname();
  useEffect(() => {
    const form = document.getElementById("contactForm");
    if (!form) return;
    const ac = new AbortController();
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const btn = document.getElementById("submitBtn");
      const status = document.getElementById("statusMsg");
      const val = (id) => document.getElementById(id).value;
      const label = btn.innerHTML;
      btn.disabled = true;
      btn.textContent = "Sending...";
      status.textContent = "";
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: ACCESS_KEY,
            name: val("senderName"),
            email: val("senderEmail"),
            message: val("senderMessage"),
            subject: "Portfolio message: " + val("senderSubject"),
          }),
        });
        const data = await res.json();
        if (!res.ok || String(data.success) !== "true") throw new Error("not sent");
        status.style.color = "#10b981";
        status.textContent = "Your message has been sent. Thank you!";
        form.reset();
      } catch {
        const body = val("senderMessage") + "\n\nFrom: " + val("senderName") + " (" + val("senderEmail") + ")";
        const link = document.createElement("a");
        link.href = "https://mail.google.com/mail/?view=cm&fs=1&to=hiramansha527@gmail.com&su=" +
          encodeURIComponent(val("senderSubject")) + "&body=" + encodeURIComponent(body);
        link.target = "_blank";
        link.rel = "noreferrer";
        link.textContent = "Send via Gmail";
        link.className = "btn-glass";
        link.style.marginTop = "10px";
        status.style.color = "var(--text)";
        status.textContent = "One more step: your message is ready to send. ";
        status.appendChild(link);
      }
      btn.disabled = false;
      btn.innerHTML = label;
    }, { signal: ac.signal });
    return () => ac.abort();
  }, [pathname]);
  return null;
}
