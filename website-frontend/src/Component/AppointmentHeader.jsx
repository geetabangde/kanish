import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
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
  style={{ backgroundImage: `url(${AppointmentHeaderimg})` }}
>
</section>


  
  );
};

export default AppointmentHeader;









