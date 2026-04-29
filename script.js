// ===== PRELOADER =====
const preloader = document.getElementById('preloader');
const bar = document.getElementById('preloaderBar');
const preText = document.getElementById('preloaderText');
const messages = ['INITIALIZING SYSTEM...','LOADING ASSETS...','BUILDING INTERFACE...','ALMOST READY...'];
let progress = 0;
let msgIdx = 0;

const preInterval = setInterval(() => {
  progress += Math.random() * 12 + 4;
  if (progress > 100) progress = 100;
  bar.style.width = progress + '%';
  const mi = Math.floor((progress / 100) * messages.length);
  if (mi < messages.length && mi !== msgIdx) { msgIdx = mi; preText.textContent = messages[mi]; }
  if (progress >= 100) {
    clearInterval(preInterval);
    preText.textContent = 'SYSTEM READY';
    setTimeout(() => { preloader.classList.add('hidden'); initAll(); }, 600);
  }
}, 80);

function initAll() {
  initCursor();
  initParticles();
  initScrollReveal();
  initCounters();
  initSkillBars();
  initNavScroll();
}

// ===== CUSTOM CURSOR =====
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  });

  function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();

  const hoverEls = document.querySelectorAll('a,button,.project-card,.timeline-card,.expertise-item,.edu-card');
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.width='56px'; ring.style.height='56px'; ring.style.borderColor='rgba(0,240,255,.9)'; dot.style.transform='translate(-50%,-50%) scale(2)'; });
    el.addEventListener('mouseleave', () => { ring.style.width='32px'; ring.style.height='32px'; ring.style.borderColor='rgba(0,240,255,.5)'; dot.style.transform='translate(-50%,-50%) scale(1)'; });
  });
}

// ===== PARTICLES =====
function initParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random()*100}%;--dur:${Math.random()*8+6}s;--delay:${Math.random()*8}s;width:${Math.random()<0.3?3:2}px;height:${Math.random()<0.3?3:2}px;opacity:${Math.random()*0.5+0.2}`;
    container.appendChild(p);
  }
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-up,.reveal-left,.reveal-right');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = parseInt(e.target.dataset.delay || 0);
        setTimeout(() => e.target.classList.add('revealed'), delay);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  els.forEach(el => obs.observe(el));
}

// ===== COUNTERS =====
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = parseInt(e.target.dataset.count);
        let cur = 0;
        const step = target / 60;
        const t = setInterval(() => {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(t); }
          e.target.textContent = Math.floor(cur);
        }, 20);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => obs.observe(c));
}

// ===== SKILL BARS =====
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => { e.target.style.width = e.target.dataset.width + '%'; }, 200);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  bars.forEach(b => obs.observe(b));
}

// ===== NAV SCROLL =====
function initNavScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) { nav.style.background = 'rgba(6,6,8,0.97)'; nav.style.borderBottomColor = 'rgba(0,240,255,0.2)'; }
    else { nav.style.background = 'rgba(6,6,8,0.85)'; nav.style.borderBottomColor = 'rgba(0,240,255,0.15)'; }
    updateActiveNav();
  });
}

function updateActiveNav() {
  const sections = ['overview','experience','projects','skills','contact'];
  const links = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  links.forEach(l => {
    l.style.color = l.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
  });
}

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => { mobileMenu.classList.toggle('open'); });
function closeMobileMenu() { mobileMenu.classList.remove('open'); }

// ===== HELPERS =====
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// ===== CONTACT FORM =====
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('formSubmitBtn');
  btn.textContent = 'SENDING...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'MESSAGE SENT ✓';
    btn.style.background = 'linear-gradient(135deg,#00c875,#00f0a0)';
    setTimeout(() => {
      btn.textContent = 'SEND MESSAGE ↗';
      btn.style.background = '';
      btn.disabled = false;
      e.target.reset();
    }, 3000);
  }, 1500);
}

// ===== TILT ON PROJECT CARDS =====
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${y * -6}deg) rotateY(${x * 6}deg)`;
    card.style.transformStyle = 'preserve-3d';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== TYPING EFFECT ON HERO LABEL =====
document.addEventListener('DOMContentLoaded', () => {
  const label = document.querySelector('.hero-label');
  if (label) {
    const original = label.innerHTML;
    label.setAttribute('data-full', original);
  }
});
