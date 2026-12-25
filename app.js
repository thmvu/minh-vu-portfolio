import { translations, readLocale, projects, softwareProjects } from './content.js';
import { mountHand } from './hand.js';

let locale;
try { locale = readLocale(localStorage); } catch { locale = 'vi'; }
let filter = 'all';
let compareTarget = 'traffic';
let hand;

const t = () => translations[locale];
const image = project => `assets/projects/${project.visual}.svg`;
const resolveCell = cell => (cell && typeof cell === 'object' ? cell[locale] : cell);
const repoSlug = repo => (repo.includes('/') ? repo : `thmvu/${repo}`);
const repoUrl = repo => `https://github.com/${repoSlug(repo)}`;

function updateFilterCounts() {
  document.querySelectorAll('[data-count-for]').forEach(badge => {
    const key = badge.dataset.countFor;
    const count = key === 'all' ? projects.length : projects.filter(p => p.category === key).length;
    badge.textContent = String(count);
  });
}

function renderCompare() {
  const panel = document.getElementById('compare-panel');
  if (!panel) return;
  const isTraffic = compareTarget === 'traffic';
  const titleEl = document.getElementById('compare-item-title');
  const summaryEl = document.getElementById('compare-item-summary');
  const budgetEl = document.getElementById('compare-spec-budget');
  const mechanismEl = document.getElementById('compare-spec-mechanism');
  const runtimeEl = document.getElementById('compare-spec-runtime');
  const primaryLink = document.getElementById('compare-primary-link');
  const secondaryLink = document.getElementById('compare-secondary-link');
  const imgEl = document.getElementById('compare-image');

  if (titleEl) titleEl.textContent = isTraffic ? t().compareTabTraffic : t().compareTabVsl;
  if (summaryEl) summaryEl.textContent = isTraffic ? t().compareTrafficSummary : t().compareVslSummary;
  if (budgetEl) budgetEl.textContent = isTraffic ? t().compareTrafficBudget : t().compareVslBudget;
  if (mechanismEl) mechanismEl.textContent = isTraffic ? t().compareTrafficMechanism : t().compareVslMechanism;
  if (runtimeEl) runtimeEl.textContent = isTraffic ? t().compareTrafficRuntime : t().compareVslRuntime;

  if (primaryLink) {
    primaryLink.href = `project.html?project=${isTraffic ? 'traffic' : 'vsl'}`;
    primaryLink.textContent = t().compareReadCase;
  }
  if (secondaryLink) {
    secondaryLink.href = `project.html?project=${isTraffic ? 'vsl' : 'traffic'}`;
    secondaryLink.textContent = isTraffic ? t().compareAltLinkVsl : t().compareAltLinkTraffic;
  }
  if (imgEl) {
    imgEl.src = isTraffic ? 'assets/projects/traffic.svg' : 'assets/projects/vsl.svg';
    imgEl.alt = isTraffic
      ? `${t().compareTabTraffic} — ${t().compareTrafficBudget}`
      : `${t().compareTabVsl} — ${t().compareVslBudget}`;
  }

  document.querySelectorAll('[data-compare]').forEach(btn => {
    const active = btn.dataset.compare === compareTarget;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function renderProjects(withTransitionNames = false) {
  const grid = document.getElementById('project-grid');
  if (!grid) return;
  const visible = projects.filter(p => filter === 'all' || p.category === filter);
  const featureFirst = visible.length > 1 && visible.length % 2 === 1;

  grid.replaceChildren(...visible.map((project, index) => {
    const featured = featureFirst && index === 0;
    const link = document.createElement('a');
    link.className = `project-card${featured ? ' project-card--featured' : ''}`;
    link.dataset.projectId = project.id;
    if (withTransitionNames) link.style.viewTransitionName = `vt-project-${project.id}`;
    link.href = `project.html?project=${encodeURIComponent(project.id)}`;
    link.setAttribute('aria-label', `${t().viewProject}: ${project.name}`);
    link.innerHTML = `
      <div class="project-art">
        <img src="${image(project)}" width="760" height="480" alt="${project.name} — ${t()[project.category]}" loading="${featured ? 'eager' : 'lazy'}">
      </div>
      <div class="project-summary">
        <div class="project-meta">
          <span class="project-name">${project.name}</span>
          <span aria-hidden="true">·</span>
          <span>${t()[project.category]}</span>
          <span aria-hidden="true">·</span>
          <span>${project.year}</span>
        </div>
        <h3>${project.title[locale]}</h3>
        <p>${project.description[locale]}</p>
        <p class="card-proof">${project.cardMetrics.map(m => m[locale]).join(' · ')}</p>
        <div class="card-foot">
          <span class="card-stack">${project.tags.join(' · ')}</span>
          <code class="card-repo">${repoSlug(project.repo)}</code>
        </div>
      </div>`;
    return link;
  }));
}

function renderSoftware() {
  const grid = document.getElementById('software-grid');
  if (!grid) return;
  const head = document.createElement('div');
  head.className = 'software-head';
  head.setAttribute('aria-hidden', 'true');
  head.innerHTML = `
    <span>${t().engColSystem}</span>
    <span>${t().engColScope}</span>
    <span>${t().engColStack}</span>`;

  const rows = softwareProjects.map(item => {
    const row = document.createElement('a');
    row.className = 'software-card';
    row.href = `https://github.com/thmvu/${item.repo}`;
    row.target = '_blank';
    row.rel = 'noopener noreferrer';
    row.setAttribute('aria-label', `${item.name} — GitHub`);
    row.innerHTML = `
      <div class="software-id">
        <h3>${item.name}</h3>
        <span class="software-domain">${item.domain[locale]}</span>
        <code class="software-repo">thmvu/${item.repo}</code>
      </div>
      <div class="software-desc">
        <p>${item.summary[locale]}</p>
        <p class="software-highlight">${item.highlight[locale]}</p>
      </div>
      <div class="software-stack">
        <span>${item.stack.join(' · ')}</span>
      </div>`;
    return row;
  });
  grid.replaceChildren(head, ...rows);
}

function renderDetail() {
  const root = document.getElementById('project-detail');
  if (!root) return;
  const id = new URLSearchParams(location.search).get('project');
  const idx = projects.findIndex(p => p.id === id);
  const project = idx >= 0 ? projects[idx] : null;

  if (!project) {
    document.title = `${t().notFound} — Minh Vũ`;
    root.innerHTML = `
      <div class="wrap not-found">
        <p class="not-found-code">404</p>
        <h1>${t().notFound}</h1>
        <a class="back-link" href="index.html#work">← ${t().back}</a>
      </div>`;
    return;
  }

  document.title = `${project.name} — Minh Vũ`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', project.description[locale]);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://thmvu.github.io/minh-vu-portfolio/project.html?project=${encodeURIComponent(project.id)}`);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  const primaryActionHtml = project.liveUrl
    ? `<a class="ts-button" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer"><span>${t().liveDemo}</span></a>
       <a class="btn-secondary" href="${repoUrl(project.repo)}" target="_blank" rel="noopener noreferrer">${project.extraRepos?.length ? t().backendRepo : t().source}</a>`
    : `<a class="ts-button" href="${repoUrl(project.repo)}" target="_blank" rel="noopener noreferrer"><span>${project.extraRepos?.length ? t().backendRepo : t().source}</span></a>`;

  const extraRepoLinksHtml = (project.extraRepos || [])
    .map(extra => `<a class="btn-secondary" href="${repoUrl(extra.repo)}" target="_blank" rel="noopener noreferrer">${t()[extra.label] || extra.label}</a>`)
    .join('');

  root.innerHTML = `
    <div class="wrap">
      <a href="index.html#work" class="back-link">← ${t().back}</a>
      <div class="project-heading">
        <div class="project-type">
          <span>${project.name}</span>
          <span aria-hidden="true">·</span>
          <span>${t()[project.category]}</span>
          <span aria-hidden="true">·</span>
          <span>${project.year}</span>
          <span aria-hidden="true">·</span>
          <code>${repoSlug(project.repo)}</code>
        </div>
        <h1>${project.title[locale]}</h1>
        <p>${project.description[locale]}</p>
        <div class="case-metrics">
          ${project.metrics.map(m => `
            <div class="case-metric">
              <strong>${m.value}</strong>
              <span>${m.label[locale]}</span>
            </div>`).join('')}
        </div>
      </div>

      <div class="project-hero">
        <img src="${image(project)}" width="1440" height="900" alt="${project.name} — ${t().pipelineTitle}">
      </div>

      <section class="pipeline-section" aria-labelledby="pipeline-heading">
        <h2 id="pipeline-heading">${t().pipelineTitle}</h2>
        <div class="pipeline-grid">
          ${project.pipeline.map(stage => `
            <div class="pipeline-step">
              <h3>${stage.name[locale]}</h3>
              <p>${stage.detail[locale]}</p>
            </div>`).join('')}
        </div>
      </section>

      <div class="project-body">
        <aside class="project-aside">
          <div class="aside-block aside-actions">
            ${primaryActionHtml}
            ${extraRepoLinksHtml}
          </div>
          <div class="aside-block">
            <h2>${t().stack}</h2>
            <p class="aside-stack">${project.tags.join(' · ')}</p>
          </div>
          <div class="aside-block">
            <h2>${t().repoMap}</h2>
            <ul class="repo-tree">
              ${project.repoTree.map(node => `
                <li>
                  <code>${node.path}</code>
                  <span>${node.desc[locale]}</span>
                </li>`).join('')}
            </ul>
          </div>
        </aside>

        <div class="project-text">
          <article>
            <h2>${t().overview}</h2>
            <p>${project.overview[locale]}</p>
          </article>
          <article>
            <h2>${t().approach}</h2>
            <p>${project.approach[locale]}</p>
          </article>
          <article>
            <h2>${t().highlightsTitle}</h2>
            <ul class="eng-list">
              ${project.engineering.map(item => `<li>${item[locale]}</li>`).join('')}
            </ul>
          </article>
          ${project.table ? `
          <article>
            <h2>${t().benchmarkTitle}</h2>
            <div class="spec-table-wrap">
              <table class="spec-table">
                <caption>${project.table.caption[locale]}</caption>
                <thead>
                  <tr>${project.table.headers.map(h => `<th scope="col">${h[locale]}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${project.table.rows.map(row => `<tr>${row.map(cell => `<td>${resolveCell(cell)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          </article>` : ''}
          ${project.artifactImage ? `
          <article class="artifact-showcase">
            <h2>${t().artifactPlotTitle}</h2>
            <figure class="artifact-figure">
              <img src="${project.artifactImage.src}" width="760" height="480" alt="${project.name} — Precision-Recall artifact" loading="lazy">
              <figcaption>${project.artifactImage.caption[locale]}</figcaption>
            </figure>
          </article>` : ''}
          <article>
            <h2>${t().role}</h2>
            <p>${project.role[locale]}</p>
          </article>
          <article>
            <h2>${t().artifacts}</h2>
            <p>${project.artifacts[locale]}</p>
          </article>
          <div class="detail-links">
            ${project.liveUrl ? `<a class="plain-link" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">${t().liveDemo}</a>` : ''}
            <a class="plain-link" href="${repoUrl(project.repo)}" target="_blank" rel="noopener noreferrer">GitHub / ${repoSlug(project.repo)}</a>
            ${(project.extraRepos || []).map(extra => `<a class="plain-link" href="${repoUrl(extra.repo)}" target="_blank" rel="noopener noreferrer">GitHub / ${repoSlug(extra.repo)}</a>`).join('')}
            <a class="plain-link" href="index.html#work">${t().back}</a>
          </div>
        </div>
      </div>

      <nav class="project-pager" aria-label="${t().details}">
        <a class="pager-item" href="project.html?project=${encodeURIComponent(prev.id)}">
          <span class="pager-label">${t().prevProject}</span>
          <strong>${prev.name}</strong>
          <span class="pager-title">${prev.title[locale]}</span>
        </a>
        <a class="pager-item pager-item--next" href="project.html?project=${encodeURIComponent(next.id)}">
          <span class="pager-label">${t().nextProject}</span>
          <strong>${next.name}</strong>
          <span class="pager-title">${next.title[locale]}</span>
        </a>
      </nav>
    </div>`;
}

function translate() {
  document.documentElement.lang = locale;
  if (!document.getElementById('project-detail')) {
    document.title = t().siteTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t().siteDescription);
  }
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const value = t()[el.dataset.i18n];
    if (value) el.textContent = value;
  });
  const toggle = document.getElementById('language');
  if (toggle) {
    toggle.innerHTML = locale === 'vi'
      ? 'VI <span aria-hidden="true">/</span> <span lang="en">EN</span>'
      : '<span lang="vi">VI</span> <span aria-hidden="true">/</span> EN';
    toggle.setAttribute('aria-label', locale === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt');
  }
  document.getElementById('copy-status')?.replaceChildren();
  document.querySelector('.filters')?.setAttribute('aria-label', locale === 'vi' ? 'Lọc dự án' : 'Filter projects');
  document.getElementById('compare-switch')?.setAttribute('aria-label', t().compareSwitchLabel);
  document.getElementById('navigation')?.setAttribute('aria-label', locale === 'vi' ? 'Điều hướng chính' : 'Main navigation');
  updateMenuLabel();
  updateFilterCounts();
  renderCompare();
  hand?.updateLabels();
  renderProjects();
  renderSoftware();
  renderDetail();
}

document.getElementById('language')?.addEventListener('click', () => {
  locale = locale === 'vi' ? 'en' : 'vi';
  try { localStorage.setItem('minhvu-language', locale); } catch {}
  translate();
});

document.querySelectorAll('[data-compare]').forEach(button => button.addEventListener('click', () => {
  compareTarget = button.dataset.compare;
  renderCompare();
}));

document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(item => {
    const active = item === button;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  renderProjects(false);
}));

const menu = document.getElementById('menu-toggle');
const navigation = document.getElementById('navigation');
function updateMenuLabel() {
  menu?.setAttribute('aria-label', menu?.getAttribute('aria-expanded') === 'true' ? t().closeMenu : t().menu);
}
function closeMenu() {
  navigation?.classList.remove('is-open');
  menu?.setAttribute('aria-expanded', 'false');
  updateMenuLabel();
}
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  navigation?.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
  updateMenuLabel();
});
navigation?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

document.getElementById('copy-email')?.addEventListener('click', async () => {
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText('minhvu6723@gmail.com');
    status.textContent = t().copied;
  } catch {
    status.textContent = t().copyFailed;
  }
});

// Active section highlight in sticky navigation
const sections = [...document.querySelectorAll('main > section[id], footer[id]')];
if (sections.length && navigation) {
  const spy = new IntersectionObserver(entries => {
    const active = entries.filter(e => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!active) return;
    const id = `#${active.target.id}`;
    navigation.querySelectorAll('a').forEach(link => {
      link.classList.toggle('is-current', link.getAttribute('href') === id);
    });
  }, { rootMargin: '-25% 0px -55% 0px', threshold: [0, .2, .5] });
  sections.forEach(s => spy.observe(s));
}

// Sticky header state and scroll progress
const supportsScrollTimeline = Boolean(window.CSS?.supports?.('(animation-timeline: scroll()) and (animation-range: 0% 100%)'));
const reducedMotionQuery = matchMedia('(prefers-reduced-motion: reduce)');
{
  const header = document.getElementById('site-header');
  const bar = document.querySelector('.scroll-progress');
  const onScroll = () => {
    const y = window.scrollY || 0;
    header?.toggleAttribute('data-scrolled', y > 24);
    if (bar && (!supportsScrollTimeline || reducedMotionQuery.matches)) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      bar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
    } else if (bar) {
      bar.style.transform = '';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  reducedMotionQuery.addEventListener('change', onScroll);
  onScroll();
}

translate();

const stage = document.getElementById('hand-stage');
if (stage) {
  hand = mountHand(stage, t);
  window.addEventListener('pagehide', () => hand.destroy());
  window.addEventListener('pageshow', event => {
    if (event.persisted) hand = mountHand(stage, t);
  });
}
