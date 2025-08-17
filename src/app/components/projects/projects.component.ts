// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-projects',
//   imports: [CommonModule],
//   templateUrl: './projects.component.html',
//   styleUrl: './projects.component.css'
// })
// export class ProjectsComponent {
//   projects = [
//     {
//       name: 'AI-Hiring Dashboard (Frontend)',
//       duration: 'June 2025 - Present',
//       description: 'Developed reusable Angular components and dynamic forms for an AI-driven hiring platform, improving maintainability and user experience.',
//       achievements: [
//         'Increased component reuse by 40%.',
//         'Implemented dynamic form rendering and validation.',
//         'Structured modular Angular workspace for scalability.'
//       ]
//     },
//     {
//       name: 'Limeneal Wheel Backend',
//       duration: 'October 2024 - May 2025',
//       description: 'Led backend development team to deliver robust APIs and optimized codebases following Agile practices.',
//       achievements: [
//         'Mentored 3 developers, boosting team efficiency by 20%.',
//         'Achieved 100% sprint deadline adherence.',
//         'Collaborated cross-functionally to reduce integration issues by 15%.',
//         'Enhanced backend performance by 30% and reduced technical debt by 20%.'
//       ]
//     },
//     {
//       name: 'FirstGenesis Backend',
//       duration: 'October 2023 - September 2024',
//       description: 'Led end-to-end development in .NET Core Web API, optimizing API response time and code quality.',
//       achievements: [
//         'Improved API response time by 25%.',
//         'Leveraged LINQ to boost data retrieval speed by 35%.',
//         'Reduced code defects by 40% using SonarQube.'
//       ]
//     },
//     {
//       name: 'PPL MobileApp Backend Migration',
//       duration: 'November 2023 - February 2024',
//       description: 'Spearheaded migration of over 100k records from SQL Server to MongoDB, ensuring zero data loss and improving scalability.',
//       achievements: [
//         'Executed smooth migration with Studio 3T.',
//         'Enhanced system flexibility and scalability by 50%.'
//       ]
//     },
//     {
//       name: 'LGT India Backend Support',
//       duration: 'February 2023 - May 2023',
//       description: 'Reduced downtime and improved post-release stability through proactive bug fixing and UAT participation.',
//       achievements: [
//         'Reduced downtime by 25% through quick bug resolution.',
//         'Resolved 50+ bugs during UAT, decreasing post-release issues by 15%.'
//       ]
//     },
//     {
//       name: 'CI/CD Pipeline for .NET Core API',
//       duration: 'Project',
//       description: 'Designed and deployed a CI/CD pipeline using GitHub Actions and Azure App Service for automated, zero-touch deployments.',
//       achievements: [
//         'Configured YAML pipeline with build, restore, publish, and deploy stages.',
//         'Integrated secure publish profile authentication.',
//         'Verified live API status via Swagger UI.'
//       ]
//     }
//   ];
// }

import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, AfterViewInit, ElementRef, Renderer2, Inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements AfterViewInit {

  projects = [
    {
      name: 'AI-Hiring Dashboard (Frontend)',
      duration: 'June 2025 - Present',
      description: 'Developed reusable Angular components and dynamic forms for an AI-driven hiring platform, improving maintainability and user experience.',
      achievements: [
        'Increased component reuse by 40%.',
        'Implemented dynamic form rendering and validation.',
        'Structured modular Angular workspace for scalability.'
      ]
    },
    {
      name: 'Limeneal Wheel Backend',
      duration: 'October 2024 - May 2025',
      description: 'Led backend development team to deliver robust APIs and optimized codebases following Agile practices.',
      achievements: [
        'Mentored 3 developers, boosting team efficiency by 20%.',
        'Achieved 100% sprint deadline adherence.',
        'Collaborated cross-functionally to reduce integration issues by 15%.',
        'Enhanced backend performance by 30% and reduced technical debt by 20%.'
      ]
    },
    {
      name: 'FirstGenesis Backend',
      duration: 'October 2023 - September 2024',
      description: 'Led end-to-end development in .NET Core Web API, optimizing API response time and code quality.',
      achievements: [
        'Improved API response time by 25%.',
        'Leveraged LINQ to boost data retrieval speed by 35%.',
        'Reduced code defects by 40% using SonarQube.'
      ]
    },
    {
      name: 'PPL MobileApp Backend Migration',
      duration: 'November 2023 - February 2024',
      description: 'Spearheaded migration of over 100k records from SQL Server to MongoDB, ensuring zero data loss and improving scalability.',
      achievements: [
        'Executed smooth migration with Studio 3T.',
        'Enhanced system flexibility and scalability by 50%.'
      ]
    },
    {
      name: 'LGT India Backend Support',
      duration: 'February 2023 - May 2023',
      description: 'Reduced downtime and improved post-release stability through proactive bug fixing and UAT participation.',
      achievements: [
        'Reduced downtime by 25% through quick bug resolution.',
        'Resolved 50+ bugs during UAT, decreasing post-release issues by 15%.'
      ]
    },
    {
      name: 'CI/CD Pipeline for .NET Core API',
      duration: 'Project',
      description: 'Designed and deployed a CI/CD pipeline using GitHub Actions and Azure App Service for automated, zero-touch deployments.',
      achievements: [
        'Configured YAML pipeline with build, restore, publish, and deploy stages.',
        'Integrated secure publish profile authentication.',
        'Verified live API status via Swagger UI.'
      ]
    }
  ];

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeScrollAnimations();
      this.initialize3dCardTilt();
    }
  }

  /** Fade-in animation */
  private initializeScrollAnimations(): void {
    const scrollElements = this.el.nativeElement.querySelectorAll('.fade-in-on-scroll');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.renderer.addClass(entry.target, 'visible');
        }
      });
    }, { threshold: 0.1 });

    scrollElements.forEach((el: Element) => observer.observe(el));
  }

  /** 3D Tilt Effect */
  private initialize3dCardTilt(): void {
    const cards = this.el.nativeElement.querySelectorAll('.tilt-card');

    cards.forEach((card: HTMLElement) => {
      card.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        this.renderer.setStyle(card, 'transition', 'transform 0.05s linear');
        this.renderer.setStyle(card, 'transform', `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
      });

      card.addEventListener('mouseleave', () => {
        this.renderer.setStyle(card, 'transition', 'transform 0.5s ease');
        this.renderer.setStyle(card, 'transform', 'rotateX(0) rotateY(0)');
      });
    });
  }
}
