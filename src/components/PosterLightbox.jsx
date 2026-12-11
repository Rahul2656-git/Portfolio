import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GALLERY_EASE } from './MotionPrimitives';

export function PosterLightbox({
  posters,
  activeIndex,
  categoryBadge,
  onClose,
  onPrev,
  onNext,
}) {
  const prefersReduced = usePrefersReducedMotion();
  const closeRef = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && posters[activeIndex];
  const currentPoster = isOpen ? posters[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && posters.length > 1) {
        onPrev();
      } else if (event.key === 'ArrowRight' && posters.length > 1) {
        onNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, posters.length, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && currentPoster ? (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.18 }}
          onClick={onClose}
        >
          <motion.div
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: GALLERY_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="lightbox-header">
              <div className="lightbox-meta">
                <span className="lightbox-cat">{currentPoster.categoryLabel}</span>
                {categoryBadge ? (
                  <span className="lightbox-badge">{categoryBadge}</span>
                ) : null}
                <h3 id="lightbox-title" className="lightbox-title">
                  {currentPoster.title}
                </h3>
              </div>

              <div className="lightbox-header-actions">
                <span className="lightbox-counter">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(posters.length).padStart(2, '0')}
                </span>

                <button
                  ref={closeRef}
                  type="button"
                  className="lightbox-close-btn"
                  onClick={onClose}
                  aria-label="Close poster preview"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </header>

            <div className="lightbox-stage">
              {posters.length > 1 ? (
                <button
                  type="button"
                  className="lightbox-nav-btn lightbox-prev"
                  onClick={onPrev}
                  aria-label="Previous poster"
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
              ) : null}

              <AnimatePresence mode="wait">
                <motion.figure
                  key={currentPoster.id}
                  className="lightbox-figure"
                  initial={prefersReduced ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -12 }}
                  transition={{ duration: prefersReduced ? 0 : 0.2, ease: GALLERY_EASE }}
                >
                  <img
                    src={currentPoster.src}
                    alt={currentPoster.alt}
                    className="lightbox-img"
                  />
                </motion.figure>
              </AnimatePresence>

              {posters.length > 1 ? (
                <button
                  type="button"
                  className="lightbox-nav-btn lightbox-next"
                  onClick={onNext}
                  aria-label="Next poster"
                >
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
