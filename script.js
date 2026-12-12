const companies = {
  bild: {
    key: 'bild', name: 'Bild AI', color: 'var(--bild)', tags: ['GTM', 'Positioning', 'Product', 'Growth'],
    description: 'A company building AI-powered tools for the built environment.',
    projects: [
      { title: 'Project 01', desc: 'A closer look at the go-to-market work, decisions, and experiments.', image: 'Project image placeholder' },
      { title: 'Project 02', desc: 'The thinking behind the approach, what we tested, and what changed.', image: 'Project image placeholder' },
      { title: 'Project 03', desc: 'Practical lessons and takeaways from the work.', image: 'Project image placeholder' }
    ]
  },
  sense: {
    key: 'sense', name: 'Sense AI', color: 'var(--sense)', tags: ['GTM', 'Product', 'User Research', 'AI'],
    description: 'The trust and understanding layer for AI products, measuring whether real people actually comprehend, trust, and adopt AI.',
    projects: [
      { title: 'Project 01', desc: 'The story of shaping the go-to-market approach, from early learning through execution.', image: 'Project image placeholder' },
      { title: 'Project 02', desc: 'Research, positioning, and the work of understanding who the product is for.', image: 'Project image placeholder' },
      { title: 'Project 03', desc: 'Experiments exploring how people understand, trust, and use AI products.', image: 'Project image placeholder' }
    ]
  },
  incident: {
    key: 'incident', name: 'incident.io', color: 'var(--incident)', tags: ['GTM', 'Product Marketing', 'Launch', 'B2B'],
    description: 'An incident management platform that helps teams resolve incidents and keep services running.',
    projects: [
      { title: 'Project 01', desc: 'A look at the work, decisions, and go-to-market experiments.', image: 'Project image placeholder' },
      { title: 'Project 02', desc: 'The process behind the work, including what we tried and what we learned.', image: 'Project image placeholder' },
      { title: 'Project 03', desc: 'Practical takeaways from bringing ideas into the market.', image: 'Project image placeholder' }
    ]
  }
};

const icons = {
  school: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 17 24 6l20 11-20 11L4 17Z"/><path d="M9 21v12l15 8 15-8V21"/><path d="M4 17v8"/><path d="M44 17v8"/><path d="M44 25c-3 2-3 5 0 7 3-2 3-5 0-7Z"/></svg>',
  work: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 10h36v25H6z"/><path d="M3 40h42l-3-5H6l-3 5Z"/><path d="M20 38h8"/></svg>',
  learning: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 9c8-4 14-2 20 3v29C18 35 11 34 4 38V9Z"/><path d="M44 9c-8-4-14-2-20 3v29c6-6 13-7 20-3V9Z"/></svg>',
  outside: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M28 7c6-4 12-4 14-3 1 2 1 8-3 14L22 35l-9-9L28 7Z"/><path d="m13 26-7 1-3 7 10-2"/><path d="m22 35-1 8-7 3 2-10"/><path d="m29 13 6 6"/><path d="M8 40c-2 2-4 3-6 3"/></svg>'
};

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('[data-nav]')];
document.getElementById('year').textContent = new Date().getFullYear();

