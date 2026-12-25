const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number = n => String(n).padStart(2, '0');

function artwork(project, eager = false, workCard = false) {
  const img = (src, alt = '', extra = '') => `<img ${extra} src="assets/${src}" alt="${escapeHTML(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  let content = '';
  if (project.professional) {
    return `<div class="artwork art-image professional-art" style="background:#fff"><img class="cover-image" src="${project.image}" alt="${escapeHTML(project.alt)}" style="object-fit:contain" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
  }
  if (project.id === 'flowerdesk' && workCard) {
    return `<div class="artwork art-image" style="background:#f0eeeb"><img class="cover-image" src="assets/flowerdesk-junior-bloom.webp" alt="Petal Wrap · six-petal arrangement" style="object-fit:contain" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
  }
  if (project.id === 'corsair-cookie') {
    const source = workCard ? 'assets/corsair-3d.png' : project.image;
    const alt = workCard ? 'AI-assisted 3D visualization of Corsair Cookie, based on Christina Wang’s original design' : project.alt;
    return `<div class="artwork art-image corsair-art" style="background:${workCard ? '#e5c19c' : '#fff'}"><img class="cover-image" src="${source}" alt="${escapeHTML(alt)}" style="object-fit:${workCard ? 'cover' : 'contain'};object-position:center 45%" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
  }
  if (project.id === 'arthregen' && workCard) {
    return `<div class="artwork art-image" style="background:#fff"><img class="cover-image" src="assets/arthregen-logo.svg#svgView(viewBox(-85,-60,1470,565))" alt="ArthRegen logo and wordmark" style="width:100%;height:100%;box-sizing:border-box;padding:8%;object-fit:contain;object-position:center" fetchpriority="high" decoding="async"></div>`;
  }
  if (project.id === 'arthregen') {
    return `<div class="artwork brand-composition"><div class="brand-mark-panel"><img src="assets/arthregen-mark.svg" alt="ArthRegen logo"></div><div class="brand-application"><img src="${project.image}" alt="${escapeHTML(project.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}></div></div>`;
  }
  if (project.collection && project.id !== 'alice-book') {
    const works = PROJECTS.filter(p => p.group === project.id);
    return `<div class="artwork collection-art" role="img" aria-label="Softserif collection of three interactive artworks"><div class="collection-tiles">${works.map(p => `<div class="collection-tile"><img src="${p.image}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}><span>${escapeHTML(p.title)}</span></div>`).join('')}</div></div>`;
  }
  if (project.screenshot) {
    return `<div class="artwork art-screenshot"><div class="shot-window" style="--shot-ratio:${project.shotRatio || '744 / 720'}"><img src="${project.image}" alt="${escapeHTML(project.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}></div></div>`;
  }
  switch (project.cover) {
    case 'image':
      return `<div class="artwork art-image"><img class="cover-image" src="${project.image}" alt="${escapeHTML(project.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
    case 'browser':
      content = `<div class="browser-frame"><div class="browser-bar"><span class="browser-dots">● ● ●</span><span>ArthRegen</span><span></span></div><div class="browser-nav"><b>ArthRegen</b><span>Research &nbsp; Products &nbsp; About</span></div><div class="browser-image">${img('arth-hero.jpg')}<span>Healing motion.<br>Restoring moments.</span></div></div>`;
      break;

  }
  return `<div class="artwork art-${project.cover}" role="img" aria-label="${escapeHTML(project.alt)}">${content}</div>`;
}

const professionalRank = p => ({ardion:0,givo:1}[p.id] ?? 99);
const professionalProjects = () => PROJECTS.filter(p => p.professional && !p.group && !p.hidden).sort((a,b)=>professionalRank(a)-professionalRank(b));
const projectRank = p => ({arthregen:0, 'alice-book':1, flowerdesk:2, 'home-book':3, softserif:4, 'corsair-cookie':5}[p.id] ?? 99);

function renderHome() {
  const grid = document.querySelector('#project-grid');
  const featuredGrid = document.querySelector('#featured-grid');
  const count = document.querySelector('#result-count');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const views = [...document.querySelectorAll('[data-view]')];
  const topLevel = PROJECTS.filter(p => !p.group && !p.hidden && !p.professional).sort((a,b) => projectRank(a) - projectRank(b));
  const featured = topLevel.slice(0, 3);
  const professionalGrid = document.querySelector('#professional-grid');
  function card(p, index, showcase = false) {
    const credit = p.id === 'corsair-cookie' ? 'Original 2D design · AI-assisted 3D cover' : ['alice','alice-illustrated'].includes(p.id) ? 'AI-assisted illustrations' : '';
    return `<article class="project-card ${showcase ? 'showcase-card' : ''}" data-category="${escapeHTML(p.category)}">
      <a href="project.html?id=${encodeURIComponent(p.id)}" aria-label="View ${escapeHTML(p.title)}">
        ${artwork(p, showcase && index === 0, true)}
        <div class="card-caption"><span class="list-index" aria-hidden="true">${number(index + 1)}</span>
        <div><p class="card-context">${escapeHTML(p.context)}</p><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.discipline)}</p><p class="card-summary">${escapeHTML(p.summary)}</p>${credit ? `<p class="card-credit">${escapeHTML(credit)}</p>` : ''}<span class="row-link" aria-hidden="true">View project <span>↗</span></span></div>
        <span class="view-label" aria-hidden="true">↗</span></div>
      </a></article>`;
  }
  if (professionalGrid) professionalGrid.innerHTML = professionalProjects().map((p,i) => card(p,i)).join('');
  if (featuredGrid) featuredGrid.innerHTML = featured.map((p,i) => card(p,i,true)).join('');
  function filter(category) {
    const list = topLevel.filter(p => category === 'All' || p.category === category || PROJECTS.some(child => child.group === p.id && child.category === category));
    grid.innerHTML = list.map(p => card(p, topLevel.indexOf(p))).join('');
    count.textContent = number(list.length) + (list.length === 1 ? ' project' : ' projects');
    filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === category)));
  }
  // Keep desktop and mobile layout preferences independent.
  const desktopLayout = window.matchMedia('(min-width: 760px)');
  const viewKey = () => desktopLayout.matches ? 'cw-work-layout-desktop-v3' : 'cw-work-layout-v2';
  function savedView() {
    const fallback = desktopLayout.matches ? 'grid' : 'list';
    try {
      const saved = localStorage.getItem(viewKey());
      if (saved === 'grid' || saved === 'list') return saved;
    } catch (_) {}
    return fallback;
  }
  function setView(view, remember = false) {
    grid.classList.toggle('list-view', view === 'list');
    if (professionalGrid) professionalGrid.classList.toggle('list-view', view === 'list');
    views.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    if (remember) { try { localStorage.setItem(viewKey(), view); } catch (_) {} }
  }
  filters.forEach(b => b.addEventListener('click', () => filter(b.dataset.filter)));
  views.forEach(b => b.addEventListener('click', () => setView(b.dataset.view, true)));
  setView(savedView());
  desktopLayout.addEventListener('change', () => setView(savedView()));
  filter('All');
}

function renderProject() {
  const root = document.querySelector('#case-content');
  const id = new URLSearchParams(location.search).get('id');
  const index = PROJECTS.findIndex(p => p.id === id);
  if (index < 0) {
    root.innerHTML = '<h1>Project not found.</h1><a class="text-link" href="work.html">Return to work</a>';
    return;
  }
  const p = PROJECTS[index];
  const topLevel = PROJECTS.filter(item => !item.group && !item.hidden && !item.professional).sort((a,b) => projectRank(a) - projectRank(b));
  const sequence = p.professional ? professionalProjects() : topLevel;
  const next = p.group ? PROJECTS.find(item => item.id === p.group) : sequence[(sequence.indexOf(p) + 1) % sequence.length];
  const children = PROJECTS.filter(item => item.group === p.id);
  document.title = `${p.title} — Christina Wang`;
  const gallery = p.gallery.map(([file, alt]) => ({src: 'assets/' + file, alt}));
  const compare = p.id === 'corsair-cookie';
  const galleryStart = compare ? 2 : 0;
  const galleryItems = gallery.slice(galleryStart);
  const comparison = compare ? `<section class="corsair-comparison" aria-label="Original design and stylized 3D comparison">${gallery.slice(0,2).map((g,i)=>`<figure class="corsair-panel"><button type="button" class="corsair-image" data-gallery="${i}" aria-label="Enlarge ${escapeHTML(g.alt)}"><img src="${g.src}" alt="${escapeHTML(g.alt)}" width="${i === 0 ? 2048 : 1254}" height="${i === 0 ? 2048 : 1254}" ${i === 0 ? 'fetchpriority="high"' : ''} decoding="async"></button><figcaption><strong>${i === 0 ? 'Original 2D character design' : 'Stylized 3D visualization'}</strong><span>${i === 0 ? 'Design &amp; illustration by Christina Wang' : 'AI-assisted visualization based on the original design'}</span></figcaption></figure>`).join('')}</section>` : '';

  root.innerHTML = `
    <div class="case-top"><a class="back-link" href="${p.group ? 'project.html?id=' + p.group : p.professional ? 'work.html#professional-work' : 'work.html'}">${p.group ? escapeHTML(PROJECTS.find(item => item.id === p.group).title) + ' case' : p.professional ? 'Professional work' : 'All work'}</a><span class="eyebrow">${p.hidden ? 'Archived project' : p.group ? 'Related project / ' + escapeHTML(PROJECTS.find(item => item.id === p.group).title) : (p.professional ? 'Professional work ' : 'Project ') + number(sequence.indexOf(p) + 1) + ' / ' + number(sequence.length)}</span></div>
    <header class="case-heading"><p class="eyebrow">${escapeHTML(p.category)}</p><h1>${escapeHTML(p.title.endsWith('.') ? p.title.slice(0,-1) : p.title)}<span class="name-dot">.</span></h1>
      <div class="case-summary"><p>${escapeHTML(p.summary)}</p></div>
      <div class="case-facts" aria-label="Project at a glance"><div><span class="eyebrow">Practice</span><p>${escapeHTML(p.discipline)}</p></div><div><span class="eyebrow">My role</span><p>${escapeHTML(p.role)}</p></div><div><span class="eyebrow">Context</span><p>${escapeHTML(p.context)}</p></div></div>
      ${p.demo ? `<a class="primary-action case-demo" href="${p.demo}" target="_blank" rel="noopener noreferrer">Open interactive experience ↗</a>` : ''}
      ${p.id === 'flowerdesk' && p.link ? `<a class="primary-action case-demo" href="${p.link}" target="_blank" rel="noopener noreferrer">${escapeHTML(p.linkLabel)} ↗</a>` : ''}</header>
    ${compare ? comparison : `<div class="case-cover">${artwork(p, true)}</div>`}
    <section class="case-story refined-case-story"><div class="case-description"><h2>Design challenge</h2><p>${escapeHTML(p.why)}</p>
      <div class="process-note"><h3>Design approach</h3><p>${escapeHTML(p.how)}</p></div>
      ${p.lore ? p.lore.map(([heading,detail]) => `<div class="process-note"><h3>${escapeHTML(heading)}</h3><p>${escapeHTML(detail)}</p></div>`).join('') : ''}
      ${p.decisions ? `<div class="process-note"><h3>Design decisions</h3><dl class="decision-list">${p.decisions.map(([label,detail]) => `<div><dt>${escapeHTML(label)}</dt><dd>${escapeHTML(detail)}</dd></div>`).join('')}</dl></div>` : ''}
      ${p.deliverables ? `<div class="process-note"><h3>Deliverables</h3><ul class="deliverable-list">${p.deliverables.map(d => `<li>${escapeHTML(d)}</li>`).join('')}</ul></div>` : ''}${p.note ? `<p class="note">${escapeHTML(p.note)}</p>` : ''}
      <div class="case-links">
      ${p.github ? `<a class="text-link" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub repository ↗</a>` : ''}
      ${p.link && p.id !== 'flowerdesk' ? `<a class="text-link" href="${p.link}" target="_blank" rel="noopener noreferrer">${escapeHTML(p.linkLabel)} ↗</a>` : ''}</div></div></section>
    ${p.id === 'arthregen' && children.length ? `<section class="application-section"><div class="section-line"><h2>Digital application</h2><span>Web design</span></div><div class="application-layout"><img src="${children[0].image}" alt="${escapeHTML(children[0].alt)}"><div><h3>ArthRegen Digital</h3><p>${escapeHTML(children[0].how)}</p><a class="text-link" href="project.html?id=${children[0].id}">Explore digital application ↗</a></div></div></section>` : ''}
    ${p.guidelines ? window.arthGuidelines() : ''}
    ${galleryItems.length ? `<section class="case-gallery${compare ? ' corsair-gallery' : ''}"><div class="section-line"><h2>${compare ? 'Gameplay concept' : ['alice-book','home-book'].includes(p.id) ? 'Book design details' : 'Project gallery'}</h2>${compare ? '' : `<span>${number(galleryItems.length)} images</span>`}</div><div class="gallery-grid">${galleryItems.map((g,i)=>`<button class="gallery-item" type="button" data-gallery="${i+galleryStart}" aria-label="Enlarge ${escapeHTML(g.alt)}"><img src="${g.src}" alt="${escapeHTML(g.alt)}" loading="lazy"><span>${compare ? '' : number(i+1) + ' / '}${escapeHTML(g.alt)}</span></button>`).join('')}</div></section>` : ''}
    ${p.collection && children.length ? `<section class="collection-section${p.id === 'alice-book' ? ' alice-editions' : ''}"><div class="section-line"><h2>${p.id === 'alice-book' ? 'Digital extensions' : 'Collection'}</h2><span>${number(children.length)} experiences</span></div>${p.id === 'alice-book' ? '<p class="edition-intro">Two companion reading experiences explore how the same story can become interactive through illustration, color cues and digital navigation. The illustrations in these editions are AI-assisted.</p>' : ''}<div class="collection-grid">${children.map(child => `<article><a href="project.html?id=${child.id}">${artwork(child)}<h3>${escapeHTML(p.id === 'alice-book' ? (child.id === 'alice' ? 'Monochrome interactive edition' : 'Vintage storybook edition') : child.title)}</h3><p>${escapeHTML(child.summary)}</p></a><a class="quick-link" href="${child.demo}" target="_blank" rel="noopener noreferrer">Open experience ↗</a></article>`).join('')}</div></section>` : ''}
    <div class="next-project"><span class="eyebrow">${p.group ? 'Return to main project' : 'Next project'}</span><a href="project.html?id=${next.id}"><span>${escapeHTML(next.title)}</span><span class="view-label">View project</span></a></div>`;
  if (!gallery.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML = '<div class="lightbox-bar"><span class="lightbox-count"></span><button type="button" class="lightbox-close" aria-label="Close image viewer">Close</button></div><img alt=""><div class="lightbox-controls"><button type="button" data-prev>Previous</button><button type="button" data-next>Next</button></div>';
  document.body.append(dialog);
  let current = 0;
  function show(i) {
    current = (i + gallery.length) % gallery.length;
    const image = dialog.querySelector('img');
    image.src = gallery[current].src;
    image.alt = gallery[current].alt;
    dialog.querySelector('.lightbox-count').textContent = `${number(current+1)} / ${number(gallery.length)}`;
  }
  root.querySelectorAll('[data-gallery]').forEach(b => b.addEventListener('click', () => {
    show(Number(b.dataset.gallery)); dialog.showModal();
  }));
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-prev]').addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-next]').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault(); show(current + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
}

if (document.body.dataset.page === 'home') renderHome();
if (document.body.dataset.page === 'project') renderProject();
