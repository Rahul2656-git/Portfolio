import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Film, X } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GALLERY_EASE } from './MotionPrimitives';

export function VideoLightbox({
  videos,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const prefersReduced = usePrefersReducedMotion();
  const closeRef = useRef(null);
  const videoRef = useRef(null);
  const [hasError, setHasError] = useState(false);

  const isOpen = activeIndex !== null && activeIndex >= 0 && Boolean(videos[activeIndex]);
  const currentVideo = isOpen ? videos[activeIndex] : null;

  useEffect(() => {
    setHasError(false);
  }, [activeIndex, currentVideo?.src]);

  useEffect(() => {
    if (!isOpen) return undefined;

    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && videos.length > 1) {
        onPrev();
      } else if (event.key === 'ArrowRight' && videos.length > 1) {
        onNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, videos.length, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && currentVideo ? (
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
            aria-labelledby="video-lightbox-title"
            initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: GALLERY_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="lightbox-header">
              <div className="lightbox-meta">
                <span className="lightbox-cat">{currentVideo.categoryLabel}</span>
                <h3 id="video-lightbox-title" className="lightbox-title">
                  {currentVideo.title}
                </h3>
              </div>

              <div className="lightbox-header-actions">
                <span className="lightbox-counter">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(videos.length).padStart(2, '0')}
                </span>

                <button
                  ref={closeRef}
                  type="button"
                  className="lightbox-close-btn"
                  onClick={onClose}
                  aria-label="Close video player"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </header>

            <div className="lightbox-stage">
              {videos.length > 1 ? (
                <button
                  type="button"
                  className="lightbox-nav-btn lightbox-prev"
                  onClick={onPrev}
                  aria-label="Previous motion study"
                >
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
              ) : null}

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentVideo.id}
                  className="lightbox-figure"
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: prefersReduced ? 0 : 0.2, ease: GALLERY_EASE }}
                >
                  {hasError ? (
                    <div className="video-fallback-box is-lightbox">
                      <Film size={28} aria-hidden="true" />
                      <p>Unable to play this video format in the current browser.</p>
                    </div>
                  ) : (
                    <video
                      ref={videoRef}
                      src={currentVideo.src}
                      controls
                      autoPlay
                      playsInline
                      className="lightbox-video"
                      onError={() => setHasError(true)}
                    >
                      Your browser does not support embedded video playback.
                    </video>
                  )}
                </motion.div>
              </AnimatePresence>

              {videos.length > 1 ? (
                <button
                  type="button"
                  className="lightbox-nav-btn lightbox-next"
                  onClick={onNext}
                  aria-label="Next motion study"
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
