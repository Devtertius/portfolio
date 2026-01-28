import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { gsap } from 'gsap';

// Register the plugin
gsap.registerPlugin(ScrollToPlugin);

export const scrollToSection = (target: string | HTMLElement, offsetY: number, duration = 1) => {
  gsap.to(window, {
    scrollTo: {
      y: target,
      offsetY: offsetY, 
    },
    duration,
    ease: "power2.out",
  });
};