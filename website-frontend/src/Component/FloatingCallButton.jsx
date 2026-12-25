import React from 'react';
import { useLocation } from 'react-router-dom';
import { FaPhoneAlt } from 'react-icons/fa';
import './FloatingCallButton.css';
import { PHONE_E164 } from "../config/site";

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
      <a href={`tel:${PHONE_E164}`} className="floating-call-btn d-lg-none">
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
