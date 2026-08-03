/* ============================================
   PORTFOLIO — main.js
   Google Apprenticeship Portfolio
   ============================================ */

'use strict';

// ── Theme ─────────────────────────────────────
const THEME_KEY = 'portfolio-theme';
const themeBtn = document.getElementById('theme-toggle');
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  if (themeBtn) {
    themeBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

(function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(saved || (prefersDark ? 'dark' : 'light'));
})();

themeBtn?.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// ── Navbar ─────────────────────────────────────
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
  updateActiveNav();
  toggleScrollTop();
}, { passive: true });

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu?.classList.toggle('open');
  const expanded = hamburger.classList.contains('open');
  hamburger.setAttribute('aria-expanded', expanded);
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    mobileMenu?.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
  });
});

// Active nav highlight
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
}

// ── Scroll Reveal ──────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── Scroll-to-top ──────────────────────────────
const scrollTopBtn = document.getElementById('scroll-top');
function toggleScrollTop() {
  scrollTopBtn?.classList.toggle('visible', window.scrollY > 400);
}
scrollTopBtn?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Project Filters ────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const cats = card.dataset.category?.split(' ') || [];
      if (filter === 'all' || cats.includes(filter)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ── Modal ──────────────────────────────────────
const modalOverlay = document.getElementById('modal-overlay');
const modalClose = document.getElementById('modal-close');
const modalContent = document.getElementById('modal-content');

const projects = {
  project1: {
    tag: 'Backend · Python',
    title: 'Task Management CLI Application',
    steps: [
      { num: '01 — Problem', title: 'The Challenge', text: 'Teams managing daily tasks relied on spreadsheets, leading to missed deadlines, duplicated work, and no clear ownership. The goal was to build a reliable CLI tool to centralize task tracking without requiring a GUI.' },
      { num: '02 — Approach', title: 'Design & Planning', text: 'Mapped out the core features: task creation, assignment, priority levels, due dates, and status tracking. Chose Python for its readability and rich standard library. Designed a simple JSON-based persistence layer to avoid heavyweight database setup.' },
      { num: '03 — Implementation', title: 'What I Built', text: 'Developed a command-line interface using Python\'s argparse module. Implemented CRUD operations for tasks, user assignment, priority queuing using heapq, and filtering by status/assignee. Structured code into modules: cli.py, task_manager.py, storage.py.' },
      { num: '04 — Challenges', title: 'Technical Hurdles', text: 'Handling concurrent reads and writes to the JSON file safely without data corruption. Also needed to gracefully handle missing or malformed data files on first run.' },
      { num: '05 — Solution', title: 'How I Solved It', text: 'Implemented file locking using a context manager and added data validation with schema checks on startup. Added a migration function to handle older data formats without breaking existing workflows.' },
      { num: '06 — Testing', title: 'Quality Assurance', text: 'Wrote unit tests using pytest covering all CRUD operations, edge cases (empty task list, duplicate IDs), and integration tests for the CLI commands. Achieved 88% test coverage.' },
      { num: '07 — Result', title: 'Outcome', text: 'Delivered a fully functional CLI tool with clear documentation. Reduced task-tracking time significantly in a team trial. The modular design made it straightforward to later add a REST API layer.' },
      { num: '08 — Learned', title: 'Key Takeaway', text: 'Proper separation of concerns from day one makes testing and extending the system far easier. Investing in tests early also saved significant debugging time later.' },
    ],
    tech: ['Python', 'pytest', 'argparse', 'JSON', 'Git'],
    github: '#',
    demo: null,
  },
  project2: {
    tag: 'API · Backend',
    title: 'RESTful Inventory Management API',
    steps: [
      { num: '01 — Problem', title: 'The Challenge', text: 'A small business tracked inventory in a shared spreadsheet — no validation, no history, and no access control. The need was for a proper API backend that multiple users and systems could integrate with reliably.' },
      { num: '02 — Approach', title: 'Design & Planning', text: 'Chose Flask for its simplicity and flexibility. Designed RESTful endpoints following HTTP conventions. Used PostgreSQL for persistent relational data storage with proper constraints and indexes.' },
      { num: '03 — Implementation', title: 'What I Built', text: 'Built CRUD endpoints for products, stock levels, and suppliers. Implemented input validation using marshmallow schemas, JWT authentication, and proper HTTP status codes. Dockerized the application for consistent deployment.' },
      { num: '04 — Challenges', title: 'Technical Hurdles', text: 'Managing database migrations as the schema evolved without losing existing data. Also ensuring the API returned consistent error responses regardless of failure type.' },
      { num: '05 — Solution', title: 'How I Solved It', text: 'Introduced Flask-Migrate (Alembic) for version-controlled database migrations. Implemented a centralized error handler that formatted all error responses consistently with proper HTTP codes and messages.' },
      { num: '06 — Testing', title: 'Quality Assurance', text: 'Wrote integration tests using pytest and Flask\'s test client. Tested authentication flows, all CRUD operations, and edge cases including out-of-stock scenarios and duplicate entry handling.' },
      { num: '07 — Result', title: 'Outcome', text: 'Delivered a working REST API with 12 endpoints, proper auth, and full documentation. The business was able to integrate it with their existing tools via simple HTTP calls.' },
      { num: '08 — Learned', title: 'Key Takeaway', text: 'Early API design decisions (naming conventions, error formats, authentication strategy) have a lasting impact on maintainability and developer experience. Good documentation is as important as good code.' },
    ],
    tech: ['Python', 'Flask', 'PostgreSQL', 'Docker', 'JWT', 'pytest'],
    github: '#',
    demo: null,
  },
  project3: {
    tag: 'Automation · Python',
    title: 'Data Pipeline & Report Automation',
    steps: [
      { num: '01 — Problem', title: 'The Challenge', text: 'Weekly reports were being generated manually from multiple data sources — a process that took several hours and was error-prone due to manual copy-paste operations.' },
      { num: '02 — Approach', title: 'Design & Planning', text: 'Mapped the full data flow: data extraction from CSV/SQL sources → transformation → validation → report generation. Decided to build a modular pipeline where each stage was independently testable.' },
      { num: '03 — Implementation', title: 'What I Built', text: 'Built a Python pipeline using pandas for data transformation, SQLAlchemy for database queries, and openpyxl for Excel report generation. Added scheduling via cron and email delivery using smtplib.' },
      { num: '04 — Challenges', title: 'Technical Hurdles', text: 'Source data had inconsistent formats and missing values. Required robust handling of these without crashing the pipeline or producing incorrect reports.' },
      { num: '05 — Solution', title: 'How I Solved It', text: 'Implemented a validation layer that categorized records as clean, warning, or error. Clean records were processed normally; warnings were flagged in the report; errors were logged and skipped, with alerts sent to the responsible team.' },
      { num: '06 — Testing', title: 'Quality Assurance', text: 'Wrote unit tests for each transformation function and integration tests using mock datasets. Tested with intentionally malformed data to ensure the error handling worked correctly.' },
      { num: '07 — Result', title: 'Outcome', text: 'Reduced report generation from several hours to under 5 minutes. Eliminated manual errors and freed up team time for higher-value work.' },
      { num: '08 — Learned', title: 'Key Takeaway', text: 'Defensive programming — expecting and handling bad input — is critical in data pipelines. A pipeline that fails silently on bad data is more dangerous than one that crashes visibly.' },
    ],
    tech: ['Python', 'pandas', 'SQLAlchemy', 'openpyxl', 'cron', 'SQL'],
    github: '#',
    demo: null,
  },
};

function openModal(projectId) {
  const p = projects[projectId];
  if (!p || !modalOverlay || !modalContent) return;

  modalContent.innerHTML = `
    <div class="modal-header">
      <div class="modal-title-block">
        <div class="modal-tag">${p.tag}</div>
        <div class="modal-title">${p.title}</div>
      </div>
      <button class="modal-close" id="modal-close" aria-label="Close modal">✕</button>
    </div>
    <div class="modal-body">
      ${p.steps.map(step => `
        <div class="case-step">
          <div class="case-step-num">${step.num}</div>
          <div class="case-step-title">${step.title}</div>
          <div class="case-step-text">${step.text}</div>
        </div>
        <div class="modal-divider"></div>
      `).join('')}
      <div class="modal-tech-row">
        ${p.tech.map(t => `<span class="project-tech-tag">${t}</span>`).join('')}
      </div>
      <div class="modal-links">
        <a href="${p.github}" class="btn-primary" target="_blank" rel="noopener">View on GitHub →</a>
        ${p.demo ? `<a href="${p.demo}" class="btn-secondary" target="_blank" rel="noopener">Live Demo ↗</a>` : ''}
      </div>
    </div>
  `;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  document.getElementById('modal-close')?.addEventListener('click', closeModal);
}

function closeModal() {
  modalOverlay?.classList.remove('open');
  document.body.style.overflow = '';
}

modalOverlay?.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

document.querySelectorAll('.btn-case-study[data-project]').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.project));
});

// ── Contact Form ───────────────────────────────
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('.btn-submit');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    contactForm.reset();
    btn.textContent = 'Message Sent ✓';
    formSuccess?.classList.add('show');
    setTimeout(() => {
      btn.textContent = 'Send Message →';
      btn.disabled = false;
      formSuccess?.classList.remove('show');
    }, 4000);
  }, 1200);
});

// ── Typing animation for hero code editor ─────
const typingLines = document.querySelectorAll('.type-line');
let lineIdx = 0;
function typeNextLine() {
  if (lineIdx < typingLines.length) {
    typingLines[lineIdx].style.opacity = '1';
    lineIdx++;
    setTimeout(typeNextLine, 280);
  }
}
setTimeout(typeNextLine, 800);

// ── Smooth scroll for anchor links ────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
