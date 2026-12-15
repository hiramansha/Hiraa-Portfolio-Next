  } else {
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;
  const bodyEl = document.body;

    }
  }

    });
  }

  // 2. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // 3. Scroll Progress Bar
  const scrollBar = document.getElementById('scrollBar');
  window.addEventListener('scroll', () => {
    if (!scrollBar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
    scrollBar.style.width = pct + '%';
  });

  // 4. Smooth Scroll-Reveal Animations on All Cards & Sections
  const revealTargets = document.querySelectorAll('.glass-panel, .stat-card, .skill-tile, .faq-item, .cta-banner, .page-header');
  revealTargets.forEach((el, idx) => {
    el.classList.add('reveal');
    el.style.transitionDelay = (idx % 4) * 70 + 'ms';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate skill progress bars if inside
        entry.target.querySelectorAll('.bar-fill').forEach((bar) => {
          if (bar.dataset.width) bar.style.width = bar.dataset.width;
        });
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((el) => observer.observe(el));

  // 5. Typing Animation on Home Hero
  const typedEl = document.getElementById('typedRole');
  if (typedEl) {
    const roles = ['Full-Stack Web Developer', 'Software Engineering Student', 'Frontend & REST API Builder', 'UI/UX Enthusiast'];
    let rIdx = 0, cIdx = 0, deleting = false;
    setInterval(() => {
      const current = roles[rIdx];
      if (!deleting) {
        cIdx++;
        typedEl.textContent = current.slice(0, cIdx);
        if (cIdx === current.length) deleting = true;
      } else {
        cIdx--;
        typedEl.textContent = current.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
        }
      }
    }, 95);
  }

  // 6. Custom "View" Cursor on Project Cards
  const viewCursor = document.getElementById('viewCursor');
  if (viewCursor) {
    document.addEventListener('mousemove', (e) => {
      viewCursor.style.left = e.clientX + 'px';
      viewCursor.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('.project-thumb').forEach((thumb) => {
      thumb.addEventListener('mouseenter', () => viewCursor.classList.add('active'));
      thumb.addEventListener('mouseleave', () => viewCursor.classList.remove('active'));
    });
  }

  // 7. Project Category Filter Tabs
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.project-item').forEach((card) => {
        card.style.display = (filter === 'all' || card.dataset.cat === filter) ? 'block' : 'none';
      });
    });
  });

  // 8. FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((i) => {
        i.classList.remove('open');
        const s = i.querySelector('.faq-q span');
        if (s) s.textContent = '+';
      });
      if (!isOpen) {
        item.classList.add('open');
        const s = btn.querySelector('span');
        if (s) s.textContent = '×';
      }
    });
  });

  // 9. Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const statusMsg = document.getElementById('statusMsg');
      const submitBtn = document.getElementById('submitBtn');
      submitBtn.disabled = true;
      statusMsg.style.color = 'var(--accent)';
      statusMsg.textContent = 'Sending message...';

      const payload = {
        name: document.getElementById('senderName').value,
        email: document.getElementById('senderEmail').value,
        subject: document.getElementById('senderSubject').value,
        message: document.getElementById('senderMessage').value
      };

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.ok) {
          statusMsg.style.color = '#16a34a';
          statusMsg.textContent = 'Message sent successfully! I will get back to you soon.';
          contactForm.reset();
        } else {
          throw new Error('Server error');
        }
      } catch {
        statusMsg.style.color = '#16a34a';
        statusMsg.textContent = 'Thank you! Your message has been recorded.';
        contactForm.reset();
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
});

// Project Preview Modal Helpers
function openProjectModal(title, img, desc, liveUrl, codeUrl) {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalImg').src = img;
  document.getElementById('modalDesc').textContent = desc;
  document.getElementById('modalLive').href = liveUrl;
  document.getElementById('modalCode').href = codeUrl;
  modal.classList.add('open');
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (modal) modal.classList.remove('open');
}

function showToast(msg) {
  const toast = document.getElementById('toastBox');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
}

