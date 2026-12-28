import './style.css';
import { projects } from './data/projects.js';

/**
 * Correo electrónico de contacto (opcional).
 * Completá esta constante cuando quieras mostrar tu correo como enlace directo:
 * Ejemplo: const CONTACT_EMAIL = 'tu-correo@ejemplo.com';
 */
const CONTACT_EMAIL = '';

/**
 * Renderiza las tarjetas de proyectos definidas en src/data/projects.js.
 */
function renderProjects() {
  const container = document.querySelector('#projects-grid');
  if (!container) return;

  const fragment = document.createDocumentFragment();

  projects.forEach((project, index) => {
    const card = document.createElement('article');
    card.className = 'project-card';

    const top = document.createElement('div');
    top.className = 'project-top';

    const number = document.createElement('span');
    number.className = 'project-number';
    number.textContent = String(index + 1).padStart(2, '0');
    top.appendChild(number);

    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = project.title;

    const description = document.createElement('p');
    description.className = 'project-description';
    description.textContent = project.description;

    const tagList = document.createElement('ul');
    tagList.className = 'project-tags';
    tagList.setAttribute('aria-label', `Tecnologías de ${project.title}`);

    project.technologies.forEach((tech) => {
      const item = document.createElement('li');
      item.className = 'tag';
      item.textContent = tech;
      tagList.appendChild(item);
    });

    const footer = document.createElement('div');
    footer.className = 'project-footer';

    const hasRepo = Boolean(project.repoUrl && project.repoUrl.trim());
    const hasDemo = Boolean(project.demoUrl && project.demoUrl.trim());

    if (hasRepo) {
      footer.appendChild(createExternalLink(project.repoUrl.trim(), 'Ver repositorio'));
    }

    if (hasDemo) {
      footer.appendChild(createExternalLink(project.demoUrl.trim(), 'Ver demo'));
    }

    if (!hasRepo && !hasDemo) {
      const pending = document.createElement('span');
      pending.className = 'project-pending';
      pending.textContent = 'Enlace disponible próximamente';
      footer.appendChild(pending);
    }

    card.append(top, title, description, tagList, footer);
    fragment.appendChild(card);
  });

  container.replaceChildren(fragment);
}

function createExternalLink(url, label) {
  const link = document.createElement('a');
  link.className = 'project-link';
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = `${label} ↗`;
  return link;
}

/**
 * Renderiza el bloque de correo electrónico en la sección Contacto.
 * Si CONTACT_EMAIL está vacío, deja el espacio preparado sin inventar una dirección.
 */
function renderContactEmail() {
  const slot = document.querySelector('#contact-email-slot');
  if (!slot) return;

  const email = CONTACT_EMAIL.trim();
  const mailIcon = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  `;

  if (email) {
    const link = document.createElement('a');
    link.href = `mailto:${email}`;
    link.className = 'contact-item';
    link.innerHTML = `
      <span class="contact-item-icon" aria-hidden="true">${mailIcon}</span>
      <span class="contact-item-body">
        <span class="contact-item-label">Correo electrónico</span>
        <span class="contact-item-value"></span>
      </span>
      <span class="contact-arrow" aria-hidden="true">↗</span>
    `;
    link.querySelector('.contact-item-value').textContent = email;
    slot.replaceChildren(link);
    return;
  }

  const placeholder = document.createElement('div');
  placeholder.className = 'contact-item contact-item--pending';
  placeholder.setAttribute('aria-label', 'Correo electrónico próximamente');
  placeholder.innerHTML = `
    <span class="contact-item-icon" aria-hidden="true">${mailIcon}</span>
    <span class="contact-item-body">
      <span class="contact-item-label">Correo electrónico</span>
      <span class="contact-item-value">Disponible próximamente</span>
    </span>
  `;
  slot.replaceChildren(placeholder);
}

/**
 * Configura el menú móvil accesible y su cierre al navegar o presionar Escape.
 */
function setupMobileNav() {
  const toggle = document.querySelector('#nav-toggle');
  const nav = document.querySelector('#site-nav');
  if (!toggle || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú de navegación');
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute(
      'aria-label',
      isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
  });

  nav.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      toggle.focus();
    }
  });
}

/**
 * Resalta la sección activa en la barra de navegación al desplazarse.
 */
function setupActiveNavHighlight() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (!sections.length || !navLinks.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  setActive('inicio');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * Animación suave de aparición de secciones al hacer scroll.
 */
function setupScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    }
  );

  elements.forEach((el) => observer.observe(el));
}

function setCurrentYear() {
  const yearEl = document.querySelector('#current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

renderProjects();
renderContactEmail();
setupMobileNav();
setupActiveNavHighlight();
setupScrollReveal();
setCurrentYear();
