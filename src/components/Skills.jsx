import { motion } from 'framer-motion';
import { designTools } from '../data/skills';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GALLERY_EASE, LineReveal } from './MotionPrimitives';

function ToolMark({ id, shortCode }) {
  if (id === 'figma') {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
        <path
          d="M9 3h3v6H9a3 3 0 0 1 0-6Zm3 0h3a3 3 0 0 1 0 6h-3V3ZM9 9h3v6H9a3 3 0 0 1 0-6Zm3 3a3 3 0 1 1 6 0 3 3 0 0 1-6 0Zm-3 3h3v3a3 3 0 1 1-3-3Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return <span aria-hidden="true">{shortCode}</span>;
}

export function Skills() {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section
      id="tools"
      className="section section-rule-top"
      aria-labelledby="tools-heading"
    >
      <div className="container">
        <div className="tools-section-head">
          <div>
            <span className="eyebrow-label">04 // Design Tools</span>
            <h2 id="tools-heading" className="section-title">
              <LineReveal inView>Tools I Work With</LineReveal>
            </h2>
          </div>
          <p className="tools-head-note">
            Software used across typography, layout, photo compositing, and motion.
          </p>
        </div>

        <ul className="tools-index-list" aria-label="Design tools">
          {designTools.map((tool, idx) => (
            <motion.li
              key={tool.id}
              className="tools-index-row"
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: GALLERY_EASE,
              }}
            >
              <span className="tool-row-index">{tool.index}</span>

              <div className="tool-row-identity">
                <span className={`tool-row-badge tool-badge-${tool.id}`}>
                  <ToolMark id={tool.id} shortCode={tool.shortCode} />
                </span>
                <strong className="tool-row-name">{tool.name}</strong>
              </div>

              <span className="tool-row-discipline">{tool.discipline}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
