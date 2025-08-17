// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-about',
//   imports: [CommonModule],
//   templateUrl: './about.component.html',
//   styleUrl: './about.component.css'
// })
// export class AboutComponent {

// }
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, AfterViewInit, ElementRef, Renderer2, Inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements AfterViewInit {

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

  /** Fade-in on scroll */
  private initializeScrollAnimations(): void {
    const scrollElements = this.el.nativeElement.querySelectorAll('.fade-in-on-scroll');

    if (!scrollElements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.renderer.addClass(entry.target, 'visible');
        }
      });
    }, {
      threshold: 0.1
    });

    scrollElements.forEach((el: Element) => {
      observer.observe(el);
    });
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
