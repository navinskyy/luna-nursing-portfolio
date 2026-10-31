import { stagger } from 'animejs';
import { reducedMotion, tween } from './motion.js';

/**
 * Wires up all interactive behaviour. Returns a teardown function that removes
 * every listener and observer registered here.
 */
export function initInteractions() {
  const cleanups = [];
  const on = (target, type, handler, options) => {
    target.addEventListener(type, handler, options);
    cleanups.push(() => target.removeEventListener(type, handler, options));
  };

  const navRoot = document.querySelector('[data-nav-root]');
  const navLinks = document.getElementById('nav-links');
  const toggle = navRoot.querySelector('.nav-toggle');
  const indicator = navRoot.querySelector('.nav-indicator');
  const links = [...navRoot.querySelectorAll('[data-nav]')];
  const progressBar = document.querySelector('.progress-bar');
  const timeline = document.querySelector('[data-timeline]');
  const fill = timeline?.querySelector('.timeline-fill');
  const units = timeline ? [...timeline.querySelectorAll('[data-unit]')] : [];
  const mobileQuery = window.matchMedia('(max-width: 899px)');

  /* ---------- Scroll-linked: progress bar, nav state, timeline fill ---------- */

  let ticking = false;
  function onScrollFrame() {
    ticking = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const y = window.scrollY;
    progressBar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    navRoot.classList.toggle('is-scrolled', y > 24);

    if (timeline) {
      const mark = window.innerHeight * 0.6;
      const rect = timeline.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (mark - rect.top) / rect.height));
      const passed = units.map((u) => u.getBoundingClientRect().top + 28 < mark);
      fill.style.transform = `scaleY(${p})`;
      units.forEach((u, i) => u.classList.toggle('is-passed', passed[i]));
    }
  }
  const requestFrame = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScrollFrame);
    }
  };
  on(window, 'scroll', requestFrame, { passive: true });
  on(window, 'resize', requestFrame);
  onScrollFrame();

  /* ---------- Active section + sliding indicator ---------- */

  let activeId = null;
  function moveIndicator(animate = true) {
    const link = links.find((l) => l.dataset.nav === activeId);
    if (mobileQuery.matches || !link) {
      indicator.style.opacity = '0';
      return;
    }
    const params = { x: link.offsetLeft, width: link.offsetWidth, opacity: 1 };
    if (animate && !reducedMotion.matches) {
      tween(indicator, { ...params, duration: 650, ease: 'outExpo' });
    } else {
      indicator.style.transform = `translateX(${params.x}px)`;
      indicator.style.width = `${params.width}px`;
      indicator.style.opacity = '1';
    }
  }
  function setActive(id) {
    if (id === activeId) return;
    activeId = id;
    links.forEach((l) => {
      const match = l.dataset.nav === id;
      l.classList.toggle('is-active', match);
      if (match) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    });
    moveIndicator();
  }

  const sections = ['top', ...links.map((l) => l.dataset.nav)]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const sectionIO = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id === 'top' ? null : entry.target.id);
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => sectionIO.observe(s));
  cleanups.push(() => sectionIO.disconnect());
  on(window, 'resize', () => moveIndicator(false));

  /* ---------- Mobile menu ---------- */

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    navRoot.classList.toggle('menu-open', open);
    if (open && !reducedMotion.matches) {
      tween(navLinks, { opacity: [0, 1], translateY: [-8, 0], duration: 350, ease: 'outCubic' });
      tween(navLinks.querySelectorAll('li'), {
        opacity: [0, 1],
        translateY: [10, 0],
        delay: stagger(45),
        duration: 450,
        ease: 'outCubic',
      });
    }
  }
  on(toggle, 'click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  on(navLinks, 'click', (e) => {
    if (e.target.closest('a') && mobileQuery.matches) setMenu(false);
  });
  on(document, 'keydown', (e) => {
    if (e.key === 'Escape' && navRoot.classList.contains('menu-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  on(document, 'click', (e) => {
    if (navRoot.classList.contains('menu-open') && !navRoot.contains(e.target)) setMenu(false);
  });
  const onBreakpoint = () => {
    setMenu(false);
    navLinks.style.opacity = '';
    navLinks.style.transform = '';
    moveIndicator(false);
  };
  on(mobileQuery, 'change', onBreakpoint);

  /* ---------- Expandable clinical entries ---------- */

  const panelAnims = new WeakMap();
  function setUnit(button, open) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const unit = button.closest('[data-unit]');
    button.setAttribute('aria-expanded', String(open));
    unit.classList.toggle('is-open', open);
    panelAnims.get(panel)?.cancel();

    if (reducedMotion.matches) {
      panel.hidden = !open;
      requestFrame();
      return;
    }
    const startHeight = panel.hidden ? 0 : panel.offsetHeight;
    panel.hidden = false;
    const endHeight = open ? panel.scrollHeight : 0;
    panelAnims.set(
      panel,
      tween(panel, {
        height: [startHeight, endHeight],
        opacity: open ? 1 : 0,
        duration: open ? 560 : 420,
        ease: open ? 'outCubic' : 'inOutCubic',
        onUpdate: requestFrame,
        onComplete: () => {
          panel.style.height = '';
          if (!open) panel.hidden = true;
        },
      }),
    );
  }
  units.forEach((unit) => {
    const button = unit.querySelector('.unit-toggle');
    on(button, 'click', () => setUnit(button, button.getAttribute('aria-expanded') !== 'true'));
  });

  /* ---------- Copy email ---------- */

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    let timer;
    on(btn, 'click', async () => {
      const label = btn.querySelector('.copy-label');
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.classList.add('is-copied');
        label.textContent = 'Copied';
      } catch {
        label.textContent = 'Copy failed';
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.classList.remove('is-copied');
        label.textContent = 'Copy';
      }, 2000);
    });
    cleanups.push(() => clearTimeout(timer));
  });

  return () => cleanups.forEach((fn) => fn());
}
