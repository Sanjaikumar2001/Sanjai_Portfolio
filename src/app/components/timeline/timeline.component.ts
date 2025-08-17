import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-timeline',
  imports: [CommonModule],
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.css'
})
export class TimelineComponent implements AfterViewInit {
   experiences = [
    {
      company: 'Payoda Technologies Pvt Ltd',
      location: 'Coimbatore, India',
      duration: 'October 2022 - Present',
      projects: [
        {
          name: 'AI-Hiring [Frontend]',
          period: 'June 2025 - Present',
          highlights: [
            'Built reusable Angular components for an AI-driven hiring dashboard, boosting component reuse by 40%.',
            'Integrated FormsModule for dynamic form rendering and validation.',
            'Structured app modules using shared components, improving maintainability by 50%.',
            'Set up Angular workspace structure for modular development.'
          ]
        },
        {
          name: 'Limeneal Wheel [Backend]',
          period: 'October 2024 - May 2025',
          highlights: [
            'Led 3 backend devs; mentored them, enhancing dev efficiency by 20%.',
            'Delivered backend modules on schedule for all sprint releases.',
            'Collaborated with cross-functional teams to reduce integration issues.',
            'Refactored backend processes, boosting system performance by 30%.'
          ]
        },
        {
          name: 'FirstGenesis [Backend]',
          period: 'October 2023 - September 2024',
          highlights: [
            'Led end-to-end development in .NET Core Web API, achieving a 25% faster response time for APIs.',
            'Leveraged LINQ for optimized data querying, amplifying data retrieval speed by 35%.',
            'Ensured code quality through SonarQube, reducing code defects by 40%.'
          ]
        },
        {
          name: 'PPL MobileApp [Backend]',
          period: 'November 2023 - February 2024',
          highlights: [
            'Spearheaded migration of 1L+ live data records from SQL to MongoDB, improving scalability by 50%.',
            'Executed smooth and secure data migration using Studio 3T with zero data loss.'
          ]
        },
        {
          name: 'LGT India [Backend]',
          period: 'February 2023 - May 2023',
          highlights: [
            'Reduced downtime by 25% by resolving critical bugs promptly.',
            'Played active role in UAT, resolving 50+ bugs, reducing post-release issues by 15%.'
          ]
        },
      ]
    }
  ];

  visibleItems: Set<number> = new Set();

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const items = document.querySelectorAll('.timeline-item, .self-project-card');
    items.forEach((item, idx) => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        this.visibleItems.add(idx);
      }
    });
  }

  ngAfterViewInit() {
    this.onWindowScroll(); // check visibility on load
  }
}
