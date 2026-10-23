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
      <div className="visually-hidden">
        <h1>Trusted Homeopathic Doctor & Clinic in Greater Noida West - Dr. Kapil Singh</h1>
        <p>
          Led by Dr. Kapil Singh with 18+ years of clinical experience and over 4.5 lakh patients treated, Kanishk Homeopathy provides personalized, root-cause healing without side effects. Conveniently located at Gaur City 2, Greater Noida West, offering safe, non-surgical homeopathic care for chronic pain, sciatica, kidney stones, skin disorders, and allergies.
        </p>
        <button type="button" onClick={scrollToForm}>
          Book Consultation at Kanishk Homeopathy, Gaur City 2, Greater Noida West
        </button>
      </div>
    </section>


  
  );
};

export default AppointmentHeader;









