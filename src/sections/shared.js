import { icon } from '../icons.js';

// Editorial section header: index number, cross mark, label, drawn rule, display title.
export function sectionHeader({ index, label, title, id }) {
  return `
    <header class="section-head">
      <div class="section-meta" data-reveal="fade">
        <span class="section-index">${index}</span>
        ${icon('cross', 'section-cross')}
        <span class="section-label">${label}</span>
      </div>
      <span class="rule" data-reveal="line" aria-hidden="true"></span>
      <h2 class="section-title" id="${id}-title" data-reveal="heading">${title}</h2>
    </header>`;
}
