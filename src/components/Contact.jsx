import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GALLERY_EASE, LineReveal } from './MotionPrimitives';

export function Contact() {
  const prefersReduced = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      const el = document.createElement('textarea');
      el.value = profile.email;
      el.setAttribute('readonly', '');
      el.style.position = 'absolute';
      el.style.left = '-9999px';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
    }
  };

  return (
    <section
      id="contact"
      className="section contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-layout">
          <div>
            <span className="eyebrow-label contact-eyebrow">{profile.contact.eyebrow}</span>
            <h2 id="contact-heading" className="contact-headline">
              <LineReveal inView>Let&apos;s work on</LineReveal>
              <LineReveal inView delay={0.08}>
                something <span className="contact-accent-word">visual.</span>
              </LineReveal>
            </h2>

            <motion.p
              className="contact-invitation"
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.48, delay: 0.1, ease: GALLERY_EASE }}
            >
              {profile.contact.invitation}
            </motion.p>

            <motion.div
              className="contact-cta-row"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.48, delay: 0.16, ease: GALLERY_EASE }}
            >
              <a href={`mailto:${profile.email}`} className="btn-gallery btn-gallery-accent">
                <Mail size={16} aria-hidden="true" />
                <span>Send an Email</span>
                <ArrowUpRight size={15} className="btn-arrow-icon" aria-hidden="true" />
              </a>

              <button
                type="button"
                className="btn-gallery btn-gallery-dark-outline"
                onClick={handleCopyEmail}
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </motion.div>
          </div>

          <motion.dl
            className="contact-details-ledger"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: GALLERY_EASE }}
          >
            <div className="contact-detail-item">
              <dt className="contact-detail-label">Name</dt>
              <dd className="contact-detail-val">{profile.name}</dd>
            </div>

            <div className="contact-detail-item">
              <dt className="contact-detail-label">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="contact-detail-link">
                  <span>{profile.email}</span>
                  <Mail size={15} aria-hidden="true" />
                </a>
              </dd>
            </div>

            <div className="contact-detail-item">
              <dt className="contact-detail-label">Phone</dt>
              <dd>
                <a href={profile.phoneHref} className="contact-detail-link">
                  <span>{profile.phone}</span>
                  <Phone size={15} aria-hidden="true" />
                </a>
              </dd>
            </div>

            <div className="contact-detail-item">
              <dt className="contact-detail-label">Location</dt>
              <dd className="contact-detail-val contact-detail-loc">
                <span>{profile.location}</span>
                <MapPin size={15} aria-hidden="true" />
              </dd>
            </div>
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
