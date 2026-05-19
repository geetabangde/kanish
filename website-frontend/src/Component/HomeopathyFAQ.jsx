import React, { useEffect } from "react";
import Accordion from "react-bootstrap/Accordion";
import "bootstrap/dist/css/bootstrap.min.css";

const faqData = [
  {
    q: "How can one get online advice for homeopathy treatment?",
    a: "You can get online homeopathy advice by booking an online consultation through our website. After submitting your health details, our experienced homeopathic doctor will review your case and guide you with personalized treatment."
  },
  {
    q: "What is the basic approach of homeopathic treatment?",
    a: "Homeopathy follows a holistic approach. Treatment is based on the individual's physical, mental, and emotional symptoms rather than only the disease name. Medicines are selected to stimulate the body's natural healing process."
  },
  {
    q: "Do homeopathic medicines have any side effects?",
    a: "Homeopathic medicines are safe, gentle, and non-toxic when taken under proper medical supervision."
  },
  {
    q: "Can homeopathic medicines be taken along with allopathic medicines?",
    a: "Yes, homeopathic medicines can generally be taken alongside conventional medicines."
  },
  {
    q: "What are potencies in homeopathy?",
    a: "Potency refers to the strength and dilution level of a homeopathic medicine."
  },
  {
    q: "Can homeopathy help in chronic and long-standing diseases?",
    a: "Yes, homeopathy is especially effective in chronic conditions."
  },
  {
    q: "Is homeopathy safe for children and elderly people?",
    a: "Homeopathy is completely safe for children and elderly patients."
  },
  {
    q: "How long does homeopathic treatment take to show results?",
    a: "The duration depends on the nature and severity of the disease."
  },
  {
    q: "Are there any dietary restrictions while taking homeopathic medicine?",
    a: "Certain substances like coffee and tobacco may interfere."
  },
  {
    q: "Why choose homeopathy for long-term health?",
    a: "Homeopathy treats the root cause and provides long-lasting relief."
  }
];

export function HomeopathyFAQ() {
  // Inject FAQ JSON-LD schema
  useEffect(() => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqData.map((item) => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.a
        }
      }))
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-faq-jsonld", "true");
    script.textContent = JSON.stringify(faqSchema);
    document.head.appendChild(script);

    return () => {
      const old = document.querySelectorAll('script[data-faq-jsonld]');
      old.forEach((s) => s.remove());
    };
  }, []);

  return (
     <div className="container my-3">

  {/* FAQ Heading */}
  <h2 className="text-center mb-4 fw-bold">
    FAQ
  </h2>

  {/* <Accordion defaultActiveKey="0" flush> */}
  <Accordion  flush>

    {faqData.map((item, index) => (
      <Accordion.Item
        eventKey={index.toString()}
        key={index}
        className="mb-3 border rounded"
      >
        <Accordion.Header className="custom-accordion-header">
          {item.q}
        </Accordion.Header>
        <Accordion.Body>
          {item.a}
        </Accordion.Body>
      </Accordion.Item>
    ))}

  </Accordion>
</div>
    );
}
