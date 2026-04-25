// ═══════════════════════════════════════
// AAKASH PORTFOLIO — Main Frontend JS
// Fetches from /api/portfolio and renders
// ═══════════════════════════════════════

const API_BASE = '/api';

// ── Navbar scroll effect ───────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.borderBottomColor = window.scrollY > 50
    ? 'rgba(255,210,70,0.15)' : 'rgba(255,255,255,0.07)';
});

// ── Hamburger ──────────────────────────
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('open');
});

// ── Intersection Observer for fade-up ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

// ── Render functions ───────────────────
function renderSkills(skills) {
  const grid = document.getElementById('skills-grid');
  if (!skills.length) { grid.innerHTML = '<p class="loading-state">No skills found.</p>'; return; }
  grid.innerHTML = skills.map(s => `
    <div class="skill-card fade-up">
      <div class="skill-cat">${s.category}</div>
      <div class="skill-items">
        ${s.items.map(i => `<span class="skill-tag">${i}</span>`).join('')}
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

function renderExperience(experiences) {
  const list = document.getElementById('experience-list');
  if (!experiences.length) { list.innerHTML = '<p class="loading-state">No experience found.</p>'; return; }
  list.innerHTML = experiences.map(e => `
    <div class="exp-card fade-up">
      <div class="exp-header">
        <div class="exp-company">${e.company}</div>
        <span class="exp-badge">${e.type.toUpperCase()}</span>
      </div>
      <div class="exp-role">${e.role}</div>
      <div class="exp-period">${e.period || ''}</div>
      ${e.techStack?.length ? `<div class="exp-stack">${e.techStack.map(t => `<span class="exp-tag">${t}</span>`).join('')}</div>` : ''}
      <ul class="exp-highlights">
        ${(e.highlights || []).map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>
  `).join('');
  list.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

function renderProjects(projects) {
  const grid = document.getElementById('projects-grid');
  if (!projects.length) { grid.innerHTML = '<p class="loading-state">No projects found.</p>'; return; }
  grid.innerHTML = projects.map(p => `
    <div class="project-card fade-up">
      <div class="project-period">${p.period || ''}</div>
      <div class="project-title">${p.title}</div>
      <p class="project-desc">${p.description}</p>
      ${p.techStack?.length ? `<div class="project-stack">${p.techStack.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>` : ''}
      <ul class="project-highlights">
        ${(p.highlights || []).map(h => `<li>${h}</li>`).join('')}
      </ul>
      <div class="project-links">
        ${p.githubUrl ? `<a href="${p.githubUrl}" target="_blank" class="proj-link">GitHub ↗</a>` : ''}
        ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" class="proj-link">Live Demo ↗</a>` : ''}
      </div>
    </div>
  `).join('');
  grid.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

function renderAchievements(achievements) {
  const grid = document.getElementById('achievements-grid');
  if (!achievements.length) { grid.innerHTML = '<p class="loading-state">No achievements found.</p>'; return; }
  const icons = { award: '🏆', certification: '📜', publication: '📄', other: '⭐' };
  grid.innerHTML = achievements.map(a => `
    <div class="ach-card fade-up">
      <div class="ach-icon">${icons[a.type] || '⭐'}</div>
      <div class="ach-type">${a.type} ${a.year ? '· ' + a.year : ''}</div>
      <div class="ach-title">${a.title}</div>
      <div class="ach-desc">${a.description || ''}</div>
    </div>
  `).join('');
  grid.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

function applySectionVisibility(sections) {
  const sectionMap = {};
  sections.forEach(s => { sectionMap[s.name] = s.visible; });
  // Hide entire nav links and sections based on visibility
  const mapping = {
    skills: ['#skills', 'a[href="#skills"]'],
    experience: ['#experience', 'a[href="#experience"]'],
    projects: ['#projects', 'a[href="#projects"]'],
    research: ['#research', 'a[href="#research"]'],
    achievements: ['#achievements', 'a[href="#achievements"]'],
    contact: ['#contact', 'a[href="#contact"]']
  };
  Object.entries(mapping).forEach(([key, selectors]) => {
    const visible = sectionMap[key] !== false;
    selectors.forEach(sel => {
      const el = document.querySelector(sel);
      if (el) el.style.display = visible ? '' : 'none';
    });
  });
}

// ── Main data fetch ────────────────────
async function loadPortfolio() {
  try {
    const res = await fetch(`${API_BASE}/portfolio`);
    if (!res.ok) throw new Error('API not available');
    const data = await res.json();
    renderSkills(data.skills || []);
    renderExperience(data.experiences || []);
    renderProjects(data.projects || []);
    renderAchievements(data.achievements || []);
    applySectionVisibility(data.sections || []);
  } catch (err) {
    console.warn('API not reachable, using fallback data:', err.message);
    // Fallback: show a message so static HTML still works
    ['skills-grid','experience-list','projects-grid','achievements-grid'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = `<p class="loading-state" style="color:#FF5C5C;">Start the server and run <code>npm run seed</code> to load data.</p>`;
    });
  }
}

// ── Active nav link on scroll ──────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
}, { passive: true });

loadPortfolio();
