import { research } from '../content.js';
import { sectionHeader } from './shared.js';

export function Research() {
  return `
    <section class="section research" id="research" aria-labelledby="research-title">
      <div class="container">
        ${sectionHeader({ index: '06', label: 'Research & academic experience', title: 'Asking questions <em>beyond</em> the bedside.', id: 'research' })}
        <div class="research-grid">
          <article class="paper" data-reveal="fade" aria-labelledby="paper-focus">
            <div class="paper-head">
              <span class="mono">6.1 · Research experience</span>
              <span class="mono">Undergraduate</span>
            </div>
            <p class="paper-kicker">Research focus</p>
            <h3 class="paper-focus" id="paper-focus">${research.focus}</h3>
            <div class="paper-rule" aria-hidden="true"></div>
            <p class="paper-label">Summary</p>
            <p class="paper-body">${research.description}</p>
            <p class="paper-label">Knowledge areas assessed</p>
            <ul class="paper-keywords">${research.keywords.map((k) => `<li>${k}</li>`).join('')}</ul>
          </article>
          <div class="academic" data-reveal="stagger">
            <p class="academic-label mono" data-reveal-item>6.2 · Academic experience</p>
            <ol>
              ${research.academic
                .map(
                  (a, i) => `
                <li data-reveal-item>
                  <span class="mono">${String(i + 1).padStart(2, '0')}</span>
                  <span>${a}</span>
                </li>`,
                )
                .join('')}
            </ol>
          </div>
        </div>
      </div>
    </section>`;
}
