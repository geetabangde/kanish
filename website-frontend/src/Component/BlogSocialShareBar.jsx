import React, { useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaShareNodes,
} from "react-icons/fa6";
import "./BlogSocialShareBar.css";

/**
 * Sticky Social Share & Connect Bar (Task #326)
 * - Icons: Facebook, Instagram, WhatsApp, YouTube
 * - Stays visible on the left margin on Desktop
 * - Stays visible on the bottom on Mobile
 */
export default function BlogSocialShareBar() {
  const location = useLocation();
  const [isBlogPage, setIsBlogPage] = useState(false);
  const [shareData, setShareData] = useState({ title: "", url: "" });

  // Determine if the current route is a blog article or blog page
  useEffect(() => {
    const path = location.pathname.toLowerCase();
    const isBlog =
      path.startsWith("/news") ||
      path.startsWith("/blog") ||
      path.includes("natural-ibs-treatment");

    setIsBlogPage(isBlog);

    if (isBlog) {
      document.body.classList.add("is-blog-article");
    } else {
      document.body.classList.remove("is-blog-article");
    }

    return () => {
      document.body.classList.remove("is-blog-article");
    };
  }, [location.pathname]);

  // Synchronize dynamic title and URL when page loads/changes
  const refreshShareData = useCallback(() => {
    if (typeof window === "undefined") return;

    const heroTitle = document
      .querySelector(".blog__hero__text h1, .blog__hero__text h2")
      ?.innerText?.trim();
    const currentTitle =
      heroTitle || document.title || "Kanishk Homeopathy Health Article";

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    const canonicalUrl = canonicalEl ? canonicalEl.href : window.location.href;

    setShareData({
      title: currentTitle,
      url: canonicalUrl,
    });
  }, []);

  useEffect(() => {
    if (!isBlogPage) return;

    refreshShareData();
    const timer = setTimeout(refreshShareData, 300);

    return () => clearTimeout(timer);
  }, [isBlogPage, location.pathname, refreshShareData]);

  if (!isBlogPage) return null;

  const currentUrl =
    shareData.url || (typeof window !== "undefined" ? window.location.href : "");
  const currentTitle =
    shareData.title || (typeof document !== "undefined" ? document.title : "");

  const encodedUrl = encodeURIComponent(currentUrl);

  const whatsappHref = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    currentTitle + " - " + currentUrl
  )}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const instagramHref = "https://www.instagram.com/kanishk_homeopathy/";
  const youtubeHref = "https://www.youtube.com/@KanishkHomeopathy";

  return (
    <aside
      className="blog-sticky-share-bar"
      aria-label="Social media sharing and connections"
      role="region"
    >
      <div className="blog-share-inner">
        {/* Header / Label */}
        <div className="blog-share-label">
          <FaShareNodes className="blog-share-label-icon" aria-hidden="true" />
          <span className="blog-share-label-text">Share</span>
        </div>

        <div className="blog-share-divider" aria-hidden="true" />

        {/* Social Links: Facebook, Instagram, WhatsApp, YouTube */}
        <div className="blog-share-items">
          {/* WhatsApp */}
          <div className="blog-share-item">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="blog-share-btn share-whatsapp"
              aria-label="Share on WhatsApp"
              title="Share on WhatsApp"
              onClick={refreshShareData}
            >
              <FaWhatsapp className="blog-share-icon" />
            </a>
            <span className="blog-share-tooltip">WhatsApp</span>
          </div>

          {/* Facebook */}
          <div className="blog-share-item">
            <a
              href={facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="blog-share-btn share-facebook"
              aria-label="Share on Facebook"
              title="Share on Facebook"
              onClick={refreshShareData}
            >
              <FaFacebookF className="blog-share-icon" />
            </a>
            <span className="blog-share-tooltip">Facebook</span>
          </div>

          {/* Instagram */}
          <div className="blog-share-item">
            <a
              href={instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="blog-share-btn share-instagram"
              aria-label="Kanishk Homeopathy on Instagram"
              title="Instagram"
            >
              <FaInstagram className="blog-share-icon" />
            </a>
            <span className="blog-share-tooltip">Instagram</span>
          </div>

          {/* YouTube */}
          <div className="blog-share-item">
            <a
              href={youtubeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="blog-share-btn share-youtube"
              aria-label="Kanishk Homeopathy on YouTube"
              title="YouTube"
            >
              <FaYoutube className="blog-share-icon" />
            </a>
            <span className="blog-share-tooltip">YouTube</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
