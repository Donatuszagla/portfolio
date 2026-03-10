import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container footer-inner">
        <div class="footer-left">
          <span class="footer-logo">DZ<span class="dot">.</span></span>
          <p>Donatus Zagla &mdash; Software Developer</p>
        </div>
        <div class="footer-right">
          <p class="footer-copy">
            &copy; {{ year }} Donatus Zagla.
          </p>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      border-top: 1px solid var(--border-color);
      background: var(--bg-secondary);
      padding: 2rem 0;
    }

    .footer-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .footer-left {
      display: flex;
      align-items: center;
      gap: 1rem;

      p {
        font-size: 0.85rem;
        color: var(--text-muted);
        margin: 0;
      }
    }

    .footer-logo {
      font-family: 'IBM Plex Mono', monospace;
      font-size: 1rem;
      font-weight: 500;
      color: var(--text-primary);

      .dot { color: var(--accent-red); }
    }

    .footer-copy {
      font-size: 0.8rem;
      color: var(--text-muted);
      font-family: 'IBM Plex Mono', monospace;
      margin: 0;
    }
  `]
})
export class FooterComponent {
  year = new Date().getFullYear();
}
