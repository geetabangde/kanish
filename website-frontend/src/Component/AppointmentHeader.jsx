import React from 'react';
import '../../src/index.css';

const AppointmentHeader = () => {
  const scrollToForm = () => {
    const formSection = document.getElementById('appointment-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
<section
  className="appointment-hero"
  onClick={scrollToForm}
  role="presentation"
  style={{
    aspectRatio: "16 / 9",
    minHeight: "280px",
  }}
>
      <div className="visually-hidden">
        <p>
          Led by Dr. Kapil Singh with 18+ years of clinical experience and over 4.5 lakh patients treated, Kanishk Homeopathy provides personalized, root-cause healing without side effects. Conveniently located at Gaur City 2, Greater Noida West, offering safe, non-surgical homeopathic care for chronic pain, sciatica, kidney stones, skin disorders, and allergies.
        </p>
        <button type="button" onClick={scrollToForm}>
          Book Consultation at Kanishk Homeopathy, Gaur City 2, Greater Noida West
        </button>
      </div>
    </section>

    {/* The page's one H1, visible under the hero banner */}
    <div className="hero-heading">
      <h1>
        Homeopathy Clinic in Greater Noida West, Near Noida -{" "}
        <span className="hero-heading__doctor">Dr. Kapil Singh</span>
      </h1>
      <span className="hero-heading__bar" aria-hidden="true" />
    </div>
    </>
  );
};

export default AppointmentHeader;









