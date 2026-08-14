import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function TreatmentStickyBar({ treatmentName, ctaLabel = "Book Consultation" }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="d-none d-lg-flex align-items-center justify-content-between px-4 py-3 treatment-sticky-bar"
      style={{
        position: "fixed",
        top: "1280px",
        left: 0,
        right: 0,
        zIndex: 1020,
      }}
    >
      <div className="fw-bold treatment-sticky-title">{treatmentName}</div>
      <Link to="/" state={{ scrollTo: "appointment-form" }} className="btn treatment-sticky-btn btn-sm px-4">
        {ctaLabel}
      </Link>
    </div>
  );
}
