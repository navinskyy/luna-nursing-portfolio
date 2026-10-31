import { profile } from '../content.js';
import { icon } from '../icons.js';
import portrait from '../assets/portrait.jpg';

// Two PQRST complexes on a flat baseline, drawn on a 1200×120 canvas.
const ECG_PATH =
  'M0 80H300q10-10 20 0h12l5 6 9-66 9 78 6-18h22q16-18 32 0H720q10-10 20 0h12l5 6 9-66 9 78 6-18h22q16-18 32 0H1200';

export function Hero() {
  return `
    <section class="hero" id="top" aria-labelledby="hero-name">
      <div class="hero-grid" aria-hidden="true"></div>
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="hero-status" data-hero="pre">
            <span class="pulse" aria-hidden="true"></span>${profile.status}
          </p>
          <h1 class="hero-name" id="hero-name">
            ${profile.nameLines.map((line) => `<span class="mask"><span class="mask-inner" data-hero="name">${line}</span></span>`).join('')}
          </h1>
          <p class="hero-role" data-hero="intro">
            ${profile.role}<span class="role-sep" aria-hidden="true"></span>${profile.roleSecondary}
          </p>
          <p class="hero-headline">
            <span class="mask"><span class="mask-inner" data-hero="headline">${profile.headline[0]}</span></span>
            <span class="mask"><span class="mask-inner" data-hero="headline"><em>${profile.headline[1]}</em></span></span>
          </p>
          <p class="hero-intro" data-hero="intro">${profile.intro}</p>
          <div class="hero-actions" data-hero="intro">
            <a class="btn btn-primary" href="#clinical">
              <span>View clinical experience</span>${icon('arrowDown', 'icon btn-icon')}
            </a>
            <a class="btn btn-ghost" href="#contact">
              <span>Get in touch</span>${icon('arrowUpRight', 'icon btn-icon')}
            </a>
          </div>
          <p class="hero-location" data-hero="intro">${icon('pin')}${profile.location}</p>
        </div>

        <figure class="portrait" data-hero="portrait">
          <div class="portrait-stage">
            <svg class="portrait-cross" data-float viewBox="0 0 100 100" aria-hidden="true">
              <path d="M38 6h24v32h32v24H62v32H38V62H6V38h32z" />
            </svg>
            <div class="portrait-frame">
              <!-- Portrait from the CV. Replace src/assets/portrait.jpg with a higher-resolution photo (≥ 800px). -->
              <div class="portrait-img">
                <img src="${portrait}" width="241" height="240" alt="Portrait of ${profile.name}" decoding="async" />
              </div>
              <span class="tick tick-tl"></span><span class="tick tick-tr"></span>
              <span class="tick tick-bl"></span><span class="tick tick-br"></span>
            </div>
          </div>
          <figcaption>
            <span class="mono">Fig. 01</span>
            <span>${profile.name}<br />Student nurse, Manila</span>
          </figcaption>
        </figure>
      </div>

      <div class="hero-ecg" aria-hidden="true">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="xMidYMid meet">
          <path class="ecg-line" d="${ECG_PATH}" />
          <circle class="ecg-dot" r="4" cx="0" cy="0" />
        </svg>
      </div>
    </section>`;
}
