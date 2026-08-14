import React from 'react';
import { useLocation } from 'react-router-dom';
import { FaPhoneAlt } from 'react-icons/fa';
import './FloatingCallButton.css';

const FloatingCallButton = () => {
  const location = useLocation();
  const isTreatmentPage = location.pathname.startsWith('/treatment/');

  return (
    <>
      {isTreatmentPage && (
        <a href="#appointment-form" className="floating-consult-btn d-lg-none">
          <div className="btn-content floating-consult-content">
            <span>Book Consultation</span>
          </div>
        </a>
      )}
      <a href="tel:+919548489614" className="floating-call-btn d-lg-none">
        <div className="pulse-container">
          <div className="pulse"></div>
          <div className="btn-content">
            <FaPhoneAlt />
            <span>Call Now</span>
          </div>
        </div>
      </a>
    </>
  );
};

export default FloatingCallButton;
