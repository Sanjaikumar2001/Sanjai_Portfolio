// import { CommonModule } from '@angular/common';
// import { Component } from '@angular/core';
// import { RouterModule } from '@angular/router';

// @Component({
//   selector: 'app-home',
//   imports: [CommonModule, RouterModule],
//   templateUrl: './home.component.html',
//   styleUrl: './home.component.css'
// })
// export class HomeComponent {

// }

import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, AfterViewInit, ElementRef, Renderer2, Inject, PLATFORM_ID } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit {

  // Inject PLATFORM_ID to determine if the code is running on the server or in a browser.
  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngAfterViewInit(): void {
    // FIX: Only run DOM-related code if we are in a browser environment
    if (isPlatformBrowser(this.platformId)) {
      this.initializeScrollAnimations();
      this.initialize3dCardTilt();
    }
  }

  /**
   * Sets up an IntersectionObserver to add a 'visible' class
   * to elements as they scroll into view.
   */
  private initializeScrollAnimations(): void {
    const scrollElements = this.el.nativeElement.querySelectorAll('.fade-in-on-scroll');

    if (!scrollElements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.renderer.addClass(entry.target, 'visible');
          // Optional: stop observing the element once it's visible
          // observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1 // Trigger when 10% of the element is visible
    });

    scrollElements.forEach((el: Element) => {
      observer.observe(el);
    });
  }

  /**
   * Adds mouse move and leave event listeners to skill cards
   * to create a 3D tilt effect.
   */
  private initialize3dCardTilt(): void {
    const cards = this.el.nativeElement.querySelectorAll('.skill-card');

    cards.forEach((card: HTMLElement) => {
      card.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8; // Max rotation 8 degrees
        const rotateY = ((x - centerX) / centerX) * 8;  // Max rotation 8 degrees

        this.renderer.setStyle(card, 'transition', 'transform 0.05s linear');
        this.renderer.setStyle(card, 'transform', `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
      });

      card.addEventListener('mouseleave', () => {
        this.renderer.setStyle(card, 'transition', 'transform 0.5s ease');
        this.renderer.setStyle(card, 'transform', 'rotateX(0) rotateY(0)');
      });
    });
  }

  /**
   * Copies the provided text to the user's clipboard and gives visual feedback.
   * @param textToCopy The string to be copied.
   * @param buttonElement The button element that was clicked.
   */
  copyToClipboard(textToCopy: string, buttonElement: HTMLButtonElement): void {
    // This function also relies on browser APIs (navigator.clipboard)
    // so it's good practice to ensure it's only called from the browser.
    // The (click) event in the template already ensures this.
    navigator.clipboard.writeText(textToCopy).then(() => {
      const originalIcon = buttonElement.innerHTML;
      buttonElement.innerHTML = '<i class="fas fa-check"></i>';
      buttonElement.title = "Copied!";

      setTimeout(() => {
        buttonElement.innerHTML = originalIcon;
        buttonElement.title = textToCopy.includes('@') ? 'Copy Email' : 'Copy Phone';
      }, 2000); // Revert back after 2 seconds
    }).catch(err => {
      console.error('Failed to copy text: ', err);
    });
  }
}