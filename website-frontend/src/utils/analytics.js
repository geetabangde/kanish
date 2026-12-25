import { PHONE_E164 } from "../config/site";
/**
 * Google Analytics 4 (GA4) & GTM Event Tracking Utility
 */

export const trackGA4Event = (eventName, params = {}) => {
  try {
    if (typeof window !== "undefined") {
      // 1. Send via standard gtag if initialized
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, params);
      }

      // 2. Push to dataLayer for Google Tag Manager / GA4 queue
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: eventName,
        ...params,
      });

      // 3. Debug logging in development mode
      if (import.meta.env.DEV) {
        console.log(`[GA4 Track] ${eventName}:`, params);
      }
    }
  } catch (error) {
    console.warn("Error tracking GA4 event:", error);
  }
};

/**
 * Track Click-to-Call event
 * @param {string} location - UI location where the call button was tapped
 * @param {string} phoneNumber - Target phone number
 */
export const trackClickToCall = (location = "contact_page", phoneNumber = PHONE_E164) => {
  trackGA4Event("click_to_call", {
    event_category: "Contact",
    event_label: `Call Now - ${location}`,
    button_location: location,
    phone_number: phoneNumber,
    contact_method: "phone",
  });
};

/**
 * Track Click-to-WhatsApp event
 * @param {string} location - UI location where the WhatsApp button was tapped
 * @param {string} phoneNumber - Target WhatsApp number
 */
export const trackClickToWhatsApp = (location = "contact_page", phoneNumber = PHONE_E164) => {
  trackGA4Event("click_to_whatsapp", {
    event_category: "Contact",
    event_label: `WhatsApp Us - ${location}`,
    button_location: location,
    phone_number: phoneNumber,
    contact_method: "whatsapp",
  });
};

/**
 * Track Blog Mid-Article Appointment CTA click
 * @param {string} topic - Condition or blog title
 */
export const trackBlogAppointmentCTA = (topic = "General") => {
  trackGA4Event("blog_mid_article_cta_click", {
    event_category: "Blog_CRO",
    event_label: `Book Appointment - ${topic}`,
    cta_target: "appointment_form",
    condition: topic,
  });
};

/**
 * Track Blog Mid-Article WhatsApp click
 * @param {string} topic - Condition or blog title
 */
export const trackBlogWhatsAppCTA = (topic = "General") => {
  trackGA4Event("blog_mid_article_whatsapp_click", {
    event_category: "Blog_CRO",
    event_label: `WhatsApp - ${topic}`,
    cta_target: "whatsapp",
    condition: topic,
  });
};

/**
 * Track a form submission as a lead (GA4 recommended event "generate_lead").
 * Mark it as a key event in GA4 to count it as a conversion.
 * @param {string} formName - Which form was submitted
 */
export const trackFormSubmit = (formName = "contact_form") => {
  trackGA4Event("generate_lead", {
    event_category: "Contact",
    event_label: `Form - ${formName}`,
    form_name: formName,
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
  });
};
