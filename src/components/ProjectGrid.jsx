import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { getPostersByCategory, POSTER_CATEGORIES } from '../data/posters';
import { useActiveSection } from '../hooks/useActiveSection';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { LineReveal, PosterReveal } from './MotionPrimitives';
import { PosterLightbox } from './PosterLightbox';
import { MotionGraphicsSection } from './MotionGraphicsSection';

const INITIAL_MORE_LIMIT = 6;

const WORK_TRACKED_IDS = [
  'category-typography',
  'category-product-ads',
  'category-more',
  'motion-graphics',
];

function getLayoutClass(categoryId) {
  if (categoryId === 'typography') return 'layout-featured-three';
  if (categoryId === 'product-ads') return 'layout-product-triptych';
  return 'layout-more';
}

export function ProjectGrid() {
  const prefersReduced = usePrefersReducedMotion();
  const postersByCategory = useMemo(() => getPostersByCategory(), []);

  const [lightboxState, setLightboxState] = useState({
    categoryId: null,
    index: null,
  });
  const [showAllMore, setShowAllMore] = useState(false);

  const { activeSection: activeWorkTarget, lockDuringScroll } = useActiveSection(
    WORK_TRACKED_IDS,
    {
      rootMargin: '-28% 0px -46% 0px',
      initialId: 'category-typography',
    }
  );

  const scrollToTarget = (targetId) => {
    lockDuringScroll(targetId);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const activeLightboxCategory = POSTER_CATEGORIES.find(
    (c) => c.id === lightboxState.categoryId
  );
  const activeLightboxPosters = activeLightboxCategory
    ? postersByCategory[activeLightboxCategory.id] || []
    : [];

  const handlePrevPoster = () => {
    if (!activeLightboxPosters.length) return;
    setLightboxState((prev) => ({
      ...prev,
      index:
        prev.index === null
          ? 0
          : (prev.index - 1 + activeLightboxPosters.length) % activeLightboxPosters.length,
    }));
  };

  const handleNextPoster = () => {
    if (!activeLightboxPosters.length) return;
    setLightboxState((prev) => ({
      ...prev,
      index: prev.index === null ? 0 : (prev.index + 1) % activeLightboxPosters.length,
    }));
  };

  const isMotionActive = activeWorkTarget === 'motion-graphics';

  return (
    <section
      id="work"
      className="section section-rule-top work-gallery-section"
      aria-labelledby="work-heading"
    >
      <div className="container">
        <div className="work-top-intro">
          <div>
            <span className="eyebrow-label">03 // Projects &amp; My Work</span>
            <h2 id="work-heading" className="section-title work-heading">
              <LineReveal inView>Selected Works</LineReveal>
            </h2>
          </div>
          <p className="work-top-desc">
            Two distinct disciplines — curated static poster collections followed by motion
            graphics studies. Scroll naturally or jump directly to any section.
          </p>
        </div>
      </div>

      {/* Sticky Scroll-Synchronized Sub-Navigation Bar */}
      <div className="work-sticky-nav-shell">
        <div className="container work-sticky-nav-inner">
          <nav className="work-sticky-nav" aria-label="My Work collections">
            <div className="work-nav-group" role="group" aria-label="Poster Design categories">
              <span className="work-nav-group-tag">Posters</span>

              <div className="work-nav-pills">
                {POSTER_CATEGORIES.map((category) => {
                  const targetId = `category-${category.id}`;
                  const isActive = activeWorkTarget === targetId;
                  const count = (postersByCategory[category.id] || []).length;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      className={`sticky-cat-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => scrollToTarget(targetId)}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="stickyWorkActiveIndicator"
                          className="sticky-cat-active-bg"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="sticky-cat-label">{category.label}</span>
                      <span className="sticky-cat-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <span className="work-nav-divider" aria-hidden="true" />

            <div className="work-nav-group" role="group" aria-label="Motion Graphics section">
              <button
                type="button"
                className={`sticky-cat-btn is-motion-btn ${isMotionActive ? 'is-active' : ''}`}
                onClick={() => scrollToTarget('motion-graphics')}
                aria-current={isMotionActive ? 'location' : undefined}
              >
                {isMotionActive ? (
                  <motion.span
                    layoutId="stickyWorkActiveIndicator"
                    className="sticky-cat-active-bg is-motion"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                  />
                ) : null}
                <span className="sticky-cat-label">Motion Graphics</span>
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Collection 1: Poster Designs */}
      <div id="poster-designs" className="container poster-collections-stack">
        {POSTER_CATEGORIES.map((category, catIdx) => {
          const allCategoryPosters = postersByCategory[category.id] || [];
          const visiblePosters =
            category.id === 'more' && !showAllMore
              ? allCategoryPosters.slice(0, INITIAL_MORE_LIMIT)
              : allCategoryPosters;

          return (
            <section
              key={category.id}
              id={`category-${category.id}`}
              className={`poster-category-band ${catIdx > 0 ? 'has-top-rule' : ''}`}
              aria-labelledby={`heading-${category.id}`}
            >
              <div className="category-band-header">
                <div className="category-band-title-wrap">
                  <span className="category-band-index">
                    {String(catIdx + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="category-band-meta-row">
                      <h3 id={`heading-${category.id}`} className="category-band-title">
                        {category.label}
                      </h3>
                      <span className="category-feedback-pill">{category.badge}</span>
                    </div>
                    <p className="category-summary-copy">{category.summary}</p>
                  </div>
                </div>

                <span className="category-count-label">
                  {String(allCategoryPosters.length).padStart(2, '0')} Posters
                </span>
              </div>

              {visiblePosters.length > 0 ? (
                <div className={`editorial-poster-layout ${getLayoutClass(category.id)}`}>
                  {visiblePosters.map((poster, index) => (
                    <PosterReveal
                      key={poster.id}
                      delay={index * 0.06}
                      className={`poster-slot poster-slot-${index + 1}`}
                    >
                      <article className="poster-piece">
                        <button
                          type="button"
                          className="poster-frame-btn"
                          onClick={() =>
                            setLightboxState({ categoryId: category.id, index })
                          }
                          aria-label={`Open enlarged view of ${poster.title}`}
                        >
                          <div className="poster-mat">
                            <div className="poster-img-clip">
                              <img
                                src={poster.src}
                                alt={poster.alt}
                                className="poster-artwork-img"
                                loading={catIdx === 0 && index === 0 ? 'eager' : 'lazy'}
                              />
                            </div>
                          </div>

                          <div className="poster-caption-bar">
                            <div className="poster-caption-left">
                              <span className="poster-index-num">{poster.index}</span>
                              <div>
                                <strong className="poster-caption-title">{poster.title}</strong>
                                <span className="poster-caption-cat">
                                  {poster.categoryLabel}
                                </span>
                              </div>
                            </div>
                            <span className="poster-view-cue">
                              <span>View</span>
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </span>
                          </div>
                        </button>
                      </article>
                    </PosterReveal>
                  ))}
                </div>
              ) : (
                <div className="gallery-empty-state">
                  <p>
                    No poster files found for <strong>{category.label}</strong> yet. Add PNG,
                    JPG, JPEG, WebP, or SVG files inside <code>posters/</code>.
                  </p>
                </div>
              )}

              {category.id === 'more' && allCategoryPosters.length > INITIAL_MORE_LIMIT ? (
                <div className="more-toggle-row">
                  <button
                    type="button"
                    className="btn-gallery btn-gallery-ghost"
                    onClick={() => setShowAllMore((prev) => !prev)}
                  >
                    {showAllMore
                      ? 'Show Fewer Designs'
                      : `View More (${allCategoryPosters.length - INITIAL_MORE_LIMIT} more)`}
                  </button>
                </div>
              ) : null}
            </section>
          );
        })}

        {/* Collection 2: Separate Motion Graphics Portfolio Section */}
        <MotionGraphicsSection />
      </div>

      <PosterLightbox
        posters={activeLightboxPosters}
        activeIndex={lightboxState.index}
        categoryBadge={activeLightboxCategory?.badge || ''}
        onClose={() => setLightboxState({ categoryId: null, index: null })}
        onPrev={handlePrevPoster}
        onNext={handleNextPoster}
      />
    </section>
  );
}
