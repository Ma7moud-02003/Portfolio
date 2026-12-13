/**
 * ui.js
 * Rendering functions. Each function owns one piece of the DOM and is
 * pure with respect to the data module — no rendering function mutates
 * the data arrays it's given.
 */

import { skillGroups, projects } from './data.js';

const accentMap = {
  red: { text: 'text-red-600', ring: 'group-hover:border-red-600/50', glow: 'group-hover:shadow-red-600/10', bg: 'bg-red-600/10' },
  emerald: { text: 'text-emerald-600', ring: 'group-hover:border-emerald-500/50', glow: 'group-hover:shadow-emerald-500/10', bg: 'bg-emerald-500/10' },
  blue: { text: 'text-blue-600', ring: 'group-hover:border-blue-500/50', glow: 'group-hover:shadow-blue-500/10', bg: 'bg-blue-500/10' },
  amber: { text: 'text-amber-600', ring: 'group-hover:border-amber-500/50', glow: 'group-hover:shadow-amber-500/10', bg: 'bg-amber-500/10' },
};

/** Renders the categorized Skills section (Frontend / Backend / Database / Tools). */
export function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  container.innerHTML = skillGroups
    .map((group) => {
      const a = accentMap[group.accent];
      return `
      <div class="group bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm transition-all duration-300 hover:bg-slate-50 ${a.ring} hover:shadow-2xl ${a.glow}">
        <div class="flex items-center gap-3 mb-6">
          <div class="p-3 rounded-2xl ${a.bg} border border-slate-200">
            <i class="${group.icon} ${a.text} text-lg" aria-hidden="true"></i>
          </div>
          <h3 class="text-lg font-bold text-slate-900 tracking-tight">${group.label}</h3>
        </div>
        <ul class="flex flex-wrap gap-2" role="list">
          ${group.skills
            .map(
              (skill) => `
            <li class="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium">
              <i class="${skill.icon} ${a.text} text-xs" aria-hidden="true"></i>
              ${skill.name}
            </li>`
            )
            .join('')}
        </ul>
      </div>`;
    })
    .join('');
}

const stackChips = (stack, limit) =>
  stack
    .slice(0, limit)
    .map((s) => `<span class="text-[10px] bg-white border border-slate-200 text-slate-600 px-2 py-1 rounded-md uppercase tracking-wide">${s}</span>`)
    .join('');

/** Renders the Featured Projects grid. The featured project gets a full-width card. */
export function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = projects
    .map((project) => {
      const langAttr = project.lang ? ` lang="${project.lang}" dir="rtl"` : '';
      const card = `
      <a
        href="#project-${project.id}"
        class="group block bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:border-red-600/50 transition-all duration-500 focus-within:border-red-600/50"
        data-project-id="${project.id}"
        aria-haspopup="dialog"
        aria-label="View details for ${project.title}"
      >
        <div class="relative overflow-hidden aspect-video">
          <img
            src="${project.images[0]}"
            alt="Screenshot of ${project.title}"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div class="absolute inset-0 bg-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span class="bg-white text-black px-6 py-2 rounded-full font-bold shadow-xl">View Project</span>
          </div>
        </div>
        <div class="p-6">
          <h3 class="text-xl font-bold text-slate-900 mb-2"${langAttr}>${project.title}</h3>
          <p class="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2"${langAttr}>${project.summary}</p>
          <div class="flex flex-wrap gap-2">${stackChips(project.stack, 4)}</div>
        </div>
      </a>`;

      if (!project.featured) {
        return card;
      }

      // Featured project: full-width card, image beside the text.
      return `
      <article class="md:col-span-2 lg:col-span-3 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:border-red-600/50 transition-all duration-500 focus-within:border-red-600/50 group">
        <a
          href="#project-${project.id}"
          class="flex flex-col lg:flex-row"
          data-project-id="${project.id}"
          aria-haspopup="dialog"
          aria-label="View details for ${project.title}"
        >
          <div class="relative overflow-hidden lg:w-3/5 aspect-video">
            <img
              src="${project.images[0]}"
              alt="Screenshot of ${project.title}"
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <span class="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg">Case Study</span>
          </div>
          <div class="p-6 sm:p-10 lg:w-2/5 flex flex-col justify-center">
            <p class="text-red-600 text-xs font-black uppercase tracking-widest mb-3">Featured Project</p>
            <h3 class="text-2xl sm:text-3xl font-black text-slate-900 mb-3 leading-tight font-display"${langAttr}>${project.title}</h3>
            <p class="text-slate-600 leading-relaxed mb-6"${langAttr}>${project.summary}</p>
            <div class="flex flex-wrap gap-2 mb-6">${stackChips(project.stack, 6)}</div>
            <span class="inline-flex items-center gap-2 text-red-600 font-bold text-sm">
              Read the case study
              <i class="fa-solid fa-arrow-right text-xs" aria-hidden="true"></i>
            </span>
          </div>
        </a>
      </article>`;
    })
    .join('');

  grid.querySelectorAll('[data-project-id]').forEach((el) => {
    el.addEventListener('click', (event) => {
      event.preventDefault();
      openProjectDetails(el.dataset.projectId);
    });
  });
}