function setActive(name) {
  navLinks.forEach(a => a.classList.toggle('active', a.dataset.nav === name));
}
function route() {
  const hash = location.hash || '#home';
  const parts = hash.replace(/^#/, '').split('/');
  if (parts[0] === 'company' && companies[parts[1]]) {
    if (parts[2] === 'project') renderProject(companies[parts[1]], Number(parts[3]));
    else renderCompany(companies[parts[1]]);
    setActive('projects');
  } else if (parts[0] === 'about') {
    renderAbout(); setActive('about');
  } else if (parts[0] === 'contact') {
    renderContact(); setActive('contact');
  } else {
    renderHome(); setActive('projects');
  }
  window.scrollTo(0, 0);
}
function companyCard(key) {
  const c = companies[key];
  return `<a class="company-link" href="#company/${key}">
    <div class="company-name">${c.name}<span class="slash" style="color:${c.color}">/</span></div>
    <div class="company-bottom"><span class="company-note">Explore projects, experiments, and lessons from the work.</span><span class="text-link">View projects <span class="arrow">↗</span></span></div>
  </a>`;
}
function renderHome() {
  app.innerHTML = `<section class="hero">
    <div class="hero-brand">GTM/VAL<span class="slash">/</span></div>
    <div class="hero-copy"><p class="tagline"><strong>Go to Market by Val.</strong><br>A collection of projects, experiments, and things I've learned along the way.</p><p class="subline">Across product, go-to-market, research, and building.</p></div>
  </section>
  <section class="company-grid" aria-label="Companies">${companyCard('bild')}${companyCard('sense')}${companyCard('incident')}</section>`;
}
function renderCompany(c) {
  app.innerHTML = `<a class="page-toplink" href="#home">← All companies</a>
    <section class="company-hero">
      <h1 class="company-title">${c.name}<span class="slash" style="color:${c.color}">/</span></h1>
      <div class="company-intro"><p class="company-description">${c.description}</p><div class="tags">${c.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div></div>
    </section>
    <section class="project-list" aria-label="${c.name} projects">${c.projects.map((p,i) => `<a class="project-row" href="#company/${c.key}/project/${i}">
      <div class="project-image"><span>${p.image}<br>Square · 1:1</span></div>
      <div><div class="project-number">${String(i+1).padStart(2,'0')}</div><h2 class="project-title">${p.title}</h2><p class="project-description">${p.desc}</p></div>
      <div class="project-arrow" aria-hidden="true">→</div>
    </a>`).join('')}</section>`;
}
function renderProject(c, index) {
  const p = c.projects[index];
  if (!p) return renderCompany(c);
  app.innerHTML = `<a class="page-toplink" href="#company/${c.key}">← ${c.name} projects</a>
    <section class="detail-top"><div class="project-number">${String(index+1).padStart(2,'0')} / ${c.name}</div><h1 class="detail-title">${p.title}</h1><p class="detail-lede">${p.desc}</p><div class="tags">${c.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div></section>
    <section class="detail-content"><aside class="detail-aside">PROJECT STORY<br><br>Draft case-study structure<br>Replace with project-specific details and real supporting images.</aside><div>
      <div class="detail-section"><h2>The context</h2><p>What were we trying to accomplish? Add the background, audience, and problem that shaped this project.</p></div>
      <div class="detail-section"><h2>The thinking</h2><p>Explain the insight, hypothesis, or strategic reasoning behind the approach.</p></div>
      <div class="detail-section"><h2>What we tried</h2><p>Document the experiments, decisions, execution, and real project materials.</p></div>
      <div class="detail-section"><h2>What we learned</h2><p>Capture what worked, what did not, the challenges, and practical takeaways.</p></div>
    </div></section>`;
}
function renderAbout() {
  app.innerHTML = `<section class="about-intro"><h1 class="about-heading">About <span>/</span></h1><div class="about-lede">I'm interested in how people think, what makes products resonate, and how ideas make their way into the world.</div></section>
    <section class="about-rows">
      <div class="about-row"><div class="about-icon">${icons.school}</div><div class="about-label">Where I went</div><div class="about-copy"><div class="school-logos"><img class="school-logo-image usc-logo" src="assets/usc-logo.png" alt="University of Southern California logo"><span class="school-divider" aria-hidden="true"></span><img class="school-logo-image exeter-logo" src="assets/phillips-exeter-logo.jpeg" alt="Phillips Exeter Academy logo"></div></div></div>
      <div class="about-row"><div class="about-icon">${icons.work}</div><div class="about-label">What I work on</div><div class="about-copy">Go-to-market, product, research, and building. Right now, that's across <span class="inline-brand bild">Bild AI/</span>, <span class="inline-brand sense">Sense AI/</span>, and <span class="inline-brand incident">incident.io/</span>.</div></div>
      <div class="about-row"><div class="about-icon">${icons.learning}</div><div class="about-label">What I'm learning</div><div class="about-copy">Consumer behavior, AI adoption, field research, and how to take ideas from zero to one.</div></div>
      <div class="about-row"><div class="about-icon">${icons.outside}</div><div class="about-label">Outside the work</div><div class="about-copy">Travel hacking with points, jazz bars, AMC Stubs Club, hanging out with Max (my dog), and Korean spas / wellness.</div></div>
    </section>
    <a class="linkedin-link" href="https://www.linkedin.com/in/valeriewhitten" target="_blank" rel="noreferrer">View on LinkedIn ↗</a>`;
}
function renderContact() {
  app.innerHTML = `<section class="contact-panel"><h1>Contact /</h1><p>Have a project, question, or idea in mind? Find me on LinkedIn.</p><a class="text-link" href="https://www.linkedin.com/in/valeriewhitten" target="_blank" rel="noreferrer">Connect on LinkedIn <span class="arrow">↗</span></a></section>`;
}
window.addEventListener('hashchange', route);
route();
