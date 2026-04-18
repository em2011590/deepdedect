/**
 * Optimized animation configurations using Framer Motion
 * Provides consistent, performant animations across the app
 */

export const ANIMATION_PRESETS = {
  // Page transitions
  pageEnter: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
    transition: { duration: 0.4 },
  },

  // Fade animations
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.3 },
  },

  fadeOut: {
    initial: { opacity: 1 },
    animate: { opacity: 0 },
    transition: { duration: 0.3 },
  },

  // Slide animations
  slideInLeft: {
    initial: { opacity: 0, x: -40 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.4 },
  },

  slideInRight: {
    initial: { opacity: 0, x: 40 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.4 },
  },

  slideInUp: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 },
  },

  slideInDown: {
    initial: { opacity: 0, y: -40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 },
  },

  // Scale animations
  scaleIn: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.3 },
  },

  scaleUp: {
    initial: { scale: 1 },
    whileHover: { scale: 1.05 },
    transition: { duration: 0.2 },
  },

  // Hover effects
  hoverLift: {
    whileHover: { y: -4, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' },
    transition: { duration: 0.2 },
  },

  hoverGlow: {
    whileHover: { boxShadow: '0 0 30px rgba(59, 130, 246, 0.5)' },
    transition: { duration: 0.2 },
  },

  // Pulse animations
  pulse: {
    animate: { scale: [1, 1.05, 1] },
    transition: { duration: 2, repeat: Infinity },
  },

  // Shimmer/loading animation
  shimmer: {
    initial: { backgroundPosition: '200% center' },
    animate: { backgroundPosition: '-200% center' },
    transition: { duration: 2, repeat: Infinity },
  },

  // Rotate animations
  spin: {
    animate: { rotate: 360 },
    transition: { duration: 2, repeat: Infinity },
  },

  rotateSlow: {
    animate: { rotate: 360 },
    transition: { duration: 4, repeat: Infinity },
  },

  // Bounce animations
  bounce: {
    animate: { y: [0, -10, 0] },
    transition: { duration: 1, repeat: Infinity },
  },

  // Progress bar animation
  progressBar: {
    initial: { scaleX: 0, scaleY: 1 },
    animate: { scaleX: 1, scaleY: 1 },
    transition: { duration: 0.6 },
  },

  // Success checkmark
  successCheck: {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.4 },
  },

  // Error shake
  shake: {
    animate: { x: [-10, 10, -10, 10, 0] },
    transition: { duration: 0.4 },
  },

  // Result card animations
  resultCardEnter: {
    initial: { opacity: 0, scale: 0.95, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    transition: { duration: 0.5 },
  },

  // Stagger animations for lists
  staggerContainer: {
    initial: 'hidden',
    animate: 'visible',
    variants: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: 0.2,
        },
      },
    },
  },

  staggerChild: {
    variants: {
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4 },
      },
    },
  },

  // Button animations
  buttonTap: {
    whileTap: { scale: 0.95 },
    transition: { duration: 0.1 },
  },

  buttonHover: {
    whileHover: { scale: 1.02, backgroundColor: 'rgba(59, 130, 246, 0.9)' },
    transition: { duration: 0.2 },
  },

  // Modal animations
  modalOverlay: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.2 },
  },

  modalContent: {
    initial: { opacity: 0, scale: 0.9, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.9, y: 20 },
    transition: { duration: 0.3 },
  },

  // Gradient animation
  gradientShift: {
    animate: {
      backgroundPosition: ['0% center', '100% center', '0% center'],
    },
    transition: {
      duration: 5,
      repeat: Infinity,
    },
  },

  // Floating animation
  float: {
    animate: { y: [0, -20, 0] },
    transition: { duration: 4, repeat: Infinity },
  },
}

/**
 * Get staggered animation configuration for list items
 */
export function getStaggerAnimations(itemCount: number, baseDelay = 0.1) {
  return {
    container: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: baseDelay,
          delayChildren: 0.1,
        },
      },
    },
    item: {
      hidden: { opacity: 0, y: 20 },
      visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
          delay: i * baseDelay,
          duration: 0.4,
        },
      }),
    },
  }
}

/**
 * Get scroll-triggered animation configuration (using Framer Motion)
 */
export function getScrollAnimation(threshold = 0.2) {
  return {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: threshold },
    transition: { duration: 0.6 },
  }
}

/**
 * Get parallax scroll configuration
 */
export function getParallaxConfig(offset = 50) {
  return {
    initial: { y: 0 },
    whileInView: { y: [-offset, offset] },
    viewport: { once: false, amount: 'all' },
    transition: { duration: 0.5 },
  }
}
