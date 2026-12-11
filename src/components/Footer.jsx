import { ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';
import { NAV_ITEMS } from './Navbar';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-name">{profile.name}</span>
          <span className="footer-copy">&copy; {currentYear} · {profile.roleTitle}</span>
        </div>

        <nav aria-label="Footer navigation" className="footer-nav">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <button type="button" className="footer-top-btn" onClick={scrollToTop}>
          <span>Back to top</span>
          <ArrowUp size={13} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
