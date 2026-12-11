import { useEffect, useMemo, useRef, useState } from 'react';
import { Film, Maximize2, Pause, Play } from 'lucide-react';
import { getMotionGraphics } from '../data/motionGraphics';
import { LineReveal, PosterReveal } from './MotionPrimitives';
import { VideoLightbox } from './VideoLightbox';

function MotionVideoCard({
  item,
  index,
  isPlaying,
  onTogglePlay,
  onAutoPause,
  onExpand,
}) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [hasError, setHasError] = useState(false);

  // Sync HTMLVideoElement play/pause state with shared single-video controller
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || hasError) return;

    if (isPlaying) {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          onAutoPause(item.id);
        });
      }
    } else if (!videoEl.paused) {
      videoEl.pause();
    }
  }, [isPlaying, hasError, item.id, onAutoPause]);

  // Pause inline video automatically when scrolled out of view
  useEffect(() => {
    if (!isPlaying || !cardRef.current || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          onAutoPause(item.id);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [isPlaying, item.id, onAutoPause]);

  return (
    <PosterReveal delay={index * 0.07} className={`motion-slot motion-slot-${index + 1}`}>
      <article ref={cardRef} className="motion-card">
        <div className="motion-frame">
          {hasError ? (
            <div className="video-fallback-box" role="status">
              <Film size={24} aria-hidden="true" />
              <p>Preview unavailable for {item.title}.</p>
            </div>
          ) : (
            <div className="motion-video-wrap">
              <video
                ref={videoRef}
                src={item.src}
                muted
                loop
                playsInline
                preload="metadata"
                className="motion-video-el"
                aria-label={item.alt}
                onClick={() => onTogglePlay(item.id)}
                onError={() => setHasError(true)}
              />

              <button
                type="button"
                className={`motion-play-overlay ${isPlaying ? 'is-playing' : ''}`}
                onClick={() => onTogglePlay(item.id)}
                aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title} muted preview`}
              >
                <span className="motion-play-circle">
                  {isPlaying ? (
                    <Pause size={18} aria-hidden="true" />
                  ) : (
                    <Play size={18} style={{ marginLeft: '2px' }} aria-hidden="true" />
                  )}
                </span>
              </button>
            </div>
          )}
        </div>

        <div className="motion-caption-bar">
          <div className="poster-caption-left">
            <span className="poster-index-num">{item.index}</span>
            <div>
              <strong className="motion-caption-title">{item.title}</strong>
              <span className="motion-caption-cat">
                {isPlaying ? 'Playing muted preview' : 'Motion Graphics'}
              </span>
            </div>
          </div>

          <div className="motion-card-actions">
            {!hasError ? (
              <button
                type="button"
                className="motion-action-btn"
                onClick={() => onTogglePlay(item.id)}
                aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
              >
                {isPlaying ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
            ) : null}

            <button
              type="button"
              className="motion-action-btn is-expand"
              onClick={() => onExpand(index)}
              aria-label={`Open enlarged player for ${item.title}`}
            >
              <Maximize2 size={14} aria-hidden="true" />
              <span>Expand</span>
            </button>
          </div>
        </div>
      </article>
    </PosterReveal>
  );
}

export function MotionGraphicsSection() {
  const videos = useMemo(() => getMotionGraphics(), []);
  const [playingId, setPlayingId] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const handleTogglePlay = (id) => {
    setPlayingId((prev) => (prev === id ? null : id));
  };

  const handleAutoPause = (id) => {
    setPlayingId((prev) => (prev === id ? null : prev));
  };

  const handleExpand = (index) => {
    setPlayingId(null);
    setLightboxIndex(index);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? 0 : (prev - 1 + videos.length) % videos.length
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % videos.length));
  };

  return (
    <div id="motion-graphics" className="motion-subsection">
      <div className="motion-sub-header">
        <div>
          <span className="eyebrow-label motion-eyebrow">Motion Graphics</span>
          <h3 className="motion-sub-heading">
            <LineReveal inView>Motion Graphics</LineReveal>
          </h3>
        </div>

        <p className="motion-sub-intro">
          Moving visuals, animated compositions, and creative experiments.
        </p>
      </div>

      {videos.length > 0 ? (
        <div className="motion-gallery-grid">
          {videos.map((item, idx) => (
            <MotionVideoCard
              key={item.id}
              item={item}
              index={idx}
              isPlaying={playingId === item.id}
              onTogglePlay={handleTogglePlay}
              onAutoPause={handleAutoPause}
              onExpand={handleExpand}
            />
          ))}
        </div>
      ) : (
        <div className="motion-empty-state">
          <p>
            No motion graphics videos found yet. Add MP4 or WebM files inside{' '}
            <code>motion graphics/</code> or <code>motion-graphics/</code> to populate this gallery.
          </p>
        </div>
      )}

      <VideoLightbox
        videos={videos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
