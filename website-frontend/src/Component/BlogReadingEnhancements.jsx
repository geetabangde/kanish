import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { injectReadTimeBadge } from "../utils/readingTime";
import "./BlogReadingEnhancements.css";

/**
 * BlogReadingEnhancements
 * 1. Fixed slim reading progress bar positioned directly below the sticky header.
 * 2. Dynamic injection of "⏱ X Min Read" badge directly below the blog title.
 */
export default function BlogReadingEnhancements() {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [isBlogPage, setIsBlogPage] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    const path = location.pathname.toLowerCase();
    const isBlog =
      path.startsWith("/news") ||
      path.startsWith("/blog") ||
      path.includes("natural-ibs-treatment");

    setIsBlogPage(isBlog);
    setProgress(0);

    if (!isBlog) return;

    // 1. Measure sticky header height so the progress bar sits right below the navbar
    const measureHeader = () => {
      const header = document.querySelector(".sticky-header");
      if (header) {
        setHeaderHeight(header.offsetHeight);
      }
    };

    measureHeader();
    window.addEventListener("resize", measureHeader);

    // 2. Inject reading time badge below blog title
    let timeoutId;
    let attempts = 0;
    const maxAttempts = 12;

    const tryInject = () => {
      const injected = injectReadTimeBadge();
      if (!injected && attempts < maxAttempts) {
        attempts++;
        timeoutId = setTimeout(tryInject, 150);
      }
    };

    tryInject();

    // 3. Dynamic scroll progress calculation
    let ticking = false;
    const updateProgress = () => {
      const scrollY =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        0;

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
        setProgress(pct);
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateProgress();

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", measureHeader);
      window.removeEventListener("scroll", onScroll);
    };
  }, [location.pathname]);

  if (!isBlogPage) return null;

  return (
    <aside
      className="blog-reading-progress-track"
      role="progressbar"
      aria-label="Article reading progress"
      aria-valuenow={Math.round(progress)}
      aria-valuemin="0"
      aria-valuemax="100"
      style={{ top: `${headerHeight}px` }}
    >
      <div
        className="blog-reading-progress-fill"
        style={{ width: `${progress}%` }}
      >
        <span className="blog-reading-progress-glow" />
      </div>
    </aside>
  );
}