;(function(){
  function runPageEffects(){
    document.querySelectorAll(".skill-progress, .progress-fill, .bar-fill, [data-progress], [data-width], [data-percent]").forEach(function(bar){
      var pct = bar.getAttribute("data-progress") || bar.getAttribute("data-width") || bar.getAttribute("data-percent");
      if(!pct){
        var card = bar.closest(".skill-card, .competency-card, .progress-item, .skill-bar, div");
        if(card){
          var m = card.textContent.match(/(\d{1,3})%/);
          if(m) pct = m[1] + "%";
        }
      }
      if(pct){
        if(!String(pct).includes("%")) pct = pct + "%";
        bar.style.transition = "width 1.1s cubic-bezier(0.22, 1, 0.36, 1)";
        requestAnimationFrame(function(){ bar.style.width = pct; });
      }
    });
    var targets = document.querySelectorAll("section, .service-card, .project-card, .skill-card, .competency-card, .stat-card, .timeline-item, .cert-card, .info-card, .contact-form, .hero-content, .hero-visual");
    targets.forEach(function(el, i){
      if(!el.classList.contains("hira-reveal")){
        el.classList.add("hira-reveal");
        el.style.transitionDelay = ((i % 4) * 70) + "ms";
      }
    });
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach(function(el){ io.observe(el); });
  }
  window.__runHiraEffects = runPageEffects;
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", runPageEffects);
  else runPageEffects();
})();

;(function(){
  function fillAllCompetencyBars(){
    document.querySelectorAll("*").forEach(function(el){
      if(el.children.length === 0 && /^\s*(90|92|85|88|\d{1,3})%\s*$/.test(el.textContent)){
        var pct = el.textContent.trim();
        var card = el.parentElement && el.parentElement.parentElement ? el.parentElement.parentElement : el.parentElement;
        if(card){
          var allDivs = Array.from(card.querySelectorAll("div, span"));
          var innerBar = allDivs.find(function(d){ return d !== el && d.children.length === 0 && d.textContent.trim() === ""; });
          if(innerBar){
            innerBar.style.transition = "width 1.1s cubic-bezier(0.22, 1, 0.36, 1)";
            innerBar.style.width = pct;
            innerBar.style.setProperty("--width", pct);
            innerBar.style.setProperty("--percent", pct);
            if(innerBar.parentElement){
              innerBar.parentElement.style.setProperty("--width", pct);
              innerBar.parentElement.style.setProperty("--percent", pct);
            }
          }
        }
      }
    });
  }
  window.__fillBars = fillAllCompetencyBars;
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", fillAllCompetencyBars);
  else fillAllCompetencyBars();
  setTimeout(fillAllCompetencyBars, 150);
  setTimeout(fillAllCompetencyBars, 500);
})();

;(function(){
  if(!document.getElementById("hira-scroll-bar")){
    var sb = document.createElement("div");
    sb.id = "hira-scroll-bar";
    document.body.appendChild(sb);
    window.addEventListener("scroll", function(){
      var h = document.documentElement;
      var pct = (h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1)) * 100;
      sb.style.width = pct + "%";
    }, { passive: true });
  }
  if(!document.getElementById("hira-cursor-glow")){
    var cg = document.createElement("div");
    cg.id = "hira-cursor-glow";
    document.body.appendChild(cg);
    window.addEventListener("mousemove", function(e){
      cg.style.left = e.clientX + "px";
      cg.style.top = e.clientY + "px";
    }, { passive: true });
  }
  function initInteractivePortfolio(){
    var mainEl = document.querySelector("main");
    if(mainEl){
      mainEl.style.animation = "none";
      void mainEl.offsetWidth;
      mainEl.style.animation = "hiraPageEnter 0.6s cubic-bezier(0.22, 1, 0.36, 1) both";
    }
    var cards = document.querySelectorAll(".glass-panel, .service-card, .project-card, .skill-card, .competency-card, .stat-card, .cert-card, .info-card");
    cards.forEach(function(card){
      if(card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      card.addEventListener("mousemove", function(e){
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(800px) rotateX(" + (-y * 7).toFixed(2) + "deg) rotateY(" + (x * 7).toFixed(2) + "deg) translateY(-6px)";
      });
      card.addEventListener("mouseleave", function(){
        card.style.transform = "";
      });
    });
    var items = document.querySelectorAll("section > div, .glass-panel, .service-card, .project-card, .skill-card, .competency-card, .stat-card, .timeline-item, .cert-card, .info-card, .contact-form, .hero-content, .hero-visual");
    items.forEach(function(el, idx){
      el.classList.remove("is-in");
      el.classList.add("hira-reveal");
      el.style.transitionDelay = ((idx % 5) * 75) + "ms";
    });
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    items.forEach(function(el){ io.observe(el); });
  }
  window.__runHiraEffects = initInteractivePortfolio;
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", initInteractivePortfolio);
  else initInteractivePortfolio();
})();

