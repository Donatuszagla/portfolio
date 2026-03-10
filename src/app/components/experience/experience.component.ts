import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  points: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">03 / Experience</span>
          <h2>Work Experience</h2>
          <div class="section-line"></div>
        </div>

        <div class="timeline">
          <div class="timeline-item" *ngFor="let exp of experiences; let i = index">
            <div class="timeline-marker">
              <div class="marker-dot" [class.current]="exp.current"></div>
              <div class="marker-line" *ngIf="i < experiences.length - 1"></div>
            </div>

            <div class="timeline-content card">
              <div class="exp-header">
                <div class="exp-meta">
                  <h3 class="exp-role">{{ exp.role }}</h3>
                  <p class="exp-company">
                    {{ exp.company }}
                    <span class="exp-location">— {{ exp.location }}</span>
                  </p>
                </div>
                <div class="exp-period">
                  <span class="period-badge" [class.current]="exp.current">
                    {{ exp.current ? 'Current' : '' }}
                  </span>
                  <span class="period-text">{{ exp.period }}</span>
                </div>
              </div>

              <ul class="exp-points">
                <li *ngFor="let point of exp.points">{{ point }}</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Volunteering -->
        <div class="extra-section">
          <h3 class="extra-title">Volunteering &amp; Community</h3>
          <div class="extra-grid">
            <div class="extra-card card" *ngFor="let item of extras">
              <div class="extra-card-title">{{ item.role }}</div>
              <div class="extra-card-org">{{ item.org }}</div>
              <div class="extra-card-period">{{ item.period }}</div>
              <p class="extra-card-desc">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      role: 'Junior Backend Developer',
      company: 'Pizzaman',
      location: 'Kumasi',
      period: 'December 2025 – Present',
      current: true,
      points: [
        'Maintain and extend existing FastAPI-based APIs for legacy systems.',
        'Contribute to the development of new systems (e.g., KEKS) by building GraphQL endpoints.',
        'Write and maintain automated tests using PyTest to ensure API reliability.',
        'Collaborate with team members to debug issues and improve system performance.'
      ]
    },
    {
      role: 'Software Development Intern',
      company: 'Amalitech',
      location: 'Kumasi',
      period: 'September 2025 – December 2025',
      current: false,
      points: [
        'Collaborated in a team to develop a Network Simulation Game using React for the frontend.',
        'Used GitHub for version control and followed company-standard development workflows.',
        'Participated in daily stand-ups and scrum meetings, providing progress updates and feedback.'
      ]
    }
  ];

  extras = [
    {
      role: 'Youth Organizer',
      org: 'Tantuo Community',
      period: 'January 2020 – Present',
      desc: 'Lead and mentor youth in leadership development, advocacy, and organizational skills.'
    },
    {
      role: 'Private Tutor',
      org: 'Kumasi',
      period: 'January 2026 – Present',
      desc: 'Teaching computing to wards of KNUST lecturers during vacation periods.'
    },
    {
      role: 'Volunteer Teacher',
      org: 'Tantuo Basic School',
      period: 'November – December 2024',
      desc: 'Taught Mathematics, English Language, Integrated Science, and Social Studies to BECE candidates.'
    }
  ];
}
