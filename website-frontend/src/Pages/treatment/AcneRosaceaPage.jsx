import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx'
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import { FaCheckCircle } from "react-icons/fa";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function AcneRosaceaPage() {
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
        title="Acne Rosacea Causes, Symptoms & Natural Treatment | Kanishk Homeopathy"
        description="Understand Acne Rosacea, its causes, symptoms, and natural homeopathic treatment options. Expert skin care guidance by Dr. Kapil Singh at Kanishk Homeopathy."
        keywords="Acne Rosacea Treatment, Rosacea Homeopathy, Facial Redness Treatment, Acne Rosacea Symptoms, Chronic Skin Redness, Natural Skin Care, Holistic Skin Treatment"
        canonical="https://www.kanishkhomeopathy.com/treatment/acne-rosacea"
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




