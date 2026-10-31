import { contact, profile } from '../content.js';
import { icon } from '../icons.js';

export function Contact() {
  return `
    <section class="section contact" id="contact" aria-labelledby="contact-title">
      <div class="container">
        <div class="section-meta" data-reveal="fade">
          <span class="section-index">07</span>
          ${icon('cross', 'section-cross')}
          <span class="section-label">Contact</span>
        </div>
        <h2 class="contact-title" id="contact-title" data-reveal="heading">${contact.heading}</h2>
        <p class="contact-message" data-reveal="fade">${contact.message}</p>

        <ul class="contact-list" data-reveal="stagger">
          <li data-reveal-item>
            <span class="contact-kind">${icon('mail')}Email</span>
            <a class="contact-value" href="mailto:${profile.email}">${profile.email}</a>
            <button class="copy-btn" type="button" data-copy="${profile.email}">
              ${icon('copy', 'icon copy-icon')}${icon('check', 'icon check-icon')}<span class="copy-label">Copy</span>
            </button>
          </li>
          <li data-reveal-item>
            <span class="contact-kind">${icon('phone')}Phone</span>
            <a class="contact-value" href="${profile.phoneHref}">${profile.phone}</a>
          </li>
          <li data-reveal-item>
            <span class="contact-kind">${icon('pin')}Location</span>
            <span class="contact-value">${profile.location}</span>
          </li>
        </ul>
      </div>
    </section>`;
}

export function Footer() {
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <p>© ${new Date().getFullYear()} ${profile.name}</p>
        <p class="mono">Student nurse portfolio · ${profile.location}</p>
        <a href="#top" class="to-top">Back to top ${icon('arrowUpRight', 'icon to-top-icon')}</a>
      </div>
    </footer>`;
}
