import './style.css';

// ================================================
// THEME TOGGLE
// ================================================
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('fcc-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('fcc-theme', next);
});

// ================================================
// MOBILE NAV
// ================================================
const hamburger = document.getElementById('nav-hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ================================================
// SCROLL REVEAL
// ================================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ================================================
// ANIMATED COUNTER
// ================================================
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || '';
  if (!target) return;

  const duration = 1800;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

document.querySelectorAll('.proof__number[data-count]').forEach(el => {
  counterObserver.observe(el);
});

// ================================================
// TYPING ANIMATION IN HERO EDITOR
// ================================================
const codeLines = [
  '<span class="code-tag">&lt;h1&gt;</span>Hello, World!<span class="code-tag">&lt;/h1&gt;</span>',
  '<span class="code-tag">&lt;p&gt;</span>Welcome to freeCodeCamp<span class="code-tag">&lt;/p&gt;</span>',
  '<span class="code-tag">&lt;a</span> <span class="code-attr">href</span>=<span class="code-val">"#learn"</span><span class="code-tag">&gt;</span>',
  '  Start Learning',
  '<span class="code-tag">&lt;/a&gt;</span>',
];

const typedCodeEl = document.getElementById('typed-code');
const previewEl = document.getElementById('editor-preview');
let currentLine = 0;
let currentChar = 0;

function getPlainText(html) {
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent;
}

function typeNextChar() {
  if (currentLine >= codeLines.length) {
    if (previewEl) {
      previewEl.innerHTML = `
        <div style="padding: 8px; font-family: -apple-system, sans-serif;">
          <h1 style="font-size: 18px; margin-bottom: 6px; color: #e2e8f0;">Hello, World!</h1>
          <p style="font-size: 13px; color: rgba(255,255,255,0.6); margin-bottom: 8px;">Welcome to freeCodeCamp</p>
          <a href="#" style="color: #8b7cf7; font-size: 13px; text-decoration: underline;">Start Learning</a>
        </div>
      `;
    }
    return;
  }

  const plainLine = getPlainText(codeLines[currentLine]);

  if (currentChar <= plainLine.length) {
    let display = '';
    for (let i = 0; i < currentLine; i++) {
      display += codeLines[i] + '\n';
    }
    display += getPartialHtml(codeLines[currentLine], currentChar);
    typedCodeEl.innerHTML = display;
    currentChar++;
    const speed = 35 + Math.random() * 25;
    setTimeout(typeNextChar, speed);
  } else {
    currentLine++;
    currentChar = 0;
    setTimeout(typeNextChar, 200);
  }
}

function getPartialHtml(htmlString, charCount) {
  let visibleCount = 0;
  let result = '';
  let i = 0;

  while (i < htmlString.length && visibleCount < charCount) {
    if (htmlString[i] === '<') {
      const closeIdx = htmlString.indexOf('>', i);
      if (closeIdx !== -1) {
        result += htmlString.substring(i, closeIdx + 1);
        i = closeIdx + 1;
        continue;
      }
    }

    if (htmlString[i] === '&') {
      const semiIdx = htmlString.indexOf(';', i);
      if (semiIdx !== -1 && semiIdx - i < 8) {
        result += htmlString.substring(i, semiIdx + 1);
        i = semiIdx + 1;
        visibleCount++;
        continue;
      }
    }

    result += htmlString[i];
    visibleCount++;
    i++;
  }

  const openSpans = (result.match(/<span[^>]*>/g) || []).length;
  const closeSpans = (result.match(/<\/span>/g) || []).length;
  for (let j = 0; j < openSpans - closeSpans; j++) {
    result += '</span>';
  }

  return result;
}

setTimeout(typeNextChar, 800);

// ================================================
// DEMO TABS
// ================================================
const tabs = document.querySelectorAll('.demo__tab');
const panels = document.querySelectorAll('.demo__panel');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    tabs.forEach(t => t.classList.remove('demo__tab--active'));
    panels.forEach(p => p.classList.remove('demo__panel--active'));
    tab.classList.add('demo__tab--active');
    document.getElementById(`panel-${target}`).classList.add('demo__panel--active');
  });
});

const runBtn = document.getElementById('demo-run-btn');
if (runBtn) {
  runBtn.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('demo__tab--active'));
    panels.forEach(p => p.classList.remove('demo__panel--active'));
    document.querySelector('[data-tab="tests"]').classList.add('demo__tab--active');
    document.getElementById('panel-tests').classList.add('demo__panel--active');

    const tests = document.querySelectorAll('.demo__test');
    tests.forEach((test, i) => {
      test.style.opacity = '0';
      test.style.transform = 'translateX(-10px)';
      setTimeout(() => {
        test.style.transition = 'all 0.3s ease';
        test.style.opacity = '1';
        test.style.transform = 'translateX(0)';
      }, i * 150);
    });
  });
}

// ================================================
// NAV SCROLL EFFECT
// ================================================
const nav = document.getElementById('main-nav');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 100) {
    nav.style.boxShadow = 'var(--shadow-sm)';
  } else {
    nav.style.boxShadow = 'none';
  }
}, { passive: true });

// ================================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 84;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
