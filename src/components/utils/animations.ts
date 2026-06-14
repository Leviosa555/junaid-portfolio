import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animate text with character-by-character reveal using SplitType
 */
export function textRevealAnimation(
  element: HTMLElement | string,
  options: {
    duration?: number;
    stagger?: number;
    delay?: number;
    ease?: string;
    trigger?: HTMLElement | string;
    start?: string;
  } = {}
) {
  const {
    duration = 0.8,
    stagger = 0.05,
    delay = 0,
    ease = 'power2.out',
    trigger,
    start = 'top 80%',
  } = options;

  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;

  const splitText = new SplitType(el, { types: 'chars' });

  const tl = gsap.timeline({
    scrollTrigger: trigger ? {
      trigger: typeof trigger === 'string' ? document.querySelector(trigger) : trigger,
      start,
      markers: false,
    } : undefined,
  });

  tl.from(
    splitText.chars,
    {
      opacity: 0,
      y: 10,
      rotationZ: -10,
      duration,
      stagger,
      ease,
    },
    delay
  );

  return tl;
}

/**
 * Fade in element on scroll
 */
export function fadeInOnScroll(
  element: HTMLElement | string,
  options: {
    duration?: number;
    delay?: number;
    ease?: string;
    start?: string;
  } = {}
) {
  const { duration = 0.6, delay = 0, ease = 'power2.out', start = 'top 80%' } = options;
  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;

  gsap.from(el, {
    opacity: 0,
    y: 30,
    duration,
    delay,
    ease,
    scrollTrigger: {
      trigger: el,
      start,
      markers: false,
    },
  });
}

/**
 * Staggered animation for children elements
 */
export function staggeredChildrenAnimation(
  container: HTMLElement | string,
  options: {
    duration?: number;
    stagger?: number;
    delay?: number;
    ease?: string;
    start?: string;
    fromProps?: {
      opacity?: number;
      y?: number;
      scale?: number;
      rotationZ?: number;
    };
  } = {}
) {
  const {
    duration = 0.6,
    stagger = 0.1,
    delay = 0,
    ease = 'power2.out',
    start = 'top 75%',
    fromProps = { opacity: 0, y: 30 },
  } = options;

  const el = typeof container === 'string' ? document.querySelector(container) : container;
  if (!el) return;

  gsap.from(el.children, {
    ...fromProps,
    duration,
    stagger,
    delay,
    ease,
    scrollTrigger: {
      trigger: el,
      start,
      markers: false,
    },
  });
}

/**
 * Parallax scroll effect
 */
export function parallaxScroll(
  element: HTMLElement | string,
  options: {
    speed?: number;
    trigger?: HTMLElement | string;
    start?: string;
  } = {}
) {
  const { speed = 0.5, trigger, start = 'top top' } = options;
  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;

  gsap.to(el, {
    y: `${speed * 100}px`,
    ease: 'none',
    scrollTrigger: {
      trigger: typeof trigger === 'string' ? document.querySelector(trigger) : trigger || el,
      start,
      end: 'bottom top',
      scrub: 1,
      markers: false,
    },
  });
}

/**
 * Hover scale effect
 */
export function hoverScaleEffect(
  element: HTMLElement | string,
  options: {
    scale?: number;
    duration?: number;
    ease?: string;
  } = {}
) {
  const { scale = 1.05, duration = 0.3, ease = 'power2.out' } = options;
  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;

  const el_elem = el as HTMLElement;

  el_elem.addEventListener('mouseenter', () => {
    gsap.to(el_elem, {
      scale,
      duration,
      ease,
    });
  });

  el_elem.addEventListener('mouseleave', () => {
    gsap.to(el_elem, {
      scale: 1,
      duration,
      ease,
    });
  });
}

/**
 * Count up animation (for statistics/numbers)
 */
export function countUpAnimation(
  element: HTMLElement | string,
  options: {
    from?: number;
    to: number;
    duration?: number;
    suffix?: string;
    decimals?: number;
    start?: string;
  }
) {
  const { from = 0, to, duration = 2, suffix = '', decimals = 0, start = 'top 80%' } = options;
  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;

  const obj = { value: from };

  gsap.to(obj, {
    value: to,
    duration,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: el,
      start,
      markers: false,
    },
    onUpdate: () => {
      const formattedValue = obj.value.toFixed(decimals);
      el.textContent = formattedValue + suffix;
    },
  });
}

/**
 * Underline animation on hover
 */
export function underlineHoverEffect(
  element: HTMLElement | string,
  options: {
    color?: string;
    duration?: number;
  } = {}
) {
  const { color = '#ff4444', duration = 0.4 } = options;
  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;

  const el_elem = el as HTMLElement;

  // Create pseudo-element for underline if not exists
  if (!el_elem.style.position) {
    el_elem.style.position = 'relative';
  }

  el_elem.addEventListener('mouseenter', () => {
    gsap.to(el_elem, {
      '--underline-width': '100%' as any,
      duration,
      ease: 'power2.out',
    });
  });

  el_elem.addEventListener('mouseleave', () => {
    gsap.to(el_elem, {
      '--underline-width': '0%' as any,
      duration,
      ease: 'power2.out',
    });
  });
}

/**
 * Refresh ScrollTrigger (use after dynamic content changes)
 */
export function refreshScrollTrigger() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  ScrollTrigger.refresh();
}

/**
 * Create a staggered line animation (useful for dividers/accents)
 */
export function lineStaggerAnimation(
  elements: HTMLElement[] | string,
  options: {
    duration?: number;
    stagger?: number;
    ease?: string;
    start?: string;
  } = {}
) {
  const { duration = 0.8, stagger = 0.1, ease = 'power2.out', start = 'top 80%' } = options;

  const els = typeof elements === 'string' ? Array.from(document.querySelectorAll(elements)) : elements;
  if (!els.length) return;

  gsap.from(els, {
    scaleX: 0,
    transformOrigin: 'left',
    duration,
    stagger,
    ease,
    scrollTrigger: {
      trigger: els[0],
      start,
      markers: false,
    },
  });
}