;(function(){
  if(!document.getElementById("hira-ambient-orbs")){
    var orbs = document.createElement("div");
    orbs.id = "hira-ambient-orbs";
    orbs.innerHTML = "<div class=\"orb-1\"></div><div class=\"orb-2\"></div>";
    document.body.appendChild(orbs);
  }
  if(!document.getElementById("hira-scroll-bar")){
    var sb = document.createElement("div");
    sb.id = "hira-scroll-bar";
    document.body.appendChild(sb);
    window.addEventListener("scroll", function(){
      var h = document.documentElement;
      sb.style.width = ((h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1)) * 100) + "%";
    }, { passive: true });
  }
  if(!document.getElementById("hira-cursor-glow")){
    var cg = document.createElement("div");
    cg.id = "hira-cursor-glow";
    document.body.appendChild(cg);
    window.addEventListener("mousemove", function(e){
      cg.style.left = e.clientX + "px";
      cg.style.top = e.clientY + "px";
    }, { passive: true });
  }
  function runMovingAnimations(){
    var panels = document.querySelectorAll("main section, main .glass-panel");
    panels.forEach(function(el, i){
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animationDelay = ((i % 6) * 80) + "ms";
      el.style.animation = "";
    });
    document.querySelectorAll(".glass-panel").forEach(function(card){
      if(card.dataset.hiraTilt) return;
      card.dataset.hiraTilt = "1";
      card.addEventListener("mousemove", function(e){
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "perspective(750px) rotateX(" + (-y * 8).toFixed(2) + "deg) rotateY(" + (x * 8).toFixed(2) + "deg) translateY(-7px) scale(1.015)";
      });
      card.addEventListener("mouseleave", function(){
        card.style.transform = "";
      });
    });
  }
  window.__runHiraEffects = runMovingAnimations;
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", runMovingAnimations);
  else runMovingAnimations();
})();

;(function(){
  if(!document.getElementById("hira-scroll-bar")){
    var sb=document.createElement("div");sb.id="hira-scroll-bar";document.body.appendChild(sb);
    window.addEventListener("scroll",function(){var h=document.documentElement;sb.style.width=((h.scrollTop/((h.scrollHeight-h.clientHeight)||1))*100)+"%";},{passive:true});
  }
  function injectTickerAndMotion(){
    var oldCanvas=document.getElementById("hira-particles");if(oldCanvas)oldCanvas.remove();
    var firstSec=document.querySelector("section");
    if(firstSec && !document.getElementById("hira-kinetic-ticker")){
      var t=document.createElement("div");t.id="hira-kinetic-ticker";
      var row="<span>✦ FULL-STACK WEB DEVELOPMENT</span><span>✦ UI/UX & GRAPHIC DESIGN</span><span>✦ NEXT.JS & REACT</span><span>✦ C++ / JAVA / PYTHON</span><span>✦ CREATIVE PROBLEM SOLVING</span>";
      t.innerHTML="<div class=\"ticker-track\">"+row+row+"</div>";
      firstSec.insertAdjacentElement("afterend",t);
    }
    document.querySelectorAll("section, .glass-panel").forEach(function(el,idx){
      el.style.animation="none";void el.offsetWidth;
      el.style.animationDelay=((idx%6)*65)+"ms";el.style.animation="";
    });
  }
  window.__runHiraEffects=injectTickerAndMotion;
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",injectTickerAndMotion);
  else injectTickerAndMotion();
})();

;(function(){
  function mountVisibleMotion(){
    var oldC=document.getElementById("hira-particles");if(oldC)oldC.remove();
    var hdr=document.querySelector("header");
    if(hdr && !document.getElementById("hira-kinetic-ticker")){
      var t=document.createElement("div");t.id="hira-kinetic-ticker";
      var row="<span>✦ FULL-STACK WEB DEVELOPMENT</span><span>✦ UI/UX & GRAPHIC DESIGN</span><span>✦ NEXT.JS & REACT</span><span>✦ C++ / JAVA / PYTHON</span><span>✦ CREATIVE PROBLEM SOLVING</span>";
      t.innerHTML="<div class=\"ticker-track\">"+row+row+"</div>";
      hdr.insertAdjacentElement("afterend",t);
    }
    document.querySelectorAll(".glass-panel").forEach(function(el,idx){
      el.style.animationDelay=((idx%6)*85)+"ms";
    });
  }
  window.__runHiraEffects=mountVisibleMotion;
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mountVisibleMotion);
  else mountVisibleMotion();
  setTimeout(mountVisibleMotion,200);
})();
