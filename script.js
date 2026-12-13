/* ── Curseur ── */
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function animCursor() {
  rx += (mx - rx) * .18;
  ry += (my - ry) * .18;
  cur.style.transform = `translate(${mx - 5}px, ${my - 5}px)`;
  ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
  requestAnimationFrame(animCursor);
})();
document.querySelectorAll('a,button,.skill-tag,.project-card,.cert-card').forEach(el => {
  el.addEventListener('mouseenter', () => { ring.style.width = '52px'; ring.style.height = '52px'; ring.style.opacity = '.8'; });
  el.addEventListener('mouseleave', () => { ring.style.width = '36px'; ring.style.height = '36px'; ring.style.opacity = '.5'; });
});

/* ── Scroll : progression, navbar, retour en haut ── */
const progressBar = document.getElementById('scrollProgress');
const navbar = document.getElementById('navbar');
const toTop = document.getElementById('totop');

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : '0%';
  navbar.classList.toggle('scrolled', scrollY > 30);
  toTop.classList.toggle('show', scrollY > 400);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ── Burger menu ── */
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

/* ── Lien de navigation actif ── */
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('section[id]').forEach(s => sectionObserver.observe(s));

/* ── Reveal on scroll ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── Compteurs animés ── */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: .5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

/* ── Filtres projets ── */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('#projectsGrid .project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const categories = (card.dataset.category || 'web').split(' ');
      const show = filter === 'all' || categories.includes(filter);
      card.classList.toggle('hidden', !show);
    });
  });
});

/* ── Formulaire ── */
async function handleSubmit(e) {
  e.preventDefault();

  const btn = document.getElementById('submitBtn');

  // IDs corrects selon ton HTML
  const data = {
    prenom: document.getElementById('fname').value,
    nom: document.getElementById('lname').value,
    email: document.getElementById('femail').value,
    sujet: document.getElementById('fsujet').value,
    message: document.getElementById('fmsg').value
  };

  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Envoi...';
  btn.disabled = true;

  try {
    const response = await fetch("https://formspree.io/f/mojpgrql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (response.ok) {
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Message envoyé !';
      btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
      e.target.reset();

      setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Envoyer le message';
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);

    } else {
      const json = await response.json();
      btn.innerHTML = '<i class="fa-solid fa-xmark"></i> Échec de l\'envoi';
      btn.style.background = 'linear-gradient(135deg,#ef4444,#b91c1c)';
      btn.disabled = false;
      console.error("Erreur Formspree :", json);

      setTimeout(() => {
        btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Envoyer le message';
        btn.style.background = '';
      }, 3000);
    }

  } catch (err) {
    btn.innerHTML = '<i class="fa-solid fa-xmark"></i> Erreur réseau';
    btn.style.background = 'linear-gradient(135deg,#ef4444,#b91c1c)';
    btn.disabled = false;
    console.error("Erreur réseau :", err);

    setTimeout(() => {
      btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Envoyer le message';
      btn.style.background = '';
    }, 3000);
  }
}

/* ── Musique de fond + contrôle ── */
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
music.volume = 0.4; // volume à 40%

let unlockAudio = null;

function removeUnlock() {
  if (!unlockAudio) return;
  ['click', 'keydown', 'touchstart'].forEach(ev => document.removeEventListener(ev, unlockAudio));
  unlockAudio = null;
}

function updateMusicIcon() {
  const playing = !music.paused;
  musicToggle.classList.toggle('playing', playing);
  musicToggle.innerHTML = playing
    ? '<i class="fa-solid fa-volume-high"></i>'
    : '<i class="fa-solid fa-volume-xmark"></i>';
  musicToggle.setAttribute('aria-label', playing ? 'Couper la musique' : 'Activer la musique');
}

musicToggle.addEventListener('click', () => {
  removeUnlock();
  if (music.paused) {
    music.play().catch(() => { });
  } else {
    music.pause();
  }
});

music.addEventListener('play', updateMusicIcon);
music.addEventListener('pause', updateMusicIcon);
updateMusicIcon();

// Tentative au chargement
const tryAutoplay = () => {
  music.play().catch(() => {
    // Bloqué → on attend la première interaction
    unlockAudio = () => {
      music.play().catch(() => { });
      removeUnlock();
    };
    document.addEventListener('click', unlockAudio);
    document.addEventListener('keydown', unlockAudio);
    document.addEventListener('touchstart', unlockAudio);
  });
};

window.addEventListener('load', tryAutoplay);

/* ── Showreel : vidéo pilotée par le scroll ── */
const showreel = document.getElementById('showreel');
const showreelVideo = document.getElementById('showreelVideo');
const showreelBar = document.getElementById('showreelBar');
const showreelContent = document.querySelector('.showreel-content');

if (showreel && showreelVideo) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    showreel.classList.add('showreel-static');
    showreelVideo.controls = true;
  } else {
    let target = 0;
    let current = 0;
    let rafId = null;

    const computeTarget = () => {
      const rect = showreel.getBoundingClientRect();
      const total = showreel.offsetHeight - window.innerHeight;
      target = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      if (showreelBar) showreelBar.style.width = `${target * 100}%`;
      if (showreelContent) showreelContent.style.opacity = String(Math.max(0, 1 - target * 2.2));
    };

    const tick = () => {
      current += (target - current) * 0.12;
      if (showreelVideo.duration && Math.abs(showreelVideo.currentTime - current * showreelVideo.duration) > 0.01) {
        showreelVideo.currentTime = current * showreelVideo.duration;
      }
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      showreelVideo.pause();
      computeTarget();
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    if (showreelVideo.readyState >= 1) start();
    else showreelVideo.addEventListener('loadedmetadata', start, { once: true });

    window.addEventListener('scroll', computeTarget, { passive: true });
    window.addEventListener('resize', computeTarget);
  }
}

/* ── Thème clair / sombre ── */
const themeToggle = document.getElementById('themeToggle');
const themeOpts = themeToggle.querySelectorAll('.theme-opt');
const rootEl = document.documentElement;

function applyTheme(theme) {
  rootEl.dataset.theme = theme;
  themeOpts.forEach(opt => opt.classList.toggle('active', opt.dataset.theme === theme));
  localStorage.setItem('portfolio-theme', theme);
}

themeToggle.addEventListener('click', () => {
  applyTheme(rootEl.dataset.theme === 'dark' ? 'light' : 'dark');
});

applyTheme(localStorage.getItem('portfolio-theme') || 'light');
