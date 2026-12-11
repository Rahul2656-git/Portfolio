import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Bidirectional scroll-spy hook powered by IntersectionObserver.
 * Handles sections of varying heights cleanly and supports temporary
 * lock-out during manual smooth-scroll clicks so observers never fight
 * user-initiated navigation.
 */
export function useActiveSection(
  sectionIds,
  { rootMargin = '-22% 0px -45% 0px', initialId } = {}
) {
  const [activeSection, setActiveSection] = useState(initialId || sectionIds[0] || '');
  const manualLockUntilRef = useRef(0);
  const lockTimerRef = useRef(null);

  const lockDuringScroll = useCallback((targetId, durationMs = 780) => {
    setActiveSection(targetId);
    manualLockUntilRef.current = Date.now() + durationMs;

    if (lockTimerRef.current) {
      window.clearTimeout(lockTimerRef.current);
    }

    lockTimerRef.current = window.setTimeout(() => {
      manualLockUntilRef.current = 0;
    }, durationMs);
  }, []);

  useEffect(() => {
    if (!sectionIds.length || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target.id, {
            isIntersecting: entry.isIntersecting,
            ratio: entry.intersectionRatio,
            top: entry.boundingClientRect.top,
          });
        });

        if (Date.now() < manualLockUntilRef.current) {
          return;
        }

        // Prefer the visible section with the largest intersection ratio;
        // tie-break toward the section closest to the upper reading band.
        let bestId = '';
        let bestScore = -1;

        sectionIds.forEach((id) => {
          const state = visibleMap.get(id);
          if (!state || !state.isIntersecting) return;

          const proximityBonus = Math.max(0, 1 - Math.abs(state.top - 160) / 900) * 0.25;
          const score = state.ratio + proximityBonus;

          if (score > bestScore) {
            bestScore = score;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin,
        threshold: [0, 0.08, 0.2, 0.4, 0.65, 0.85],
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      if (lockTimerRef.current) {
        window.clearTimeout(lockTimerRef.current);
      }
    };
  }, [sectionIds, rootMargin]);

  return { activeSection, lockDuringScroll };
}
