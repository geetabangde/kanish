import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaTimes, FaGift, FaArrowRight, FaCheckCircle, FaWhatsapp } from 'react-icons/fa';
import './FirstConsultationPopup.css';

const FirstConsultationPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if the user already dismissed or claimed this offer in current session
    const hasDismissed = sessionStorage.getItem('kanishk_first_consult_popup_dismissed');
    if (hasDismissed) {
      return;
    }

    // Set 5-second timer after user arrives
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsClosing(true);
    sessionStorage.setItem('kanishk_first_consult_popup_dismissed', 'true');
    setTimeout(() => {
      setIsVisible(false);
      setIsClosing(false);
    }, 400);
  };

  const handleClaimOffer = () => {
    handleClose();

    if (location.pathname === '/') {
      const formElement = document.getElementById('appointment-form');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/', { state: { scrollTo: 'appointment-form' } });
    }
  };

  if (!isVisible) return null;

  return (
    <div className="consult-popup-container" aria-live="polite">
      <div className={`consult-popup-card ${isClosing ? 'closing' : ''}`}>
        <div className="consult-popup-accent-line"></div>

        {/* Close Button */}
        <button
          type="button"
          className="consult-popup-close"
          onClick={handleClose}
          aria-label="Close offer popup"
          title="Close"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13 1L1 13M1 1L13 13"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Top Badge */}
        <div className="consult-popup-badge">
          <FaGift className="consult-popup-badge-icon" />
          <span>Special Welcome Offer</span>
        </div>

        {/* Title */}
        <h3 className="consult-popup-title">
          Get <span className="consult-popup-highlight">50% OFF</span> on 1st Consultation
        </h3>

        {/* Description */}
        <p className="consult-popup-desc">
          Take the first step towards natural and lasting cure with our expert homeopathic doctors.
        </p>

        {/* Perks */}
        <div className="consult-popup-perks">
          <div className="consult-popup-perk-item">
            <FaCheckCircle />
            <span>Root Cause Diagnosis</span>
          </div>
          <div className="consult-popup-perk-item">
            <FaCheckCircle />
            <span>Personalized Care</span>
          </div>
        </div>

        {/* Action Buttons: Book & Pay Online + WhatsApp */}
        <div className="consult-popup-actions">
          {/* <button
            type="button"
            className="consult-popup-btn"
            onClick={handleClaimOffer}
          >
            <span>Book & Pay Online (50% Off)</span>
            <FaArrowRight />
          </button> */}

          <a
            href="https://wa.me/9548489614?text=Hello,%20I%20would%20like%20to%20book%20my%20first%20consultation%20with%20the%2050%25%20OFF%20offer%20at%20Kanishk%20Homeopathy."
            target="_blank"
            rel="noopener noreferrer"
            className="consult-popup-whatsapp-btn"
            onClick={handleClose}
          >
            <FaWhatsapp />
            <span>Consult on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default FirstConsultationPopup;
