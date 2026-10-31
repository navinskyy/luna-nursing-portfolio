import { skills } from '../content.js';
import { icon } from '../icons.js';
import { sectionHeader } from './shared.js';

export function Skills() {
  const groups = skills
    .map(
      (g, gi) => `
      <section class="skill-group" data-reveal-item aria-labelledby="skill-group-${gi}">
        <div class="skill-group-head">
          <span class="skill-group-icon">${icon(g.icon)}</span>
          <span class="mono">5.${gi + 1}</span>
        </div>
        <h3 id="skill-group-${gi}">${g.group}</h3>
        <ul>
          ${g.items
            .map(
              (s) => `
            <li>${s.name}${s.exposure ? ' <span class="exposure">exposure</span>' : ''}</li>`,
            )
            .join('')}
        </ul>
      </section>`,
    )
    .join('');

  return `
    <section class="section skills" id="skills" aria-labelledby="skills-title">
      <div class="container">
        ${sectionHeader({ index: '05', label: 'Clinical skills', title: 'A working <em>toolkit</em>, still growing.', id: 'skills' })}
        <div class="skills-grid" data-reveal="stagger">${groups}</div>
        <p class="skills-note" data-reveal="fade">
          <span class="exposure">exposure</span> marks areas I was introduced to during clinical rotations,
          as stated in my CV, rather than an independent competency.
        </p>
      </div>
    </section>`;
}
