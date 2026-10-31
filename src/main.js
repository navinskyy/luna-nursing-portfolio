import './styles/base.css';
import './styles/sections.css';

import { Nav } from './sections/nav.js';
import { Hero } from './sections/hero.js';
import { About } from './sections/about.js';
import { Clinical } from './sections/clinical.js';
import { Education } from './sections/education.js';
import { Skills } from './sections/skills.js';
import { Research } from './sections/research.js';
import { Contact, Footer } from './sections/contact.js';
import { initHero, initReveals, revertAll } from './motion.js';
import { initInteractions } from './interactions.js';

const app = document.getElementById('app');
app.innerHTML = `
  ${Nav()}
  <main id="main">
    ${Hero()}
    ${About()}
    ${Clinical()}
    ${Education()}
    ${Skills()}
    ${Research()}
    ${Contact()}
  </main>
  ${Footer()}
`;

const teardowns = [
  initReveals(document),
  initHero(document.querySelector('.hero')),
  initInteractions(),
];
document.documentElement.classList.add('is-ready');

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    teardowns.forEach((fn) => fn());
    revertAll();
  });
}
