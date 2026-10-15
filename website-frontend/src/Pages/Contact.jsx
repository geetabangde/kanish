import React from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../Component/SEO.jsx";
import { trackClickToCall, trackClickToWhatsApp } from "../utils/analytics.js";
import "./Contact.css";

export const Contact = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/thank-you");
  };

  const WHATSAPP_CONSULTATION_URL =
    "https://wa.me/9548489614?text=" +
    encodeURIComponent(
      "Hello Dr. Kapil, I would like to request a consultation at Kanishk Homeopathy. Could you please share the available slots?"
    );

  return (
    <>
      <SEO
        title="Contact Kanishk Homeopathy | Homeopathy Clinic in Greater Noida West"
        description="Contact Kanishk Homeopathy in Gaur City 2, Greater Noida West. Call, email, or WhatsApp us to get expert homeopathic consultation today."
        keywords="Kanishk Homeopathy, Contact Kanishk Homeopathy, Homeopathy Clinic Greater Noida West, Homeopathic Doctor in Noida Extension, Best Homeopathy Clinic Gaur City 2, Natural Homeopathy Treatment, Homeopathic Consultation Noida, Homeopathy"
        canonical="https://www.kanishkhomeopathy.com/contact"
      />

      {/* Contact Section Begin */}
      <section className="contact spad" style={{ marginTop: "-4%" }}>
        <div className="container">
          {/* <div className="section-title text-center mb-4">
            <h1 className="fw-bold">Contact Kanishk Homeopathy</h1>
            <p className="text-muted">Book consultations, ask queries, or visit our clinic in Greater Noida West</p>
          </div> */}
          {/* Top Contact Info Cards */}
          <div className="row mt-mobile-n5">
            <div className="col-lg-6 col-md-4 col-sm-6">
              <div className="contact__widget">
                <div className="contact__widget__icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="contact__widget__text">
                  <h2 className="h5 fw-bold">Address</h2>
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

            <div className="col-lg-3 col-md-4 col-sm-6">
              <a
                href="tel:+919548489614"
                className="contact__widget contact__widget__clickable"
                onClick={() => trackClickToCall("contact_top_hotline_card", "+919548489614")}
                aria-label="Call Hotline +91 9548489614"
              >
                <div className="contact__widget__icon">
                  <FaPhoneAlt />
                </div>
                <div className="contact__widget__text">
                  <h2 className="h5 fw-bold">Hotline</h2>
                  <p>+91 9548489614</p>
                  <span className="contact__widget__tap_hint">Tap to Call</span>
                </div>
              </a>
            </div>

            <div className="col-lg-3 col-md-4 col-sm-6">
              <a
                href="mailto:Dr.kapilsingh@yahoo.in"
                className="contact__widget contact__widget__clickable"
                aria-label="Send email to Dr.kapilsingh@yahoo.in"
              >
                <div className="contact__widget__icon">
                  <FaEnvelope />
                </div>
                <div className="contact__widget__text">
                  <h2 className="h5 fw-bold">Email</h2>
                  <p>Dr.kapilsingh@yahoo.in</p>
                  <span className="contact__widget__tap_hint">Tap to Email</span>
                </div>
              </a>
            </div>
          </div>

          {/* CRO Quick-Action Tap-Friendly Section */}
          <div className="contact-quick-cta-card">
            <div className="contact-cta-badge">
              <span className="status-dot"></span>
              <span>Available for Consultations</span>
            </div>
            <h2 className="contact-cta-title">Need Immediate Doctor Consultation?</h2>
            <p className="contact-cta-subtitle">
              Connect directly with Dr. Kapil Singh for personalized homeopathic care, appointments, or quick inquiries.
            </p>

            <div className="contact-cta-btn-group">
              {/* Click-to-Call Button */}
              <a
                href="tel:+919548489614"
                className="contact-tap-btn contact-tap-btn-call"
                onClick={() => trackClickToCall("contact_page_cta_banner", "+919548489614")}
                id="contact-call-now-btn"
                aria-label="Call Now at +91 9548489614"
              >
                <div className="contact-tap-btn-icon-wrapper">
                  <FaPhoneAlt />
                </div>
                <div className="contact-tap-btn-text">
                  <span className="contact-tap-btn-title">Call Now</span>
                  <span className="contact-tap-btn-subtitle">+91 9548489614 • Direct Helpline</span>
                </div>
              </a>

              {/* Click-to-WhatsApp Button */}
              <a
                href={WHATSAPP_CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-tap-btn contact-tap-btn-whatsapp"
                onClick={() => trackClickToWhatsApp("contact_page_cta_banner", "+919548489614")}
                id="contact-whatsapp-btn"
                aria-label="WhatsApp Us at +91 9548489614"
              >
                <div className="contact-tap-btn-icon-wrapper">
                  <FaWhatsapp />
                </div>
                <div className="contact-tap-btn-text">
                  <span className="contact-tap-btn-title">WhatsApp Us</span>
                  <span className="contact-tap-btn-subtitle">Chat with Doctor • Instant Reply</span>
                </div>
              </a>
            </div>
          </div>

          {/* Map and Contact Form Section */}
          <div className="contact__content">
            <div className="row">
              <div className="col-lg-6 col-md-6">
                <div className="contact__pic">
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
              <div className="col-lg-6 col-md-6">
                <div className="contact__form">
                  <h2 className="h3 fw-bold mb-3">Get in touch</h2>
                  <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Name" required />
                    <input type="email" placeholder="Email" required />
                    <input type="text" placeholder="Subject" />
                    <textarea placeholder="Message" required></textarea>
                    <button type="submit" className="site-btn">
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Section End */}
    </>
  );
};
