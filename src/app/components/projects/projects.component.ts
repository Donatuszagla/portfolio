import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  highlight?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="section alt-bg">
      <div class="container">
        <div class="section-header">
          <span class="section-label">04 / Projects</span>
          <h2>Featured Projects</h2>
          <div class="section-line"></div>
        </div>

        <div class="projects-grid">
          <div class="project-card card" *ngFor="let project of projects; let i = index">
            <div class="project-index">{{ ('0' + (i + 1)).slice(-2) }}</div>
            <div class="project-body">
              <div class="project-header">
                <h3>{{ project.title }}</h3>
                <p class="project-subtitle">{{ project.subtitle }}</p>
              </div>
              <p class="project-desc">{{ project.description }}</p>
              <div *ngIf="project.highlight" class="project-highlight">
                {{ project.highlight }}
              </div>
              <div class="project-stack">
                <span class="tag" *ngFor="let tech of project.stack">{{ tech }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'CropCare',
      subtitle: 'Crop Disease Detection Mobile App',
      description:
        'A mobile application that detects crop diseases and recommends treatments to farmers. Integrates AI-powered APIs for accurate diagnosis and chat assistance.',
      stack: ['React Native', 'Node.js', 'Plant.id API', 'HuggingFace API'],
      highlight: 'AI-powered plant disease diagnosis'
    },
    {
      title: 'Paradise City of Faith Website',
      subtitle: 'Church Web Platform',
      description:
        'A fully functional church website built with Angular for the frontend, with planned Node.js backend. Currently in active development.',
      stack: ['Angular', 'TypeScript', 'Node.js (planned)'],
      highlight: 'Currently in development'
    },
    {
      title: 'Handyman',
      subtitle: 'Artisan Service Platform',
      description:
        'A platform connecting artisans with clients seeking skilled workers. Contributed as frontend developer in a 10-member team, building responsive interfaces.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      highlight: 'Team project — 10 members'
    },
    {
      title: 'Network Simulation Game',
      subtitle: 'Educational Networking Tool',
      description:
        'A React-based network simulation game developed during internship at Amalitech. Designed to help users understand networking concepts interactively.',
      stack: ['React', 'JavaScript', 'GitHub'],
    }
  ];
}
