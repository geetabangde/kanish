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

  return null;
};

export default BlogMidArticleCTA;
