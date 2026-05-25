import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import imgcontact from "../assets/img/contact-pic.webp";
import SEO from "../Component/SEO.jsx";

export const Contact = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/thank-you");
  };
  return (
    <>
      <SEO
        title="Contact Kanishk Homeopathy | Homeopathy Clinic in Greater Noida West"
        description="Contact Kanishk Homeopathy in Gaur City 2, Greater Noida West. Call, email, or visit us to get expert homeopathic consultation today."
        keywords="Kanishk Homeopathy, Contact Kanishk Homeopathy, Homeopathy Clinic Greater Noida West, Homeopathic Doctor in Noida Extension, Best Homeopathy Clinic Gaur City 2, Natural Homeopathy Treatment, Homeopathic Consultation Noida ,Homeopathy"
        canonical="https://www.kanishkhomeopathy.com/contact"
      />

      {/* Contact Section Begin  */}

      <section class="contact spad" style={{ marginTop: "-4%" }}>
        <div class="container">
          <div class="row mt-mobile-n5">
            <div class="col-lg-6 col-md-4 col-sm-6">
              <div class="contact__widget">
                <div class="contact__widget__icon">
                  <FaMapMarkerAlt />{" "}
                </div>
                <div class="contact__widget__text">
                  <h5>Address</h5>
                  <p>
                    Shop no. FF-20, Galleria Market, Gaur City 2, Greater Noida, Ghaziabad, Uttar Pradesh 201009
                  </p>
                  <br />
                  <p>
                    Shop 37, 1st Floor, Palm Street Shopping Complex, Greater
                    Noida West, U.P - 201009
                  </p>
                </div>
              </div>
            </div>
            <div class="col-lg-3 col-md-4 col-sm-6">
              <div class="contact__widget">
                <div class="contact__widget__icon">
                  <FaPhone />
                </div>
                <div class="contact__widget__text">
                  <h5>Hotline</h5>
                  <p>+91 9548489614 </p>
                </div>
              </div>
            </div>
            <div class="col-lg-3 col-md-4 col-sm-6">
              <div class="contact__widget">
                <div class="contact__widget__icon">
                  <FaEnvelope />
                </div>
                <div class="contact__widget__text">
                  <h5>Email</h5>
                  <p>Dr.kapilsingh@yahoo.in</p>
                </div>
              </div>
            </div>
          </div>
          <div class="contact__content">
            <div class="row">
              <div class="col-lg-6 col-md-6">
                <div class="contact__pic">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14012.25096404627!2d77.4235!3d28.6074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ceffc2e7b8b7d%3A0x1ad8718ad37a42f0!2sGaur%20City%20Galleria%2C%20Gaur%20City%202%2C%20Sector%204%2C%20Greater%20Noida%2C%20Uttar%20Pradesh%20201009!5e0!3m2!1sen!2sin!4v1727102170000!5m2!1sen!2sin"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Gaur City Galleria Location"
                  ></iframe>
                </div>
              </div>
              <div class="col-lg-6 col-md-6">
                <div class="contact__form">
                  <h3>Get in touch</h3>
                  <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Name" />
                    <input type="text" placeholder="Email" />
                    <input type="text" placeholder="Website" />
                    <textarea placeholder="Message"></textarea>
                    <button type="submit" class="site-btn">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Section End / */}
    </>
  );
};
