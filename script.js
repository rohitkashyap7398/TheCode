// Scroll effects
window.addEventListener('scroll', () => {
  const s = window.scrollY;
  const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  document.getElementById('topbar').classList.toggle('gone', s > 80);
  document.getElementById('spbar').style.width = (s / total * 100) + '%';
  document.getElementById('btt').classList.toggle('show', s > 400);

  ['hero','about','why','tech','programs','faq','contact'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top <= 100 && r.bottom > 100) {
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
      const lk = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (lk) lk.classList.add('active');
    }
  });
});

// Reveal on scroll
const obs = new IntersectionObserver(entries => {
  entries.forEach(x => { if (x.isIntersecting) x.target.classList.add('vis'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal,.from-left,.from-right,.pop').forEach(el => obs.observe(el));

// Counter animation
const co = new IntersectionObserver(entries => {
  entries.forEach(x => {
    if (x.isIntersecting) {
      x.target.querySelectorAll('.stat-n[data-t]').forEach(n => {
        const t = +n.dataset.t, s = t / 60; let c = 0;
        const tm = setInterval(() => { c += s; if (c >= t) { c = t; clearInterval(tm); } n.textContent = Math.floor(c); }, 18);
      });
      co.unobserve(x.target);
    }
  });
}, { threshold: 0.3 });
const st = document.getElementById('stats');
if (st) co.observe(st);

// CEO Photo Upload
function loadCEOPhoto(input) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const img = document.getElementById('ceoImg');
      img.src = e.target.result;
      // Save to localStorage so it persists on refresh
      try { localStorage.setItem('ceoPhoto', e.target.result); } catch(e) {}
    };
    reader.readAsDataURL(input.files[0]);
  }
}

// Load saved CEO photo on page load
window.addEventListener('DOMContentLoaded', () => {
  try {
    const saved = localStorage.getItem('ceoPhoto');
    if (saved) document.getElementById('ceoImg').src = saved;
  } catch(e) {}
});

// FAQ
function tFaq(btn) {
  const it = btn.closest('.fi2'), b = it.querySelector('.fb'), op = it.classList.contains('open');
  document.querySelectorAll('.fi2').forEach(i => { i.classList.remove('open'); i.querySelector('.fb').style.maxHeight = '0'; });
  if (!op) { it.classList.add('open'); b.style.maxHeight = b.scrollHeight + 'px'; }
}

// Mobile nav
const mob = document.getElementById('mob');
function toggleM() { mob.style.display = mob.style.display === 'flex' ? 'none' : 'flex'; }
function closeM() { mob.style.display = 'none'; }

// Form
function hForm(e) { e.preventDefault(); showT("✅ Message sent! We'll contact you soon."); e.target.reset(); }

// Toast
function showT(m) {
  const t = document.getElementById('toast');
  t.textContent = m; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}
function gotoS(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }

// CEO Photo Upload
document.getElementById('ceo-file-input').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    const img = document.getElementById('ceo-photo');
    img.src = ev.target.result;
    img.style.filter = 'grayscale(0%)';
    showT('✅ CEO photo updated successfully!');
  };
  reader.readAsDataURL(file);
});