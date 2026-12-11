import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GALLERY_EASE } from './MotionPrimitives';

export function MobileMenu({ isOpen, onClose, navItems, activeSection }) {
  const prefersReduced = usePrefersReducedMotion();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    closeButtonRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleNavClick = (href) => {
    onClose();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <>
          <motion.div
            className="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            id="mobile-navigation-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: prefersReduced ? 0 : 0.34, ease: GALLERY_EASE }}
          >
            <div className="mobile-drawer-top">
              <span className="mobile-drawer-label">{profile.name}</span>
              <button
                ref={closeButtonRef}
                type="button"
                className="mobile-drawer-close"
                onClick={onClose}
                aria-label="Close navigation menu"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile sections">
              <ul className="mobile-drawer-list">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={prefersReduced ? false : { opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: prefersReduced ? 0 : 0.05 + idx * 0.04,
                        ease: GALLERY_EASE,
                      }}
                    >
                      <a
                        href={item.href}
                        className={`mobile-drawer-link ${isActive ? 'is-active' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.href);
                        }}
                      >
                        <span className="nav-link-num">{item.index}</span>
                        <span className="mobile-drawer-title">{item.label}</span>
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="mobile-drawer-bottom">
              <a href={`mailto:${profile.email}`} className="mobile-drawer-email" onClick={onClose}>
                {profile.email}
              </a>
              <span className="mobile-drawer-loc">{profile.location}</span>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
