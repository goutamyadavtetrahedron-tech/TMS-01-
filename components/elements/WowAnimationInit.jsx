"use client";

import { useEffect } from "react";
import "animate.css/animate.min.css";

/**
 * WowAnimationInit
 * Robust on-scroll animation activator using standard IntersectionObserver.
 * - Supports any elements with .wow and .animate__* classes (fadeInUp, fadeInLeft, zoomIn, etc.)
 * - Un-animated elements stay hidden with animation paused until scrolled into viewport.
 * - Disconnects observer automatically on unmount.
 */
export default function WowAnimationInit() {
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    const wowElements = Array.from(document.querySelectorAll(".wow"));
    if (!wowElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.getAttribute("data-wow-delay");
            const duration = el.getAttribute("data-wow-duration");

            if (delay) el.style.animationDelay = delay;
            if (duration) el.style.animationDuration = duration;

            el.style.visibility = "visible";
            // Force reflow so animation starts immediately from frame 0
            void el.offsetWidth;
            el.classList.add("animate__animated");

            // Stop observing once animated
            observer.unobserve(el);
          }
        });
      },
      {
        root: null,
        rootMargin: "0px 0px -20px 0px",
        threshold: 0.05,
      }
    );

    wowElements.forEach((el) => {
      // Set initial hidden visibility so elements don't flash before entering view
      el.style.visibility = "hidden";
      // Remove animate__animated so CSS keyframe animation does not play prematurely
      el.classList.remove("animate__animated");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}