let lastFocusedElement = null;

/** Opens the full-screen project detail view for a given project id. */
export function openProjectDetails(id) {
  const project = projects.find((p) => p.id === id);
  if (!project) return;

  lastFocusedElement = document.activeElement;
  const page = document.getElementById('project-details-page');
  const dir = project.lang === 'ar' ? 'rtl' : 'ltr';

  const title = document.getElementById('project-title');
  title.textContent = project.title;
  title.setAttribute('lang', project.lang || 'en');
  title.setAttribute('dir', dir);

  const role = document.getElementById('project-role');
  role.textContent = project.role;
  role.setAttribute('lang', project.lang || 'en');
  role.setAttribute('dir', dir);

  const desc = document.getElementById('project-desc');
  desc.textContent = project.description;
  desc.setAttribute('lang', project.lang || 'en');
  desc.setAttribute('dir', dir);

  const challenges = document.getElementById('project-challenges');
  challenges.textContent = project.challenges;
  challenges.setAttribute('lang', project.lang || 'en');
  challenges.setAttribute('dir', dir);

  document.getElementById('project-link').href = project.link;

  const github = document.getElementById('project-github');
  const frontend = document.getElementById('project-frontend');
  const caseStudy = document.getElementById('project-case-study');

  // Inline display (not a class) because these links are flex containers.
  github.style.display = project.github ? 'flex' : 'none';
  if (project.github) github.href = project.github;

  if (frontend) {
    frontend.style.display = project.githubFrontend ? 'flex' : 'none';
    if (project.githubFrontend) frontend.href = project.githubFrontend;
  }

  if (caseStudy) {
    caseStudy.style.display = project.caseStudy ? 'inline-flex' : 'none';
    if (project.caseStudy) caseStudy.href = project.caseStudy;
  }

  const mainImg = document.getElementById('main-view-img');
  mainImg.src = project.images[0];
  mainImg.alt = `${project.title} — main screenshot`;

  document.getElementById('project-skills').innerHTML = project.stack
    .map((s) => `<span class="px-4 py-1.5 bg-red-600/10 border border-red-600/20 text-red-600 text-xs font-black rounded-full uppercase italic">${s}</span>`)
    .join('');

  document.getElementById('project-features').innerHTML = project.features
    .map(
      (f) =>
        `<li class="flex items-start gap-3 text-slate-700 text-sm" lang="${project.lang || 'en'}" dir="${dir}"><i class="fa-solid fa-check text-red-600 mt-1" aria-hidden="true"></i><span>${f}</span></li>`
    )
    .join('');

  document.getElementById('thumbnails-container').innerHTML = project.images
    .map(
      (img, i) => `
      <button
        type="button"
        data-img="${img}"
        aria-label="Show screenshot ${i + 1} of ${project.title}"
        class="thumb-btn flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${i === 0 ? 'border-red-600' : 'border-transparent opacity-50'}"
      >
        <img src="${img}" alt="" class="w-full h-full object-cover" loading="lazy" />
      </button>`
    )
    .join('');

  page.querySelectorAll('.thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => changeMainImg(btn.dataset.img, btn));
  });

  page.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  document.getElementById('close-project-btn').focus();
}

function changeMainImg(src, el) {
  const mainImg = document.getElementById('main-view-img');
  mainImg.src = src;
  document.querySelectorAll('#thumbnails-container .thumb-btn').forEach((d) => {
    d.classList.remove('border-red-600');
    d.classList.add('border-transparent', 'opacity-50');
  });
  el.classList.remove('border-transparent', 'opacity-50');
  el.classList.add('border-red-600');
}

export function closeProjectDetails() {
  document.getElementById('project-details-page').classList.add('hidden');
  document.body.style.overflow = '';
  if (lastFocusedElement) lastFocusedElement.focus();
}

export function openFullscreenModal(src, alt) {
  const modal = document.getElementById('fullscreen-modal');
  const img = document.getElementById('modal-img');
  img.src = src;
  img.alt = alt || '';
  modal.classList.remove('hidden');
}

export function closeFullscreenModal() {
  document.getElementById('fullscreen-modal').classList.add('hidden');
}
