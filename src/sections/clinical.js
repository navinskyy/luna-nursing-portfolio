import { clinical } from '../content.js';
import { icon } from '../icons.js';
import { sectionHeader } from './shared.js';

function entry(item, i) {
  const n = String(i + 1).padStart(2, '0');
  const open = i === 0;
  return `
    <li class="unit${open ? ' is-open' : ''}" data-unit data-reveal="unit">
      <span class="unit-node" aria-hidden="true"></span>
      <h3 class="unit-heading">
        <button class="unit-toggle" type="button" aria-expanded="${open}" aria-controls="unit-${n}">
          <span class="unit-num">${n}</span>
          <span class="unit-icon">${icon(item.icon)}</span>
          <span class="unit-name">${item.area}</span>
          <span class="unit-tag">${item.tag}</span>
          <span class="unit-plus">${icon('plus')}</span>
        </button>
      </h3>
      <div class="unit-panel" id="unit-${n}" role="region" aria-label="${item.area}"${open ? '' : ' hidden'}>
        <div class="unit-panel-inner">
          <p>${item.summary}</p>
          <ul class="chips" aria-label="Focus areas">
            ${item.focus.map((f) => `<li>${f}</li>`).join('')}
          </ul>
        </div>
      </div>
    </li>`;
}

export function Clinical() {
  return `
    <section class="section clinical" id="clinical" aria-labelledby="clinical-title">
      <div class="container">
        ${sectionHeader({ index: '03', label: 'Clinical experience', title: 'Eight care settings, <em>one</em> clinical journey.', id: 'clinical' })}
        <div class="clinical-layout">
          <aside class="clinical-aside" data-reveal="fade">
            <p>
              Student clinical rotations completed as part of my BS Nursing program. Each entry describes
              the exposure and responsibilities I had as a nursing student, not licensed or independent practice.
            </p>
            <p class="mono-note">${clinical.length} clinical areas · BSN rotations</p>
          </aside>
          <div class="timeline-wrap" data-timeline>
            <span class="timeline-rail" aria-hidden="true"><span class="timeline-fill"></span></span>
            <ol class="timeline">${clinical.map(entry).join('')}</ol>
          </div>
        </div>
      </div>
    </section>`;
}
