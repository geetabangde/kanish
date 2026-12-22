import React from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp, FaDirections } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SEO from "../Component/SEO.jsx";
import { trackClickToCall, trackClickToWhatsApp, trackFormSubmit } from "../utils/analytics.js";
import "./Contact.css";

// Clinic locations shown as map cards. To add another clinic, add one more entry here.
//  - mapQuery: address text or "lat,lng" used for the embedded map and the directions link
//  - placeUrl (optional): link to the clinic's own Google Maps listing
const CLINIC_LOCATIONS = [
  {
    id: "gaur-city-galleria",
    name: "Galleria Market, Gaur City 2",
    address: "Shop no. FF-20, Galleria Market, Gaur City 2, Greater Noida, Ghaziabad, Uttar Pradesh 201009",
    // Coordinates of the clinic's Google Business listing (same listing the footer links to)
    mapQuery: "28.6191355,77.4236895",
    placeUrl:
      "https://www.google.com/maps/place/KANISHK+HOMEOPATHY/@28.619122,77.4234468,21z/data=!4m9!1m2!2m1!1sShop+no.+FF-20,+Galleria+Market,+Gaur+City+2,+Greater+Noida,+Ghaziabad,+Uttar+Pradesh+201009!3m5!1s0x390cefd1d4fd849b:0x5fc787beb79b5299!8m2!3d28.6191355!4d77.4236895!16s%2Fg%2F11f8nr0hk1",
  },
  {
    id: "palm-street",
    name: "Palm Street Shopping Complex",
    address: "Shop 37, 1st Floor, Palm Street Shopping Complex, Greater Noida West, U.P - 201009",
    mapQuery: "Shop 37, 1st Floor, Palm Street Shopping Complex, Greater Noida West, Uttar Pradesh 201009",
  },
];

const mapEmbedUrl = (query) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;
const mapDirectionsUrl = (query) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
const mapSearchUrl = (query) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const Contact = () => {
  const navigate = useNavigate();

  // "Get in touch" form: opens WhatsApp with the visitor's details pre-filled,
  // the same way the "WhatsApp Us" button does, then goes to the thank-you page.
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (key) => String(data.get(key) || "").trim();

    const lines = [
      "Hello Dr. Kapil, I would like to get in touch with Kanishk Homeopathy.",
      "",
      `Name: ${field("name")}`,
      `Email: ${field("email")}`,
    ];
    if (field("subject")) lines.push(`Subject: ${field("subject")}`);
    lines.push(`Message: ${field("message")}`);

    trackFormSubmit("contact_page_form");
    trackClickToWhatsApp("contact_page_form", "+919548489614");
    window.open(
      `https://wa.me/9548489614?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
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

          {/* Clinic Location Map Cards */}
          <section className="clinic-locations" aria-labelledby="clinic-locations-title">
            <h2 className="clinic-locations__title" id="clinic-locations-title">
              Our Clinic Locations
            </h2>
            <p className="clinic-locations__subtitle">
              Visit us at any of our clinics in Greater Noida West
            </p>
            <div className="row">
              {CLINIC_LOCATIONS.map((location) => (
                <div
                  className={CLINIC_LOCATIONS.length >= 3 ? "col-lg-4 col-md-6" : "col-md-6"}
                  key={location.id}
                >
                  <div className="clinic-map-card">
                    <div className="clinic-map-card__map">
                      <iframe
                        src={mapEmbedUrl(location.mapQuery)}
                        title={`Map: Kanishk Homeopathy, ${location.name}`}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                      ></iframe>
                    </div>
                    <div className="clinic-map-card__body">
                      <h3 className="clinic-map-card__name">
                        <FaMapMarkerAlt aria-hidden="true" /> {location.name}
                      </h3>
                      <p className="clinic-map-card__address">{location.address}</p>
                      <div className="clinic-map-card__actions">
                        <a
                          href={mapDirectionsUrl(location.mapQuery)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="clinic-map-btn clinic-map-btn--primary"
                        >
                          <FaDirections aria-hidden="true" /> Get Directions
                        </a>
                        <a
                          href={location.placeUrl || mapSearchUrl(location.mapQuery)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="clinic-map-btn"
                        >
                          <FaMapMarkerAlt aria-hidden="true" /> View on Google Maps
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Form Section */}
          <div className="contact__content">
            <div className="row justify-content-center">
              <div className="col-lg-8 col-md-10">
                <div className="contact__form">
                  <h2 className="h3 fw-bold mb-3">Get in touch</h2>
                  <form onSubmit={handleSubmit}>
                    <input type="text" name="name" placeholder="Name" required />
                    <input type="email" name="email" placeholder="Email" required />
                    <input type="text" name="subject" placeholder="Subject" />
                    <textarea name="message" placeholder="Message" required></textarea>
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
