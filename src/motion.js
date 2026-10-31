import { animate, createTimeline, stagger, svg } from 'animejs';

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Every animation started here is tracked so it can be reverted on teardown.
const tracked = new Set();
function track(anim) {
  tracked.add(anim);
  return anim;
}

/* ---------- Text splitting ---------- */

// Wraps each word in a mask so it can rise into view. Keeps inline <em> styling
// and exposes the original text through aria-label.
function splitWords(el) {
  if (el.dataset.split) return;
  el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  const frag = document.createDocumentFragment();
  let prev = null;
  let endedWithSpace = true;
  for (const node of [...el.childNodes]) {
    const isEl = node.nodeType === Node.ELEMENT_NODE;
    const content = (token) => {
      if (!isEl) return token;
      const clone = node.cloneNode(false);
      clone.textContent = token;
      return clone;
    };
    // Text directly touching the previous node (e.g. a comma after <em>) joins that word.
    let glue = prev && !endedWithSpace && !/^\s/.test(node.textContent);
    for (const token of node.textContent.split(/(\s+)/)) {
      if (!token) continue;
      endedWithSpace = /^\s+$/.test(token);
      if (endedWithSpace) {
        frag.append(' ');
        glue = false;
      } else if (glue) {
        prev.append(content(token));
        glue = false;
      } else {
        const outer = document.createElement('span');
        outer.className = 'word';
        outer.setAttribute('aria-hidden', 'true');
        prev = document.createElement('span');
        prev.className = 'word-inner';
        prev.append(content(token));
        outer.append(prev);
        frag.append(outer);
      }
    }
  }
  el.replaceChildren(frag);
  el.dataset.split = 'true';
}

/* ---------- Scroll reveal presets ---------- */

const presets = {
  heading: (el) =>
    animate(el.querySelectorAll('.word-inner'), {
      translateY: ['110%', '0%'],
      duration: 1100,
      delay: stagger(55),
      ease: 'outExpo',
    }),
  fade: (el) =>
    animate(el, { opacity: [0, 1], translateY: [24, 0], duration: 900, ease: 'outCubic' }),
  stagger: (el) =>
    animate(el.querySelectorAll('[data-reveal-item]'), {
      opacity: [0, 1],
      translateY: [20, 0],
      duration: 850,
      delay: stagger(90),
      ease: 'outCubic',
    }),
  line: (el) => animate(el, { scaleX: [0, 1], duration: 1400, ease: 'inOutExpo' }),
  unit: (el) => {
    const tl = createTimeline({ defaults: { ease: 'outCubic' } });
    tl.add(el.querySelector('.unit-node'), { scale: [0, 1], duration: 600, ease: 'outBack(2)' })
      .add(el.querySelector('.unit-heading'), { opacity: [0, 1], translateX: [-18, 0], duration: 800 }, '-=450')
      .add(el.querySelector('.unit-panel'), { opacity: [0, 1], duration: 700 }, '-=500');
    return tl;
  },
};

/**
 * Observes every [data-reveal] element once; each plays its preset the first
 * time it enters the viewport and is then unobserved.
 */
export function initReveals(root = document) {
  if (reducedMotion.matches) return () => {};
  const els = [...root.querySelectorAll('[data-reveal]')];
  els.filter((el) => el.dataset.reveal === 'heading').forEach(splitWords);

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        const preset = presets[entry.target.dataset.reveal];
        if (preset) track(preset(entry.target));
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/* ---------- Hero ---------- */

export function initHero(hero) {
  if (!hero || reducedMotion.matches) return () => {};

  const line = hero.querySelector('.ecg-line');
  const dot = hero.querySelector('.ecg-dot');
  const [drawable] = svg.createDrawable(line);
  const loops = [];

  const tl = track(createTimeline({ defaults: { ease: 'outExpo', duration: 1100 } }));
  tl.add(hero.querySelectorAll('[data-hero="pre"]'), {
    opacity: [0, 1],
    translateY: [12, 0],
    delay: stagger(90),
    duration: 800,
    ease: 'outCubic',
  }, 100)
    .add(hero.querySelectorAll('[data-hero="name"]'), { translateY: ['105%', '0%'], delay: stagger(120), duration: 1300 }, 250)
    .add(hero.querySelectorAll('[data-hero="headline"]'), { translateY: ['105%', '0%'], delay: stagger(110) }, 700)
    .add(hero.querySelectorAll('[data-hero="intro"]'), {
      opacity: [0, 1],
      translateY: [16, 0],
      delay: stagger(90),
      duration: 900,
      ease: 'outCubic',
    }, 950)
    .add(hero.querySelector('.portrait-frame'), {
      clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'],
      duration: 1400,
      ease: 'inOutExpo',
    }, 300)
    .add(hero.querySelector('.portrait-frame img'), { scale: [1.18, 1], duration: 1900 }, 300)
    .add(hero.querySelectorAll('.tick'), { opacity: [0, 1], scale: [0.4, 1], delay: stagger(70), duration: 600 }, 1200)
    .add(hero.querySelector('.portrait figcaption'), { opacity: [0, 1], translateY: [10, 0], duration: 800 }, 1300)
    .add(hero.querySelector('.portrait-cross'), { opacity: [0, 1], scale: [0.85, 1], rotate: [-8, 0], duration: 1600 }, 500)
    .add(drawable, { draw: ['0 0', '0 1'], duration: 2400, ease: 'inOutSine' }, 600);

  tl.then(() => {
    // Gentle breathing on the decorative cross, and a pulse travelling the ECG line.
    loops.push(
      track(animate(hero.querySelectorAll('[data-float]'), {
        translateY: [-8, 8],
        rotate: [-2, 2],
        duration: 5200,
        loop: true,
        alternate: true,
        ease: 'inOutSine',
      })),
      track(animate(dot, {
        ...svg.createMotionPath(line),
        opacity: [0, 1, 1, 0],
        duration: 6000,
        loopDelay: 1800,
        loop: true,
        ease: 'linear',
      })),
    );
  });

  // Pause ambient loops while the hero is off screen.
  const io = new IntersectionObserver(([entry]) => {
    loops.forEach((a) => (entry.isIntersecting ? a.play() : a.pause()));
  });
  io.observe(hero);

  return () => io.disconnect();
}

/* ---------- Small shared helpers ---------- */

export function tween(target, params) {
  return track(animate(target, params));
}

export function revertAll() {
  tracked.forEach((a) => a.revert());
  tracked.clear();
}
