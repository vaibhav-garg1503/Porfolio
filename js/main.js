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
    tag: 'Python · SQLite · OOP',
    title: 'Expense Tracker',
    steps: [
      { num: '01 — Problem', title: 'The Challenge', text: 'Managing personal finances without a reliable tool leads to untracked spending, forgotten transactions, and no visibility into monthly expenses. The goal was to build a console-based application to record, organize, and summarize income and expense data reliably.' },
      { num: '02 — Approach', title: 'Design & Planning', text: 'Chose Python and SQLite for a self-contained application with no external server dependency. Designed a relational database schema to store transaction details (category, payment mode, amount, date). Applied OOP principles to organize the codebase into distinct classes with clear responsibilities.' },
      { num: '03 — Implementation', title: 'What I Built', text: 'Developed CRUD operations for adding, updating, deleting, and viewing financial transactions using SQL queries via Python\'s sqlite3 module. Built features including transaction search by category/date, monthly expense summary, and running balance calculation. Implemented a menu-driven console interface with proper input validation and exception handling.' },
      { num: '04 — Challenges', title: 'Technical Hurdles', text: 'Ensuring data integrity — preventing invalid transaction entries (e.g., negative amounts, unknown categories) from being saved to the database. Also designing a clean balance calculation that handled both income and expense records correctly across different time periods.' },
      { num: '05 — Solution', title: 'How I Solved It', text: 'Added an input validation layer before every database write, raising descriptive errors for invalid inputs. Used SQL aggregate functions (SUM, GROUP BY) for efficient balance and summary calculations, rather than loading all records into Python memory.' },
      { num: '06 — Testing', title: 'Quality Assurance', text: 'Tested all CRUD operations manually with valid and invalid inputs. Verified edge cases such as empty database state, deletion of non-existent records, and monthly summaries with no transactions in a given period. Added exception handling to prevent crashes on unexpected inputs.' },
      { num: '07 — Result', title: 'Outcome', text: 'Delivered a fully functional console application for personal finance tracking. The modular OOP structure made it straightforward to add new features (e.g., new categories or export functionality) without touching core logic.' },
      { num: '08 — Learned', title: 'Key Takeaway', text: 'Designing a clear database schema before writing application code saves significant refactoring later. SQL aggregate functions are far more efficient than processing data in Python loops — use the database engine for what it\'s designed to do.' },
    ],
    tech: ['Python', 'SQLite', 'SQL', 'OOP', 'sqlite3'],
    github: '#',
    demo: null,
  },
  project2: {
    tag: 'C++ · OOP · File Handling',
    title: 'Student Management System',
    steps: [
      { num: '01 — Problem', title: 'The Challenge', text: 'Managing student records manually is error-prone and time-consuming. The goal was to build a console application that allows an administrator to add, update, delete, and search student records efficiently, with persistent data storage.' },
      { num: '02 — Approach', title: 'Design & Planning', text: 'Chose C++ to apply Object-Oriented Programming concepts — classes, inheritance, and encapsulation — in a statically typed language. Designed a file-based persistence layer using C++ file handling (fstream) to store and retrieve student records without requiring an external database.' },
      { num: '03 — Implementation', title: 'What I Built', text: 'Implemented a Student class encapsulating all student attributes and record operations. Built CRUD operations: add new student, update existing record by ID, delete by ID, and search by name or ID. Developed a menu-driven interface with clear user prompts and input validation to prevent invalid data entry.' },
      { num: '04 — Challenges', title: 'Technical Hurdles', text: 'Handling file read/write operations reliably — especially ensuring that updates and deletions to a binary file did not corrupt surrounding records. Also managing the case where the data file does not exist on first run.' },
      { num: '05 — Solution', title: 'How I Solved It', text: 'Implemented an update/delete workflow that reads all records into memory, applies the change, and rewrites the entire file atomically — ensuring no partial writes. Added a first-run check that creates an empty data file if none exists, preventing runtime errors.' },
      { num: '06 — Testing', title: 'Quality Assurance', text: 'Tested all operations (add, update, delete, search) with valid and edge-case inputs. Verified behavior when searching for non-existent records, deleting the last remaining record, and updating a student ID that does not exist.' },
      { num: '07 — Result', title: 'Outcome', text: 'Delivered a fully functional student records management system demonstrating OOP design, C++ file I/O, and structured data management — with a clean user interface and robust error handling.' },
      { num: '08 — Learned', title: 'Key Takeaway', text: 'OOP principles like encapsulation and separation of concerns make codebases easier to maintain and extend. Designing data persistence carefully — especially failure scenarios — is critical even for simple file-based applications.' },
    ],
    tech: ['C++', 'OOP', 'File Handling (fstream)', 'Classes', 'Inheritance'],
    github: '#',
    demo: null,
  },
  project3: {
    tag: 'HTML · CSS · JavaScript',
    title: 'E-Learning Website',
    steps: [
      { num: '01 — Problem', title: 'The Challenge', text: 'Educational content presented in static, hard-to-navigate formats reduces learner engagement. The goal was to build a responsive, interactive educational website that presents content clearly and works well across device sizes.' },
      { num: '02 — Approach', title: 'Design & Planning', text: 'Planned the page structure and navigation flow before writing any code. Focused on a clean, user-friendly layout that prioritizes readability and ease of navigation. Chose vanilla HTML, CSS, and JavaScript to build without framework dependencies.' },
      { num: '03 — Implementation', title: 'What I Built', text: 'Developed a multi-page responsive educational website with consistent navigation, structured content sections, and interactive elements using JavaScript (e.g., dynamic content display, form interactions, smooth navigation). Styled using CSS with a responsive layout that adapts across desktop, tablet, and mobile viewports.' },
      { num: '04 — Challenges', title: 'Technical Hurdles', text: 'Making the layout responsive across different screen sizes without a CSS framework. Ensuring interactive JavaScript elements degraded gracefully when JavaScript was unavailable or slow to load.' },
      { num: '05 — Solution', title: 'How I Solved It', text: 'Used CSS Flexbox and media queries to build a fluid responsive layout from scratch. Structured JavaScript so core page content was available in HTML and JS only enhanced the experience — following progressive enhancement principles.' },
      { num: '06 — Testing', title: 'Quality Assurance', text: 'Tested the website across multiple screen sizes using browser developer tools. Verified all interactive elements functioned correctly and checked that the layout did not break at common breakpoints (mobile, tablet, desktop).' },
      { num: '07 — Result', title: 'Outcome', text: 'Delivered a fully functional, responsive educational website with interactive pages and a user-friendly interface — demonstrating practical frontend development skills with core web technologies.' },
      { num: '08 — Learned', title: 'Key Takeaway', text: 'A clean, usable interface requires as much thought as the code behind it. Understanding how CSS layout systems work is fundamental — building responsive designs from scratch without a framework deepened my understanding of how the web renders content.' },
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'VS Code'],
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
