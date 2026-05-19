import React from 'react';
import { FaPhoneAlt } from 'react-icons/fa';
import './FloatingCallButton.css';

const FloatingCallButton = () => {
  return (
    <a href="tel:+919548489614" className="floating-call-btn d-lg-none">
      <div className="pulse-container">
        <div className="pulse"></div>
        <div className="btn-content">
          <FaPhoneAlt />
          <span>Call Now</span>
        </div>
      </div>
    </a>
  );
};

export default FloatingCallButton;
