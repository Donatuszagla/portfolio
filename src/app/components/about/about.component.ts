import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">01 / About</span>
          <h2>Who I Am</h2>
          <div class="section-line"></div>
        </div>

        <div class="about-grid">
          <div class="about-text">
            <p class="about-lead">
              Results-oriented Computer Science undergraduate (Level 400) at KNUST,
              with practical experience building scalable backend systems and modern
              frontend applications.
            </p>
            <p>
              I specialize in backend development using <strong>FastAPI</strong> and
              frontend engineering with <strong>React</strong> and <strong>Angular</strong>.
              I'm passionate about writing clean, testable code and collaborating in Agile environments
              to deliver production-grade software solutions.
            </p>
            <p>
              Beyond coding, I contribute to my community through youth leadership, private tutoring,
              and volunteerism — values I bring into my professional work.
            </p>
          </div>

          <div class="about-details">
            <div class="detail-card">
              <div class="detail-item" *ngFor="let item of details">
                <span class="detail-label">{{ item.label }}</span>
                <span class="detail-value">{{ item.value }}</span>
              </div>
            </div>

            <div class="education-block">
              <h3>Education</h3>
              <div class="edu-item" *ngFor="let edu of education">
                <div class="edu-degree">{{ edu.degree }}</div>
                <div class="edu-school">{{ edu.school }}</div>
                <div class="edu-period">{{ edu.period }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  details = [
    { label: 'Location', value: 'Kumasi, Ghana' },
    { label: 'Degree', value: 'BSc. Computer Science' },
    { label: 'University', value: 'KNUST' },
    { label: 'Expected', value: 'September 2026' },
    { label: 'Email', value: 'donatuszagla@gmail.com' },
    { label: 'Status', value: 'Open to opportunities' }
  ];

  education = [
    {
      degree: 'BSc. Computer Science',
      school: 'Kwame Nkrumah University of Science and Technology (KNUST), Kumasi',
      period: 'Expected September 2026'
    },
    {
      degree: 'W.A.S.S.C.E (General Science)',
      school: 'Nandom Senior High School, Nandom, Ghana',
      period: 'September 2019 – September 2022'
    }
  ];
}
