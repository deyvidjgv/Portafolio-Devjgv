// ===== Config =====
// Set your WhatsApp number in international format without "+" or spaces
// (e.g. "573001234567"). Leave empty to hide the WhatsApp contact row.
const WHATSAPP_NUMBER = '573203138714';

// ===== Night background =====
const bgHost = document.getElementById('bg-host');
// Sound starts OFF: the visitor decides whether to turn it on.
mountNocturneBG(bgHost, { intensity: 4, mode: 'both', seedsPerClick: 2, seedsFade: true, sound: false });

// ===== HUD: active ambient + sound toggle =====
const hudLabel = document.getElementById('hudLabel');
const hudSound = document.getElementById('hudSound');
let soundOn = false;

const toTitle = s => s.charAt(0) + s.slice(1).toLowerCase();

bgHost.addEventListener('ambient-change', e => {
  const { index, name } = e.detail;
  hudLabel.textContent = '0' + index + ' · ' + toTitle(name);
});

hudSound.addEventListener('click', () => {
  soundOn = !soundOn;
  window.__nocturneBG && window.__nocturneBG.setSound(soundOn);
  hudSound.textContent = soundOn ? 'Sonido on' : 'Sonido off';
  hudSound.setAttribute('aria-pressed', String(soundOn));
});

// ===== Mobile menu =====
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

const closeMenu = () => {
  mainNav.classList.remove('open');
  navToggle.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
};

navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', closeMenu));

// ===== Active nav link on scroll =====
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const navObserver = new IntersectionObserver(entries => {
  const visible = entries.filter(entry => entry.isIntersecting);
  if (!visible.length) return;
  const top = visible.reduce((a, b) => (b.intersectionRatio > a.intersectionRatio ? b : a));
  const id = top.target.getAttribute('id');
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
}, { threshold: [0.2, 0.5] });
document.querySelectorAll('main section[id]').forEach(s => navObserver.observe(s));

// ===== Skills, grouped by area (no fake percentages) =====
const SKILLS = [
  { group: 'Frontend y diseño', items: [
    ['JavaScript', 'Krow’Limited, Nath Store, Negris Food'],
    ['HTML5 y CSS3', 'Todos los proyectos'],
    ['React 18', 'CrediDev'],
    ['Tailwind CSS', 'CrediDev'],
    ['Web Components', 'Sistema ACME'],
    ['Diseño web y UI', 'Krow’Limited, Nath Store'],
  ]},
  { group: 'Backend y cloud', items: [
    ['Firebase Realtime DB', 'Negris Food, Krow’Limited'],
    ['Firestore', 'CrediDev'],
    ['Firebase Hosting', 'CúcutaCome, Nath Store'],
    ['PWA y Service Workers', 'Negris Food, CrediDev'],
    ['Netlify', 'Maxi Wou Wou, ACME'],
  ]},
  { group: 'Desarrollo con IA', items: [
    ['Claude Code', 'Construir, revisar y auditar'],
    ['Codex', 'Rediseños y tareas en paralelo'],
    ['Gemini', 'Segunda opinión y validación'],
  ]},
  { group: 'Herramientas', items: [
    ['Git y GitHub', 'Control de versiones'],
    ['Python', 'Lógica y estructuras de datos'],
    ['Reportes Excel / PDF', 'Negris Food, CrediDev'],
  ]},
];

const skillsHost = document.getElementById('skills-groups');
let skillIndex = 0;
skillsHost.innerHTML = SKILLS.map(g => `
  <div class="skill-group" data-bg-dim>
    <h3 class="group-label">${g.group}</h3>
    <div class="skill-chips">
      ${g.items.map(([name, used]) => `
        <button class="skill" data-skill-index="${skillIndex++}" type="button">
          <span class="skill-name">${name}</span>
          <span class="skill-used">${used}</span>
        </button>`).join('')}
    </div>
  </div>`).join('');

// Hovering or focusing a skill lights up an input neuron in the background.
document.querySelectorAll('.skill').forEach(row => {
  const idx = Number(row.dataset.skillIndex);
  const focus = () => window.__nocturneBG && window.__nocturneBG.setFocus(idx);
  const blur = () => window.__nocturneBG && window.__nocturneBG.clearFocus();
  row.addEventListener('mouseenter', focus);
  row.addEventListener('focus', focus);
  row.addEventListener('mouseleave', blur);
  row.addEventListener('blur', blur);
  row.addEventListener('click', () => {
    focus();
    window.__nocturneBG && window.__nocturneBG.blip();
  });
});

// ===== WhatsApp contact (shown only when configured) =====
if (WHATSAPP_NUMBER) {
  const wa = document.getElementById('waLink');
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
  wa.href = waUrl;
  // Colombian mobile numbers read better grouped: +57 320 313 8714
  document.getElementById('waValue').textContent =
    '+' + WHATSAPP_NUMBER.replace(/^(57)(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3 $4');
  wa.hidden = false;
  const cta = document.getElementById('waCta');
  cta.href = waUrl;
  cta.textContent = 'Escribir por WhatsApp';
}
