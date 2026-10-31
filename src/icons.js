// Hand-drawn line icons on a 24px grid, 1.5 stroke. Inherit color via currentColor.

const paths = {
  cross: '<path d="M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z"/>',
  clipboard:
    '<rect x="5" y="4.5" width="14" height="16" rx="1.5"/><path d="M9 4.5V3h6v1.5"/><path d="M12 9.5v6M9 12.5h6"/>',
  pupil:
    '<path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r=".6" fill="currentColor"/>',
  ecg: '<path d="M2 13h4.5l1.5-3 2.5 8 3-14 2.5 9H22"/>',
  family:
    '<circle cx="9" cy="6.5" r="2.5"/><path d="M4.5 20v-4.5A4.5 4.5 0 0 1 13.5 15.5V20"/><circle cx="17" cy="11" r="1.8"/><path d="M14.5 20v-2.5a2.5 2.5 0 0 1 5 0V20"/>',
  newborn:
    '<path d="M4 13a8 8 0 0 0 16 0"/><circle cx="12" cy="9" r="3"/><path d="M8.5 16.5c1 .8 2.2 1.2 3.5 1.2s2.5-.4 3.5-1.2"/>',
  lamp: '<path d="M5 13a7 7 0 0 1 14 0z"/><path d="M12 6V3"/><path d="M8 17l-1 3M12 17v3.5M16 17l1 3"/>',
  dialogue:
    '<path d="M3.5 5.5h11v7h-6l-3 2.5v-2.5h-2z"/><path d="M17.5 9h3v7.5h-1.5V19l-3-2.5H11v-2"/>',
  home: '<path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M12 17.5s-3-1.8-3-3.6a1.5 1.5 0 0 1 3-.4 1.5 1.5 0 0 1 3 .4c0 1.8-3 3.6-3 3.6z"/>',
  stethoscope:
    '<path d="M6 3.5v5a4 4 0 0 0 8 0v-5"/><path d="M10 12.5v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="10.5" r="2"/>',
  syringe:
    '<path d="m14 4 6 6"/><path d="m17 7-9.5 9.5-3-3L14 4"/><path d="m7.5 16.5-3.5 3.5"/><path d="M10 11l1.5 1.5M12 9l1.5 1.5"/>',
  arrowDown: '<path d="M12 4v16M6 14l6 6 6-6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 6.5 8.5 7 8.5-7"/>',
  phone:
    '<path d="M5 4h3.5l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2 4.5 1.5V19a1.5 1.5 0 0 1-1.5 1.5A16.5 16.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4z"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="1.5"/><path d="M15.5 8.5V5.5a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 5.5V14A1.5 1.5 0 0 0 6 15.5h2.5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
};

export function icon(name, className = 'icon') {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]}</svg>`;
}
