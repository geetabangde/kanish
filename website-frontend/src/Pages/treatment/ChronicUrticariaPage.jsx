import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx'
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import { FaCheckCircle } from "react-icons/fa";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function ChronicUrticariaPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Chronic Urticaria Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/chronic-urticaria" }
    ]
  };

  return (
    <>
      <SEO
        title="Chronic Urticaria & Hives Treatment in Greater Noida West"
        description="Steroid-free homeopathic treatment for chronic urticaria, hives, and allergic skin wheals in Greater Noida West. Calm histamine flares naturally with Dr. Kapil Singh."
        keywords="Chronic urticaria and hives treatment homeopathy, skin allergy hives natural relief, red itchy wheals homeopathic doctor, histamine allergy relief without antihistamines"
        canonical="https://kanishkhomeopathy.com/treatment/chronic-urticaria"
        jsonLd={breadcrumb}
      />



      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Chronic Urticaria</h1>
            <p className="fs-5 text-muted">
              Understand symptoms, causes, diagnosis, triggers, and treatment options for chronic urticaria (chronic hives) to manage flare-ups and improve quality of life.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Chronic Urticaria?</h2>
            <p className="fs-5 text-muted">
              Chronic Urticaria is a skin condition where red, itchy, raised welts (hives)
              appear again and again for more than 6 weeks. These hives can occur anywhere
              on the body and may come and go unpredictably.
              It is often caused by immune system overreaction, allergies, or unknown factors.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Red, Raised, Itchy Bumps (Hives)",
                "Swelling of Lips, Eyes, or Face (Angioedema)",
                "Burning or Stinging Sensation",
                "Welts That Change Shape or Location",
                "Symptoms Worsening at Night",
                "Hives Lasting More Than 24 Hours",
                "Flare-ups Triggered by Heat or Stress",
                "Recurring Episodes for Weeks or Months"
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
            <h2 className="fw-bold mb-3">Causes of Chronic Urticaria</h2>
            <p className="fs-5 text-muted">
              In many cases, the exact cause is unknown (idiopathic). However, several factors can trigger or worsen chronic urticaria:
            </p>

            <ul className="fs-5 text-muted">
              <li>Autoimmune reactions</li>
              <li>Allergies (foods, medications, insect bites)</li>
              <li>Infections (viral, bacterial)</li>
              <li>Stress and emotional triggers</li>
              <li>Temperature changes (heat, cold, sunlight)</li>
              <li>Pressure on the skin (tight clothing)</li>
              <li>Hormonal changes</li>
              <li>Chronic inflammatory conditions</li>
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
                  title: "Clinical Examination",
                  desc: "Evaluation of skin rashes, swelling patterns, and welts."
                },
                {
                  title: "Medical History",
                  desc: "Understanding triggers, duration, and recurrence of hives."
                },
                {
                  title: "Blood Tests",
                  desc: "To check for allergies, infections, or autoimmune markers."
                },
                {
                  title: "Allergy Testing",
                  desc: "Skin prick tests to identify allergen triggers."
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
              <li>Avoid known triggers such as heat, stress, or specific foods.</li>
              <li>Use cool compresses to reduce itching and redness.</li>
              <li>Take anti-histamines to control flare-ups (as prescribed).</li>
              <li>Wear loose, light clothing to avoid pressure hives.</li>
              <li>Reduce stress with relaxation and breathing exercises.</li>
              <li>Homeopathic or long-term treatments to reduce recurrence.</li>
            </ul>
          </div>
        </section>
                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="chronic-urticaria" />

        <DosAndDonts disease="chronic-urticaria" />

        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Suffering from Chronic Urticaria?</h2>
            <p className="fs-5 mb-3">
              Get expert treatment, customised homeopathic medication, and long-term relief strategies.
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
