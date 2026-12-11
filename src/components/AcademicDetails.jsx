import { motion } from 'framer-motion';
import { academicDetails } from '../data/education';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GALLERY_EASE, LineReveal, RuleReveal } from './MotionPrimitives';

export function AcademicDetails() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      id="academic"
      className="section section-rule-top"
      aria-labelledby="academic-heading"
    >
      <div className="container">
        <div className="academic-layout">
          <div className="academic-heading-col">
            <span className="eyebrow-label">{academicDetails.eyebrow}</span>
            <h2 id="academic-heading" className="section-title">
              <LineReveal inView>{academicDetails.heading}</LineReveal>
            </h2>
          </div>

          <motion.div
            className="academic-ledger"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: GALLERY_EASE }}
          >
            <RuleReveal />

            <dl className="academic-dl">
              <div className="academic-row">
                <dt className="academic-dt">Degree</dt>
                <dd className="academic-dd">{academicDetails.degree}</dd>
              </div>

              <div className="academic-row">
                <dt className="academic-dt">Institution</dt>
                <dd className="academic-dd">{academicDetails.institution}</dd>
              </div>

              <div className="academic-row">
                <dt className="academic-dt">Duration</dt>
                <dd className="academic-dd academic-duration">{academicDetails.duration}</dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
