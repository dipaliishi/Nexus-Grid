import type { Variants, Transition } from 'framer-motion';

// Transitions
export const transitionFast: Transition = { duration: 0.15, ease: 'easeOut' };
export const transitionNormal: Transition = { duration: 0.25, ease: [0.4, 0, 0.2, 1] };
export const transitionSlow: Transition = { duration: 0.5, ease: 'easeOut' };

export const transitionSpring: Transition = { type: 'spring', stiffness: 300, damping: 24 };
export const transitionSmooth: Transition = { type: 'spring', stiffness: 200, damping: 30 };
export const transitionSnappy: Transition = { type: 'spring', stiffness: 400, damping: 20 };

// Animation Presets (Variants)
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: transitionSpring }
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: transitionNormal }
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0, transition: transitionSpring }
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: transitionSpring }
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};
