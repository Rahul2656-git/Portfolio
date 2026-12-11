import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const GALLERY_EASE = [0.16, 1, 0.3, 1];

/**
 * Masked upward text reveal for display headlines and editorial titles.
 */
export function LineReveal({
  children,
  delay = 0,
  duration = 0.65,
  inView = false,
  className = '',
}) {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{children}</span>;
  }

  const animProps = inView
    ? {
        initial: { y: '108%', opacity: 0.2 },
        whileInView: { y: '0%', opacity: 1 },
        viewport: { once: true, amount: 0.3 },
      }
    : {
        initial: { y: '108%', opacity: 0.2 },
        animate: { y: '0%', opacity: 1 },
      };

  return (
    <span className={`mask-line ${className}`}>
      <motion.span
        style={{ display: 'inline-block' }}
        {...animProps}
        transition={{ duration, delay, ease: GALLERY_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Scroll-triggered horizontal hairline rule animation.
 */
export function RuleReveal({ delay = 0, className = '' }) {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <div className={`editorial-rule ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      className={`editorial-rule ${className}`}
      style={{ transformOrigin: '0% 50%' }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay, ease: GALLERY_EASE }}
      aria-hidden="true"
    />
  );
}

/**
 * Controlled clip-path curtain reveal for poster frames.
 */
export function PosterReveal({ children, delay = 0, className = '' }) {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ clipPath: 'inset(0 0 10% 0)', opacity: 0, y: 18 }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.68, delay, ease: GALLERY_EASE }}
    >
      {children}
    </motion.div>
  );
}
