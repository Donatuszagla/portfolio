import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillGroup {
  category: string;
  items: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="section alt-bg">
      <div class="container">
        <div class="section-header">
          <span class="section-label">02 / Skills</span>
          <h2>Technical Skills</h2>
          <div class="section-line"></div>
        </div>

        <div class="skills-grid">
          <div class="skill-group card" *ngFor="let group of skillGroups">
            <div class="skill-group-header">
              <span class="skill-icon">{{ group.icon }}</span>
              <h3>{{ group.category }}</h3>
            </div>
            <div class="skill-tags">
              <span class="tag" *ngFor="let item of group.items">{{ item }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  skillGroups = [
    {
      icon: '{ }',
      category: 'Programming Languages',
      items: ['Python', 'JavaScript', 'TypeScript']
    },
    {
      icon: '▲',
      category: 'Frontend Frameworks',
      items: ['Angular', 'React', 'React Native', 'HTML', 'CSS']
    },
    {
      icon: '⬡',
      category: 'Backend Frameworks',
      items: ['FastAPI', 'Node.js', 'GraphQL', 'REST APIs']
    },
    {
      icon: '◎',
      category: 'Testing & QA',
      items: ['PyTest', 'Unit Testing', 'API Testing']
    },
    {
      icon: '⌥',
      category: 'Tools & Workflow',
      items: ['Git', 'GitHub', 'VS Code', 'Agile/Scrum', 'MS Office Suite']
    },
    {
      icon: '✦',
      category: 'Integrations',
      items: ['Plant.id API', 'HuggingFace API', 'REST', 'GraphQL']
    }
  ];
}
