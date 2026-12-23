'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  captureInitialAttribution,
  isExcludedTrackingPath,
  setLiveEngagementState,
  trackEvent,
  updateJourneyPage,
  updateLiveMaxScroll,
  warmHighEntropyHints,
} from '@/lib/tracking';

export default function SiteTracker() {
  const pathname = usePathname();

  const activeStartRef = useRef<number>(0);
  const maxScrollRef = useRef<number>(0);
  const lastFlushedScrollRef = useRef<number>(0);
  const currentPathRef = useRef<string>('');

  const computeScrollPct = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight <= 0) return 100;
    return Math.min(100, Math.round((window.scrollY / docHeight) * 100));
  };

  const flushEngagement = () => {
    const path = currentPathRef.current;
    if (isExcludedTrackingPath(path)) return;

    const now = Date.now();
    const deltaSec =
      activeStartRef.current > 0
        ? Math.max(0, Math.round((now - activeStartRef.current) / 1000))
        : 0;
    activeStartRef.current = document.visibilityState === 'visible' ? now : 0;

    const scrollIncreased = maxScrollRef.current > lastFlushedScrollRef.current;
    if (deltaSec > 0 || scrollIncreased) {
      lastFlushedScrollRef.current = maxScrollRef.current;
      updateJourneyPage(path, document.title || '', deltaSec, maxScrollRef.current);
      setLiveEngagementState(path, activeStartRef.current, maxScrollRef.current);
      trackEvent('page_engagement', {
        path,
        metadata: {
          durationDeltaSec: deltaSec,
          scrollDepthPct: maxScrollRef.current,
        },
      });
    }
  };

  // Route change tracking (pathname only to avoid duplicate page_view on query changes)
  useEffect(() => {
    if (!pathname || isExcludedTrackingPath(pathname)) return;

    if (currentPathRef.current && currentPathRef.current !== pathname) {
      flushEngagement();
    }

    const startMs = document.visibilityState === 'visible' ? Date.now() : 0;
    const initialScroll = computeScrollPct();

    currentPathRef.current = pathname;
    activeStartRef.current = startMs;
    maxScrollRef.current = initialScroll;
    lastFlushedScrollRef.current = 0;

    setLiveEngagementState(pathname, startMs, initialScroll);
    warmHighEntropyHints();
    captureInitialAttribution();
    updateJourneyPage(pathname, document.title || '', 0, initialScroll);

    // Defer page_view slightly so not-found marker is mounted before firing
    const timer = setTimeout(() => {
      if (!isExcludedTrackingPath(pathname)) {
        trackEvent('page_view', { path: pathname });
      }
    }, 50);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Scroll depth, visibility pause, and global click delegation
  useEffect(() => {
    if (isExcludedTrackingPath(pathname || '')) return;

    let scrollTicking = false;
    const onScroll = () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        const pct = computeScrollPct();
        if (pct > maxScrollRef.current) {
          maxScrollRef.current = pct;
          updateLiveMaxScroll(pct);
        }
        scrollTicking = false;
      });
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        flushEngagement();
      } else {
        activeStartRef.current = Date.now();
        setLiveEngagementState(currentPathRef.current, activeStartRef.current, maxScrollRef.current);
      }
    };

    const onPageHide = () => {
      flushEngagement();
    };

    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.('a') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      if (!href) return;

      if (href.startsWith('tel:')) {
        trackEvent('phone_click', { label: href.replace('tel:', '') });
      } else if (href.startsWith('mailto:')) {
        trackEvent('email_click', { label: href.replace('mailto:', '') });
      } else if (href.includes('wa.me') || href.includes('api.whatsapp.com')) {
        trackEvent('whatsapp_click', { label: href });
      } else if (
        href.includes('linkedin.com') ||
        href.includes('facebook.com') ||
        href.includes('instagram.com') ||
        href.includes('x.com') ||
        href.includes('twitter.com')
      ) {
        trackEvent('social_click', { label: href });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('pagehide', onPageHide);
    document.addEventListener('click', onDocumentClick, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('pagehide', onPageHide);
      document.removeEventListener('click', onDocumentClick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}
