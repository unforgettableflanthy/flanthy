// =========================================
// FLANTHY - main script
// =========================================

// ---------- Language ----------
const DEFAULT_LANG = 'en';
let currentLang = localStorage.getItem('lang') || DEFAULT_LANG;

function applyTranslations() {
  document.documentElement.lang = currentLang;
  const dict = translations[currentLang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) {
      el.placeholder = dict[key];
    }
  });

  // Update lang button label
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.textContent = currentLang === 'en' ? 'RU' : 'EN';
  }
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'ru' : 'en';
  localStorage.setItem('lang', currentLang);
  applyTranslations();
}

// ---------- Theme ----------
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

// ---------- Three.js particle background ----------
function initParticles() {
  if (typeof THREE === 'undefined') return;

  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Particles
  const particlesCount = 800;
  const positions = new Float32Array(particlesCount * 3);
  const colors = new Float32Array(particlesCount * 3);

  const colorPalette = [
    new THREE.Color(0xa855f7), // purple
    new THREE.Color(0x06b6d4), // cyan
    new THREE.Color(0xf43f5e), // pink
  ];

  for (let i = 0; i < particlesCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

    const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.05,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // Mouse influence
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
  });

  // Animation loop
  function animate() {
    requestAnimationFrame(animate);
    particles.rotation.y += 0.0007;
    particles.rotation.x += 0.0003;
    particles.rotation.y += mouseX * 0.01;
    particles.rotation.x += mouseY * 0.01;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// ---------- Typewriter code effect ----------
function initTypewriter() {
  const el = document.getElementById('code-typewriter');
  if (!el) return;

  const lines = [
    { html: '<span class="c">// welcome to my site</span>', delay: 40 },
    { html: '<span class="k">const</span> <span class="f">flanty</span> = {', delay: 40 },
    { html: '&nbsp;&nbsp;name: <span class="s">"Flanty"</span>,', delay: 40 },
    { html: '&nbsp;&nbsp;age: <span class="n">18</span>,', delay: 40 },
    { html: '&nbsp;&nbsp;city: <span class="s">"Moscow"</span>,', delay: 40 },
    { html: '&nbsp;&nbsp;role: <span class="s">"full-stack dev"</span>,', delay: 40 },
    { html: '&nbsp;&nbsp;<span class="f">greet</span>: () => <span class="s">"Hello, World!"</span>', delay: 40 },
    { html: '};', delay: 40 },
    { html: '', delay: 30 },
    { html: '<span class="f">console</span>.<span class="f">log</span>(flanty.<span class="f">greet</span>());', delay: 40 },
    { html: '<span class="c">// → "Hello, World!"</span>', delay: 40 },
  ];

  let lineIdx = 0;
  let charIdx = 0;
  el.innerHTML = '';

  function typeNext() {
    if (lineIdx >= lines.length) {
      // Loop after pause
      setTimeout(() => {
        lineIdx = 0;
        charIdx = 0;
        el.innerHTML = '';
        typeNext();
      }, 5000);
      return;
    }

    const line = lines[lineIdx];
    const targetHTML = line.html;

    // Build current line character by character (simplified: type whole line then next)
    if (charIdx === 0) {
      const div = document.createElement('div');
      div.className = 'typing';
      el.appendChild(div);
    }

    const currentDiv = el.lastChild;

    if (charIdx <= targetHTML.length) {
      currentDiv.innerHTML = targetHTML.substring(0, charIdx);
      charIdx++;
      setTimeout(typeNext, line.delay);
    } else {
      // Remove cursor from finished line
      currentDiv.classList.remove('typing');
      lineIdx++;
      charIdx = 0;
      setTimeout(typeNext, 120);
    }
  }

  typeNext();
}

// ---------- Scroll reveal ----------
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ---------- Contact form ----------
function initForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const type = form.type.value;
    const msg = form.msg.value.trim();

    const subject = `[Flanty.dev] ${type} — from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\nProject type: ${type}\n\n${msg}`;
    const mailto = `mailto:flanthybio@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;

    const successEl = document.getElementById('form-success');
    if (successEl) {
      successEl.classList.add('success');
    }
  });
}

// ---------- Init on load ----------
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  initParticles();
  initTypewriter();
  initScrollReveal();
  initForm();

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.addEventListener('click', toggleLanguage);
});
