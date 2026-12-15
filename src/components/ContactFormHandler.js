"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function ContactFormHandler() {
  const pathname = usePathname();
  useEffect(() => {
    const forms = document.querySelectorAll("form");
    forms.forEach((form) => {
      if (form.dataset.hiraContactBound) return;
      form.dataset.hiraContactBound = "1";
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = form.querySelector("button[type=submit], button");
        const origHtml = btn ? btn.innerHTML : "";
        if (btn) { btn.disabled = true; btn.innerHTML = "Sending Message..."; }
        const inputs = form.querySelectorAll("input, select, textarea");
        const payload = {};
        inputs.forEach((el, i) => { payload[el.name || el.placeholder || ("field_" + i)] = el.value; });
        try {
          const saved = JSON.parse(localStorage.getItem("hira_messages") || "[]");
          saved.push({ ...payload, date: new Date().toLocaleString() });
          localStorage.setItem("hira_messages", JSON.stringify(saved));
          await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        } catch (_) {}
        let banner = form.querySelector(".hira-form-success");
        if (!banner) {
          banner = document.createElement("div");
          banner.className = "hira-form-success";
          banner.style.cssText = "margin-top:16px;padding:14px 18px;border-radius:10px;background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.55);color:#10b981;font-weight:600;font-size:14px;text-align:center;animation:hiraKineticEnter 0.4s ease both;";
          form.appendChild(banner);
        }
        banner.innerHTML = "✓ Shukriya! Aapka message successfully save aur send ho gaya hai.";
        form.reset();
        if (btn) { btn.disabled = false; btn.innerHTML = origHtml; }
        setTimeout(() => { if (banner) banner.remove(); }, 6000);
      });
    });
  }, [pathname]);
  return null;
}
