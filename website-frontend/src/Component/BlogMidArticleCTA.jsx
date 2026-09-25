import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCalendarCheck, FaWhatsapp, FaCheckCircle } from "react-icons/fa";
import { trackBlogAppointmentCTA, trackBlogWhatsAppCTA } from "../utils/analytics";
import "./BlogMidArticleCTA.css";

const BlogMidArticleCTA = ({
  topic = "Your Health Condition",
  heading,
  subheading,
}) => {
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    trackBlogAppointmentCTA(topic);
    navigate("/", { state: { scrollTo: "appointment-form" } });
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Dr. Kapil, I am reading your article on ${topic} and would like to request a consultation at Kanishk Homeopathy.`
  );
  const whatsappUrl = `https://wa.me/9548489614?text=${whatsappMessage}`;

  const defaultHeading = heading || `Struggling with ${topic}? Get Lasting, Natural Relief`;
  const defaultSubheading =
    subheading ||
    `Don't just suppress symptoms temporarily. Schedule a personalized constitutional homeopathic consultation with Dr. Kapil Singh (15+ Years Clinical Experience).`;

  return (
    <div className="blog-mid-article-cta-box" role="region" aria-label="Book Consultation CTA">
      <div className="cta-content-wrapper">
        <div className="cta-badge">
          <span className="cta-badge-dot"></span>
          <span>Specialist Homeopathic Care • Online & In-Clinic</span>
        </div>

        <h3 className="cta-heading">{defaultHeading}</h3>
        <p className="cta-subheading">{defaultSubheading}</p>

        <div className="cta-benefits-list">
          <div className="cta-benefit-item">
            <FaCheckCircle className="cta-benefit-icon" />
            <span>Root-cause healing without steroids, painkillers, or dependency</span>
          </div>
          <div className="cta-benefit-item">
            <FaCheckCircle className="cta-benefit-icon" />
            <span>Individualized remedy selected for your exact symptom pattern</span>
          </div>
          <div className="cta-benefit-item">
            <FaCheckCircle className="cta-benefit-icon" />
            <span>Clinic in Gaur City 2, Greater Noida West & Worldwide Video Calls</span>
          </div>
        </div>

        <div className="cta-actions-group">
          {/* Primary Action Button: Triggers Appointment Form */}
          <button
            type="button"
            className="cta-btn cta-btn-primary"
            onClick={handleBookAppointment}
            aria-label="Book Appointment Now - Opens Appointment Form"
          >
            <FaCalendarCheck className="cta-btn-icon" />
            <span className="cta-btn-text">
              <span className="cta-btn-main">Book Appointment Now</span>
              <span className="cta-btn-sub">Direct Consultation • Quick 3-Step Booking</span>
            </span>
          </button>

          {/* Secondary Quick Action: WhatsApp Consultation */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-btn cta-btn-whatsapp"
            onClick={() => trackBlogWhatsAppCTA(topic)}
            aria-label={`Chat on WhatsApp with Dr. Kapil Singh regarding ${topic}`}
          >
            <FaWhatsapp className="cta-btn-icon" />
            <span className="cta-btn-text">
              <span className="cta-btn-main">Chat on WhatsApp</span>
              <span className="cta-btn-sub">Instant Doctor Helpline • +91 9548489614</span>
            </span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default BlogMidArticleCTA;
