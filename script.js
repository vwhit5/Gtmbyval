function photo(file, caption) {
  return { src: 'assets/photos/' + file, caption };
}

function withStudy(project) {
  if (project.blocks) return project;
  const lead = { heading: 'The project', body: project.desc };
  if (project.photos && project.photos.length) lead.photos = project.photos;
  const rest = { ...project };
  delete rest.photos;
  return {
    ...rest,
    blocks: [
      lead,
      { heading: 'Results', body: '' }
    ]
  };
}

const companies = {
  bild: {
    key: 'bild', name: 'Bild.AI', color: 'var(--bild)', tags: ['Construction Tech', 'Events', 'Field Marketing', 'Partnerships'],
    description: 'Bild.AI uses AI to read construction blueprints and turn them into material and cost estimates, so builders can bid on more projects in less time. Y Combinator (W25) and backed by Khosla Ventures.',
    projects: [
      withStudy({ title: 'Networking Cards', desc: "Networking cards with a vCard built in, so one tap saves my contact straight to someone's phone and the conversation keeps going after the event." }),
      withStudy({
        title: 'The Booth',
        desc: 'Designing the Bild.AI event booth and its layout, from how people walk up to where the real conversation happens.',
        photos: [
          photo('bild-booth.jpg', 'Bild.AI booth'),
          photo('bild-banner.jpg', 'Bild.AI pull up banner'),
          photo('bild-keynote-sponsor-wall.jpg', 'Keynote sponsor wall')
        ]
      }),
      withStudy({
        title: 'The Merch',
        desc: "Bild.AI merch made to get the brand into people's hands and in front of the right crowd.",
        photos: [photo('bild-swag-shelf.jpg', 'Bild.AI swag shelf')]
      })
    ]
  },
  sense: {
    key: 'sense', name: 'Sense AI', color: 'var(--sense)', tags: ['Founder', 'Product Management', 'User Research', 'Hackathons', 'Sponsorships'],
    description: 'I founded Sense AI, AI native user testing for AI companies.',
    projects: [
      withStudy({
        title: 'Fortune Cookies',
        desc: 'Custom fortune cookies that gave people something tangible to hold, remember, and talk about.',
        photos: [
          photo('sense-fortune-cookies.jpg', 'Sense AI fortune cookies'),
          photo('sense-launch-tee.jpg', 'Sense AI launch tee'),
          photo('sense-cupcakes-toy-labs.jpg', 'Sense AI cupcakes at the Toy Labs booth')
        ]
      }),
      {
        title: 'Talk to Users',
        desc: 'Organizing Talk to Users: building a sponsor list around what sponsors wanted, rebuilding after a pivot, recruiting founders, and closing sponsors.',
        intro: { video: 'assets/photos/talk-to-users-val-talking.mp4', webm: 'assets/photos/talk-to-users-val-talking.webm', poster: 'assets/photos/talk-to-users-val-talking-poster.jpg', caption: 'Hosting Talk to Users' },
        blocks: [
          { heading: 'The pivot', body: 'We started with a different event idea. When we switched, the original sponsors were no longer interested, so we had to rebuild the sponsor list from scratch.', photos: [photo('talk-to-users-event.jpg', 'Founders at Talk to Users with the sponsor wall')] },
          { heading: 'Building the sponsor list', body: 'I started from what each sponsor actually wanted, like access to founders or visibility with a specific crowd, and pitched exactly that.' },
          { heading: 'Recruiting founders', body: 'Getting the right founders in the room was what made sponsors care, so recruiting them came first.', photos: [photo('talk-to-users-founders-discussion-table.jpg', 'Founders working through the day')] },
          { heading: 'Closing sponsors', body: 'We used past sponsors as proof and gave new ones something tangible to point to.', photos: [photo('talk-to-users-host-on-stage-prize-wheel.jpg', 'On stage at the prize wheel'), photo('talk-to-users-host-stage-base44-banner.jpg', 'Hosting next to the Base44 banner')] },
          { heading: 'Outcomes', body: 'Talk to Users became one of the most sponsored SF Tech Week events, and a16z featured it in its email out of 1,600+ events.', photos: [photo('talk-to-users-group-shot-attendees.jpg', 'The Talk to Users crowd'), photo('talk-to-users-prizes.jpg', 'The prize table')] }
        ]
      },
      {
        title: 'Media',
        desc: 'Getting Sense AI in front of people through student media, campus screens and video.',
        blocks: [
          { heading: 'Annenberg Media', body: 'Annenberg Media invited me and my co founder, Manu Berrio, to an interview about Sense AI on their Beyond the Classroom set.', photos: [photo('sense-annenberg-beyond-the-classroom.jpg', 'On the Beyond the Classroom set')] },
          { heading: 'On campus screens', body: 'Our Sense AI video played on the big screen at USC Viterbi.', photos: [photo('sense-viterbi-screen.jpg', 'Sense AI on the USC Viterbi screen')] },
          { heading: 'Behind the camera', body: 'Telling the Sense AI story on camera and in the pitch room.', photos: [photo('val-camera-rig-portrait.jpg', 'Behind the camera rig'), photo('sense-pitch-room-keyboard.jpg', 'Pitching Sense AI')] }
        ]
      }
    ]
  },
  incident: {
    key: 'incident', name: 'incident.io', color: 'var(--incident)', tags: ['B2B SaaS', 'Reliability', 'Go to Market', 'Operations'],
    description: 'incident.io helps companies handle software outages, from on call and incident response to status pages. Backed by Index Ventures, Insight Partners, and Point Nine.',
    comingSoon: 'Coming soon...'
  }
};

