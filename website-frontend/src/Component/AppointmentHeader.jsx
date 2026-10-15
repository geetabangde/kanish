import React from 'react';
import '../../src/index.css';
import AppointmentHeaderimg from '../assets/img/bannerlast.webp';

const AppointmentHeader = () => {
  const scrollToForm = () => {
    const formSection = document.getElementById('appointment-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
<section
  className="appointment-hero"
  onClick={scrollToForm}
  onKeyDown={(event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      scrollToForm();
    }
  }}
  role="button"
  tabIndex={0}
  aria-label="Book an appointment"
  style={{
    backgroundImage: `url(${AppointmentHeaderimg})`,
    aspectRatio: "16 / 9",
    minHeight: "280px",
  }}
>
  <h1 className="visually-hidden">Kanishk Homeopathy Clinic - Expert Homeopathic Treatment in Greater Noida West</h1>
</section>


  
  );
};

export default AppointmentHeader;









