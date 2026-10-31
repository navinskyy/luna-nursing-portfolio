import { nav, profile } from '../content.js';
import { icon } from '../icons.js';

export function Nav() {
  const links = nav
    .map(
      (item, i) => `
        <li><a class="nav-link" href="#${item.id}" data-nav="${item.id}">
          <span class="nav-num">0${i + 2}</span>${item.label}
        </a></li>`,
    )
    .join('');

  return `
    <div class="progress" aria-hidden="true"><span class="progress-bar"></span></div>
    <header class="site-nav" data-nav-root>
      <nav class="nav-inner container" aria-label="Primary">
        <a class="brand" href="#top" aria-label="${profile.name}, back to top">
          ${icon('cross', 'brand-mark')}
          <span>${profile.initials}</span>
        </a>
        <div class="nav-links" id="nav-links">
          <ul class="nav-list">${links}</ul>
          <span class="nav-indicator" aria-hidden="true"></span>
        </div>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-links">
          <span class="nav-toggle-label">Menu</span>${icon('menu')}
        </button>
      </nav>
    </header>`;
}