const icons = {
  school: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 17 24 6l20 11-20 11L4 17Z"/><path d="M9 21v12l15 8 15-8V21"/><path d="M4 17v8"/><path d="M44 17v8"/><path d="M44 25c-3 2-3 5 0 7 3-2 3-5 0-7Z"/></svg>',
  work: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 10h36v25H6z"/><path d="M3 40h42l-3-5H6l-3 5Z"/><path d="M20 38h8"/></svg>',
  learning: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 9c8-4 14-2 20 3v29C18 35 11 34 4 38V9Z"/><path d="M44 9c-8-4-14-2-20 3v29c6-6 13-7 20-3V9Z"/></svg>',
  outside: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M28 7c6-4 12-4 14-3 1 2 1 8-3 14L22 35l-9-9L28 7Z"/><path d="m13 26-7 1-3 7 10-2"/><path d="m22 35-1 8-7 3 2-10"/><path d="m29 13 6 6"/><path d="M8 40c-2 2-4 3-6 3"/></svg>'
};

const arrowUpRight = '<svg class="arrow-svg" viewBox="0 0 16 16" width="0.9em" height="0.9em" aria-hidden="true" focusable="false"><path d="M4 12 12 4M12 4H6.75M12 4v5.25" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const arrowRight = '<svg class="arrow-svg" viewBox="0 0 16 16" width="0.9em" height="0.9em" aria-hidden="true" focusable="false"><path d="M2 8h11.25M8.75 3.75 13.25 8 8.75 12.25" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>';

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
    <div class="company-bottom"><span class="company-note">Explore projects, experiments, and lessons from the work.</span><span class="text-link">View projects <span class="arrow">${arrowUpRight}</span></span></div>
  </a>`;
}
function renderHome() {
  app.innerHTML = `<section class="hero">
    <div class="hero-brand logo-mark" aria-label="GTM VAL"><span class="logo-gtm">GTM</span><span class="logo-slash">/</span><span class="logo-val">VAL</span><span class="logo-cursor" aria-hidden="true"></span></div>
    <div class="hero-copy"><p class="tagline"><strong>Go to Market by Val.</strong><br>A collection of projects, experiments, and things I've learned along the way.</p></div>
  </section>
  <section class="company-grid" aria-label="Companies">${companyCard('bild')}${companyCard('sense')}${companyCard('incident')}</section>`;
}
function renderCompany(c) {
  app.innerHTML = `<a class="page-toplink" href="#home">← All companies</a>
    <section class="company-hero">
      <h1 class="company-title">${c.name}<span class="slash" style="color:${c.color}">/</span></h1>
      <div class="company-intro"><p class="company-description">${c.description}</p><div class="tags">${c.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div></div>
    </section>
    <section class="project-list" aria-label="${c.name} projects">${c.comingSoon ? `<div class="project-soon"><h2 class="project-title">${c.comingSoon}</h2></div>` : c.projects.map((p,i) => `<a class="project-row" href="#company/${c.key}/project/${i}">
      ${projectFrame(p)}
      <div><div class="project-number">${String(i+1).padStart(2,'0')}</div><h2 class="project-title">${p.title}</h2><p class="project-description">${p.desc}</p></div>
      <div class="project-arrow" aria-hidden="true">${arrowRight}</div>
    </a>`).join('')}</section>`;
}
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
function blockFilled(block) {
  const text = block.body && String(block.body).trim();
  return Boolean(text || hasMedia(block));
}
function isVideo(item) {
  return Boolean(item && (item.video || item.webm));
}
function hasMedia(block) {
  return (block.photos || []).some(item => item && (item.src || isVideo(item)));
}
function coverPhoto(project) {
  for (const block of project.blocks || []) {
    for (const item of block.photos || []) {
      if (item.src) return item;
      if (item.poster) return { src: item.poster, caption: item.caption || '' };
    }
  }
  return null;
}
function projectFrame(project) {
  const shot = coverPhoto(project);
  if (!shot) return '<div class="project-image"><span>Photos coming soon</span></div>';
  return `<div class="project-image has-photo"><img src="${esc(shot.src)}" alt="${esc(shot.caption || '')}" loading="lazy"></div>`;
}
function mediaFigure(item) {
  const caption = item.caption ? `<figcaption>${esc(item.caption)}</figcaption>` : '';
  if (isVideo(item)) {
    const sources = [
      item.webm ? `<source src="${esc(item.webm)}" type="video/webm">` : '',
      item.video ? `<source src="${esc(item.video)}" type="video/mp4">` : ''
    ].join('');
    const poster = item.poster ? ` poster="${esc(item.poster)}"` : '';
    return `<figure class="case-video"><video autoplay muted loop playsinline preload="metadata"${poster}>${sources}</video>${caption}</figure>`;
  }
  const alt = item.caption ? '' : 'Project photo';
  return `<figure><img src="${esc(item.src)}" alt="${esc(alt)}" loading="lazy">${caption}</figure>`;
}
function photoSlot(photos) {
  const list = photos || [];
  if (!list.length) return '<p class="case-placeholder">Photos coming soon</p>';
  const photoCount = list.filter(item => !isVideo(item)).length;
  const layout = photoCount >= 4 ? ' is-mosaic' : photoCount === 3 ? ' is-trio' : photoCount === 2 ? ' is-pair' : '';
  return `<div class="case-photos${layout}">${list.map(mediaFigure).join('')}</div>`;
}
function renderProject(c, index) {
  const p = c.projects && c.projects[index];
  if (!p) return renderCompany(c);
  const blocks = (p.blocks || []).filter(blockFilled);
  const facts = p.facts && p.facts.length ? `<dl class="case-facts">${p.facts.map(fact => `<div><dt>${esc(fact.label)}</dt><dd>${esc(fact.value)}</dd></div>`).join('')}</dl>` : '';
  app.innerHTML = `<article class="case-study" style="--case-accent:${c.color}">
    <a class="page-toplink" href="#company/${c.key}">← ${esc(c.name)} projects</a>
    <header class="detail-top">
      <div class="project-number">${String(index + 1).padStart(2, '0')} <span class="slash">/</span> ${esc(c.name)}</div>
      <h1 class="detail-title">${esc(p.title)}<span class="slash">/</span></h1>
      <p class="detail-lede">${esc(p.desc)}</p>
      <div class="tags">${c.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      ${facts}
    </header>
    ${p.intro ? `<div class="case-photos case-intro">${mediaFigure(p.intro)}</div>` : ''}
    ${blocks.map(block => `<section class="case-block">
      <div class="case-copy"><h2><span class="case-accent" aria-hidden="true"></span>${esc(block.heading)}</h2>${block.body && String(block.body).trim() ? `<p>${esc(block.body)}</p>` : ''}</div>
      <div class="case-media">${photoSlot(block.photos)}</div>
    </section>`).join('')}
  </article>`;
}
function renderAbout() {
  app.innerHTML = `<section class="about-intro"><h1 class="about-heading">About <span>/</span></h1><div class="about-lede">I'm interested in how people think, what makes products resonate, and how ideas make their way into the world.</div></section>
    <section class="about-rows">
      <div class="about-row"><div class="about-icon">${icons.school}</div><div class="about-label">Where I went</div><div class="about-copy"><div class="school-logos"><img class="school-logo-image usc-logo" src="assets/usc-logo.png" alt="University of Southern California logo"><span class="school-divider" aria-hidden="true"></span><img class="school-logo-image exeter-logo" src="assets/phillips-exeter-logo.jpeg" alt="Phillips Exeter Academy logo"></div></div></div>
      <div class="about-row"><div class="about-icon">${icons.work}</div><div class="about-label">What I work on</div><div class="about-copy">Go-to-market, product, research, and building. Right now, that's across <span class="inline-brand bild">Bild.AI/</span>, <span class="inline-brand sense">Sense AI/</span>, and <span class="inline-brand incident">incident.io/</span>.</div></div>
      <div class="about-row"><div class="about-icon">${icons.learning}</div><div class="about-label">What I'm learning</div><div class="about-copy">Consumer behavior, AI adoption, field research, and how to take ideas from zero to one.</div></div>
      <div class="about-row"><div class="about-icon">${icons.outside}</div><div class="about-label">Outside the work</div><div class="about-copy">Travel hacking with points, jazz bars, AMC Stubs Club, hanging out with Max (my dog), and Korean spas / wellness.</div></div>
    </section>
    <a class="linkedin-link" href="https://www.linkedin.com/in/valeriewhitten" target="_blank" rel="noreferrer">View on LinkedIn ${arrowUpRight}</a>`;
}
function renderContact() {
  app.innerHTML = `<section class="contact-panel"><h1>Contact /</h1><p>Have a project, question, or idea in mind? Find me on LinkedIn.</p><a class="text-link" href="https://www.linkedin.com/in/valeriewhitten" target="_blank" rel="noreferrer">Connect on LinkedIn <span class="arrow">${arrowUpRight}</span></a></section>`;
}
window.addEventListener('hashchange', route);
route();
