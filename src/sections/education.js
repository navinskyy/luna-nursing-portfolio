import { education } from '../content.js';
import { icon } from '../icons.js';
import { sectionHeader } from './shared.js';

export function Education() {
  const items = education
    .map(
      (e) => `
      <li class="edu" data-reveal="fade">
        <p class="edu-years">${e.years}</p>
        <div class="edu-main">
          <h3 class="edu-school">${e.school} <span>— ${e.campus}</span></h3>
          <p class="edu-program">${e.program}</p>
          <p class="edu-city">${e.city}</p>
        </div>
        <div class="edu-honors">
          <p class="honors-label">${icon('cross', 'honors-mark')}${e.honorsLabel}</p>
          <ul>${e.honors.map((h) => `<li>${h}</li>`).join('')}</ul>
        </div>
      </li>`,
    )
    .join('');

  return `
    <section class="section education" id="education" aria-labelledby="education-title">
      <div class="container">
        ${sectionHeader({ index: '04', label: 'Education & achievements', title: 'Steady work, <em>recognized</em> along the way.', id: 'education' })}
        <ol class="edu-list">${items}</ol>
      </div>
    </section>`;
}
