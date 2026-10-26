import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx';
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import { FaCheckCircle } from "react-icons/fa";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function AcneRosaceaPage() {
  const rosaceaFaqs = [
    {
      q: "Can homeopathy help treat and manage facial redness and bumps caused by acne rosacea?",
      a: "Yes. Homeopathy strengthens fragile facial blood vessels and reduces vascular inflammation from within, providing lasting relief from facial redness, flushing, and acne-like bumps without steroids or harsh antibiotics."
    },
    {
      q: "How is homeopathic rosacea treatment different from conventional antibiotics or steroid creams?",
      a: "Conventional antibiotic gels or cortisone creams offer short-term suppression and can thin the skin or cause severe rebound redness. Homeopathy works on your internal constitution, balancing neurovascular sensitivity and addressing root triggers."
    },
    {
      q: "How soon can I expect visible reduction in facial flushing and redness?",
      a: "Most patients notice a reduction in burning, heat sensation, and flare intensity within 3 to 6 weeks. Gradual fading of persistent redness and capillary clearance continues over 3 to 6 months of tailored care."
    },
    {
      q: "Does diet and gut health play a role in rosacea recovery with homeopathy?",
      a: "Yes. Spicy foods, alcohol, caffeine, and hot beverages can cause vasodilation and trigger immediate flares. Dr. Kapil Singh integrates dietary guidance and gut-balancing remedies to support lasting skin clarity."
    },
    {
      q: "Are homeopathic medicines safe for highly sensitive and easily irritated facial skin?",
      a: "Absolutely. Homeopathic medicines are taken orally in gentle, natural micro-doses. They work internally without applying harsh chemicals, making them gentle, safe, and well-tolerated even for the most sensitive, allergy-prone skin types."
    }
  ];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Acne Rosacea Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/acne-rosacea" }
    ]
  };

  return (
    <>
      <SEO
        title="Acne Rosacea Treatment in Greater Noida West | Kanishk Homeopathy"
        description="Gentle homeopathic relief for acne rosacea, facial redness, and broken capillaries in Greater Noida West. Safe, steroid-free skin care with Dr. Kapil Singh."
        keywords="Acne rosacea treatment homeopathy, facial redness and rosacea cure, adult acne and erythema doctor Greater Noida, sensitive flushed skin natural treatment"
        canonical="https://kanishkhomeopathy.com/treatment/acne-rosacea"
        jsonLd={breadcrumb}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Acne Rosacea</h1>
            <p className="fs-5 text-muted">
              Learn about the symptoms, causes, diagnosis, and treatment options for Acne Rosacea — a chronic skin condition causing redness and flare-ups.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Acne Rosacea?</h2>
            <p className="fs-5 text-muted">
              Acne Rosacea is a chronic inflammatory skin disorder that causes persistent facial redness, visible blood vessels, bumps, and acne-like eruptions.
              It commonly affects the cheeks, nose, forehead, and chin. Flare-ups may occur due to triggers like spicy food, stress, sunlight, or alcohol.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Facial redness",
                "Small red bumps or acne-like eruptions",
                "Visible blood vessels (spider veins)",
                "Burning or stinging sensation",
                "Dry or sensitive skin",
                "Swelling on cheeks or nose",
                "Eye irritation (ocular rosacea)",
                "Flushing triggered by heat or stress"
              ].map((symptom, index) => (
                <div key={index} className="col-md-4 col-sm-6">
                  <div className="p-3 rounded shadow-sm bg-white h-100 border d-flex align-items-center">
                    <FaCheckCircle className="text-success me-3 fs-4 flex-shrink-0" />
                    <span className="fw-bold mb-0 text-dark">{symptom}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CAUSES */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Causes of Acne Rosacea</h2>
            <p className="fs-5 text-muted">
              The exact cause of Acne Rosacea is still unknown, but several contributing factors include:
            </p>

            <ul className="fs-5 text-muted">
              <li>Genetic sensitivity</li>
              <li>Overactive immune response</li>
              <li>Skin mite (Demodex) overgrowth</li>
              <li>Environmental triggers (sun, pollution)</li>
              <li>Stress and emotional triggers</li>
              <li>Alcohol and spicy foods</li>
              <li>Hot drinks or extreme temperatures</li>
            </ul>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>

            <div className="row g-4">
              {[
                {
                  title: "Physical Skin Examination",
                  desc: "Doctor checks redness, bumps, and visible vessels."
                },
                {
                  title: "Medical History Review",
                  desc: "Identifying triggers, flare patterns, and lifestyle factors."
                },
                {
                  title: "Dermatoscopy",
                  desc: "Used to check skin inflammation and vascular changes."
                },
                {
                  title: "Eye Examination",
                  desc: "If symptoms involve dryness, irritation, or swelling."
                }
              ].map((item, index) => (
                <div key={index} className="col-md-3 col-sm-6">
                  <div className="p-4 rounded bg-light border h-100 shadow-sm">
                    <h3 className="fw-bold fs-5">{item.title}</h3>
                    <p className="mb-0 text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        
        {/* DR. KAPIL SINGH HOMEOPATHIC APPROACH */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-3">Dr. Kapil Singh’s Homeopathic Approach to Acne Rosacea</h2>
            <p className="fs-5 text-muted">
              At Kanishk Homeopathy in Greater Noida West, Dr. Kapil Singh provides gentle, steroid-free care for acne rosacea and facial erythema. Rosacea is fundamentally driven by abnormal neurovascular reactivity and chronic dermal inflammation, which cannot be cured through abrasive topical washes or long-term antibiotics. Dr. Singh evaluates each patient's individual vascular sensitivity, emotional stress levels, gastrointestinal health, and environmental triggers like heat, sun exposure, and dietary irritants. Tailored remedies such as Agaricus Muscarius, Carbo Animalis, Causticum, and Pulsatilla are prescribed to soothe hyperactive facial capillaries.
            </p>
            <p className="fs-5 text-muted">
              The homeopathic approach strengthens fragile blood vessels, calms persistent facial flushing, and clears inflammatory papules from within. Over time, patients observe a natural restoration of their skin tone, reduced burning sensations, and improved skin barrier resilience. This holistic treatment delivers clear, calm skin without skin thinning, photosensitivity, or systemic side effects.
            </p>
          </div>
        </section>

        {/* FAQ ACCORDION WITH SEARCH & SCHEMA */}
        <FAQWithSearch faqData={rosaceaFaqs} />

        {/* MANAGEMENT */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>

            <ul className="fs-5 text-muted">
              <li>Avoid known triggers like heat, spicy food, or alcohol.</li>
              <li>Use gentle skincare products suited for sensitive skin.</li>
              <li>Protect skin from sunlight with sunscreen.</li>
              <li>Manage stress and avoid sudden temperature exposure.</li>
              <li>Homeopathic and natural therapies may reduce flare-ups.</li>
              <li>Maintain hydration and a balanced diet.</li>
              <li>Seek medical care for persistent redness or eye symptoms.</li>
            </ul>
          </div>
        </section>
                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="acne-rosacea" />

        <DosAndDonts disease="acne-rosacea" />


        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Redness & Flare-ups?</h2>
            <p className="fs-5 mb-3">
              Get personalised care, long-term relief, and expert Acne Rosacea management.
            </p>

            <Link
              className="btn btn-dark btn-lg px-4"
              to="/"
              state={{ scrollTo: 'appointment-form' }}
            >
              Book a Consultation
            </Link>
          </div>
        </section>

      </div>
    </>

  );
}




