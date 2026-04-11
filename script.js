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
document.querySelectorAll('a,button,.skill-tag,.project-card').forEach(el => {
  el.addEventListener('mouseenter', () => { ring.style.width = '52px'; ring.style.height = '52px'; ring.style.opacity = '.8'; });
  el.addEventListener('mouseleave', () => { ring.style.width = '36px'; ring.style.height = '36px'; ring.style.opacity = '.5'; });
});

/* ── Navbar scroll ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', scrollY > 30);
  document.getElementById('totop').classList.toggle('show', scrollY > 400);
});

/* ── Burger menu ── */
document.getElementById('burger').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});

/* ── Reveal on scroll ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── Formulaire ── */
async function handleSubmit(e) {
  e.preventDefault();

  const btn = document.getElementById('submitBtn');

  // IDs corrects selon ton HTML
  const data = {
    prenom:  document.getElementById('fname').value,
    nom:     document.getElementById('lname').value,
    email:   document.getElementById('femail').value,
    sujet:   document.getElementById('fsujet').value,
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