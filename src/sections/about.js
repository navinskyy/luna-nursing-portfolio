import { about } from '../content.js';
import { sectionHeader } from './shared.js';

export function About() {
  return `
    <section class="section about" id="about" aria-labelledby="about-title">
      <div class="container">
        ${sectionHeader({ index: '02', label: 'About me', title: 'A student of <em>care</em>, in every sense.', id: 'about' })}
        <div class="about-grid">
          <p class="about-lede" data-reveal="fade">${about.lede}</p>
          <div class="about-body" data-reveal="stagger">
            ${about.paragraphs.map((p) => `<p data-reveal-item>${p}</p>`).join('')}
          </div>
          <dl class="facts" data-reveal="stagger">
            ${about.facts
              .map(
                (f) => `
              <div class="fact" data-reveal-item>
                <dt>${f.label}</dt>
                <dd>${f.value}</dd>
              </div>`,
              )
              .join('')}
          </dl>
        </div>
      </div>
    </section>`;
}
