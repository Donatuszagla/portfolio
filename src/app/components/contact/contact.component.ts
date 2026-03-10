import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="contact" class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">05 / Contact</span>
          <h2>Get In Touch</h2>
          <div class="section-line"></div>
        </div>

        <div class="contact-layout">
          <div class="contact-intro">
            <p class="contact-lead">
              I'm currently open to new opportunities, collaborations, and interesting projects.
              Whether you have a question or just want to say hello — my inbox is always open.
            </p>
            <a href="mailto:donatuszagla@gmail.com" class="btn btn-primary email-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              Send Me an Email
            </a>
          </div>

          <div class="contact-details">
            <div class="contact-card card" *ngFor="let item of contactInfo">
              <div class="contact-card-icon" [innerHTML]="item.icon"></div>
              <div class="contact-card-body">
                <div class="contact-card-label">{{ item.label }}</div>
                <a [href]="item.href" class="contact-card-value">{{ item.value }}</a>
              </div>
            </div>
          </div>
        </div>

        <!-- Referees -->
        <div class="referees-section">
          <h3 class="referees-title">References</h3>
          <div class="referees-grid">
            <div class="referee-card card" *ngFor="let ref of referees">
              <div class="referee-name">{{ ref.name }}</div>
              <div class="referee-title">{{ ref.title }}</div>
              <div class="referee-org">{{ ref.org }}</div>
              <div class="referee-contacts">
                <a [href]="'tel:' + ref.phone" class="referee-contact">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16z"/>
                  </svg>
                  {{ ref.phone }}
                </a>
                <a [href]="'mailto:' + ref.email" class="referee-contact">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                  {{ ref.email }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  contactInfo = [
    {
      label: 'Email',
      value: 'donatuszagla@gmail.com',
      href: 'mailto:donatuszagla@gmail.com',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>'
    },
    {
      label: 'Phone',
      value: '+233 556 441 595',
      href: 'tel:+233556441595',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16z"/></svg>'
    },
    {
      label: 'Location',
      value: 'Kumasi, Ghana',
      href: '#',
      icon: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>'
    }
  ];

  referees = [
    {
      name: 'Dr. Rose-Mary Owusuaa Mensah Gyening',
      title: 'Lecturer, Department of Computer Science',
      org: 'KNUST',
      phone: '+233 503 332 854',
      email: 'mensahowusuaa@gmail.com'
    },
    {
      name: 'Dr. Emmanuel Ahene',
      title: 'Lecturer, Department of Computer Science',
      org: 'KNUST',
      phone: '+233 203 434 503',
      email: 'eahene@knust.edu.gh'
    }
  ];
}
