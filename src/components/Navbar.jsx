import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { profile } from '../data/profile';
import { MobileMenu } from './MobileMenu';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GALLERY_EASE } from './MotionPrimitives';

export const NAV_ITEMS = [
  { id: 'introduction', index: '01', label: 'Introduction', href: '#introduction' },
  { id: 'academic', index: '02', label: 'Academic', href: '#academic' },
  { id: 'work', index: '03', label: 'My Work', href: '#work' },
  { id: 'tools', index: '04', label: 'Design Tools', href: '#tools' },
  { id: 'contact', index: '05', label: 'Contact', href: '#contact' },
];

export function Navbar({ activeSection, onNavigateSection }) {
  const prefersReduced = usePrefersReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (event, item) => {
    event.preventDefault();
    if (onNavigateSection) {
      onNavigateSection(item.id);
    }
    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        className={`site-nav ${isScrolled ? 'is-scrolled' : ''}`}
        initial={prefersReduced ? false : { y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: GALLERY_EASE }}
      >
        <div className="container site-nav-inner">
          <a
            href="#introduction"
            className="nav-brand"
            aria-label={`${profile.name} — Top`}
            onClick={(e) => handleLinkClick(e, NAV_ITEMS[0])}
          >
            <span className="nav-brand-mark" aria-hidden="true" />
            <span className="nav-brand-name">{profile.name}</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`nav-link ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => handleLinkClick(e, item)}
                    >
                      <span className="nav-link-num">{item.index}</span>
                      <span>{item.label}</span>
                      {isActive ? (
                        <motion.span
                          layoutId="activeNavIndicator"
                          className="nav-active-line"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          aria-hidden="true"
                        />
                      ) : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="nav-mobile-trigger"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </motion.header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={NAV_ITEMS}
        activeSection={activeSection}
      />
    </>
  );
}
