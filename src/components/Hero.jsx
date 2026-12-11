import { motion } from 'framer-motion';
import { ArrowDownRight, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GALLERY_EASE, LineReveal } from './MotionPrimitives';

export function Hero() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      id="introduction"
      className="hero-section"
      aria-labelledby="hero-headline"
    >
      <div className="container">
        <div className="hero-top-meta">
          <motion.span
            className="eyebrow-label"
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: GALLERY_EASE }}
          >
            01 // {profile.hero.eyebrow}
          </motion.span>

          <motion.span
            className="hero-location"
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: GALLERY_EASE }}
          >
            <MapPin size={14} aria-hidden="true" />
            <span>{profile.location}</span>
          </motion.span>
        </div>

        <h1 id="hero-headline" className="hero-headline">
          {profile.hero.headlineLines.map((line, idx) => (
            <LineReveal
              key={line}
              delay={0.08 + idx * 0.09}
              duration={0.7}
              className={idx === 1 ? 'hero-headline-accent' : ''}
            >
              {line}
            </LineReveal>
          ))}
        </h1>

        <div className="hero-lower-grid">
          <motion.div
            className="hero-intro-col"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: GALLERY_EASE }}
          >
            <p className="hero-intro-copy">{profile.hero.intro}</p>

            <div className="hero-cta-row">
              <a href="#work" className="btn-gallery btn-gallery-primary">
                <span>{profile.hero.primaryCta}</span>
                <ArrowDownRight size={17} className="btn-arrow-icon" aria-hidden="true" />
              </a>
              <a href="#contact" className="btn-gallery btn-gallery-ghost">
                <span>{profile.hero.secondaryCta}</span>
              </a>
            </div>
          </motion.div>

          {/* Subtle Editorial Typographic Folio Detail */}
          <motion.aside
            className="hero-folio-card"
            aria-label="Portfolio overview"
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.32, ease: GALLERY_EASE }}
          >
            <div className="hero-folio-grid-deco" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div className="hero-folio-row">
              <span className="hero-folio-k">Designer</span>
              <strong className="hero-folio-v">{profile.name}</strong>
            </div>

            <div className="hero-folio-row">
              <span className="hero-folio-k">Focus</span>
              <strong className="hero-folio-v">{profile.hero.disciplineTag}</strong>
            </div>

            <div className="hero-folio-row">
              <span className="hero-folio-k">Collections</span>
              <strong className="hero-folio-v">Typography · Product Ads · More</strong>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
