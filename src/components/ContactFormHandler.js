"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// FormSubmit emails each message to this address (activate once via the email it sends)
const ENDPOINT = "https://formsubmit.co/ajax/hiramansha527@gmail.com";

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
            name: val("senderName"),
            email: val("senderEmail"),
            subject: val("senderSubject"),
            message: val("senderMessage"),
            _subject: "Portfolio message: " + val("senderSubject"),
          }),
        });
        const data = await res.json();
        if (!res.ok || String(data.success) !== "true") throw new Error("not sent");
        status.style.color = "#10b981";
        status.textContent = "Your message has been sent. Thank you!";
        form.reset();
      } catch {
        status.style.color = "#ef4444";
        status.textContent = "Message could not be sent. Please email hiramansha527@gmail.com directly.";
      }
      btn.disabled = false;
      btn.innerHTML = label;
    }, { signal: ac.signal });
    return () => ac.abort();
  }, [pathname]);
  return null;
}
