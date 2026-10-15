import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx'
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function TarsalTumourPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Tarsal Tumour Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/tarsal-tumour" }
    ]
  };

  return (
    <>
      <SEO
        title="Tarsal Tumour Causes, Symptoms & Natural Treatment | Kanishk Homeopathy"
        description="Learn about Tarsal Tumours of the eyelid, including causes, symptoms, diagnosis, and safe natural homeopathic treatment options. Expert eye care at Kanishk Homeopathy."
        keywords="Tarsal Tumour Treatment, Eyelid Tumour Symptoms, Tarsal Plate Lump, Chalazion vs Tarsal Tumour, Homeopathic Eye Treatment, Eyelid Growth Treatment"
        canonical="https://www.kanishkhomeopathy.com/treatment/tarsal-tumour"
        jsonLd={breadcrumb}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Tarsal Tumour</h1>
            <p className="fs-5 text-muted">
              Learn about the symptoms, causes, diagnosis, and treatment options for Tarsal Tumours — lumps or growths occurring in the eyelid's tarsal plate.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is a Tarsal Tumour?</h2>
            <p className="fs-5 text-muted">
              A Tarsal Tumour is an abnormal growth or lump that develops in the tarsal plate of the eyelid.
              These growths can be benign (non-cancerous) or malignant (cancerous).
              Commonly, they appear as small, painless bumps but may cause irritation, eyelid deformity, or vision issues if they grow larger.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Small lump or swelling on the eyelid",
                "Painless bump (common in benign tumours)",
                "Pain or tenderness if infected",
                "Redness or inflammation",
                "Drooping of the eyelid (ptosis)",
                "Irritation or foreign body sensation",
                "Change in eyelid shape",
                "Occasionally, blurring of vision"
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
            <h2 className="fw-bold mb-3">Causes of Tarsal Tumour</h2>
            <p className="fs-5 text-muted">
              Tarsal tumours can develop due to several factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Blocked meibomian (oil) glands</li>
              <li>Chronic eyelid inflammation</li>
              <li>Infections such as styes or chalazion</li>
              <li>Genetic predisposition</li>
              <li>Exposure to dust or irritants</li>
              <li>Age-related eyelid structural changes</li>
              <li>Rarely, cancerous growths of the eyelid</li>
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
                  title: "Clinical Eyelid Examination",
                  desc: "Doctor examines the lump, size, and characteristics."
                },
                {
                  title: "Slit-Lamp Evaluation",
                  desc: "Used to assess eyelid glands and tumour structure."
                },
                {
                  title: "Biopsy (if required)",
                  desc: "To confirm whether the growth is benign or malignant."
                },
                {
                  title: "Imaging Tests",
                  desc: "Ultrasound or MRI if the lump is large or invasive."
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
              <li>Warm compresses for small, benign lumps.</li>
              <li>Maintain eyelid hygiene to prevent recurrence.</li>
              <li>Anti-inflammatory or antibiotic treatment if infected.</li>
              <li>Homeopathic treatment to reduce swelling and recurrence.</li>
              <li>Regular follow-up if tumour size changes.</li>
              <li>Seek immediate care if pain increases or vision becomes affected.</li>
            </ul>
          </div>
        </section>
                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="tarsal-tumour" />

        <DosAndDonts disease="tarsal-tumour" />

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Noticing a Lump on Your Eyelid?</h2>
            <p className="fs-5 mb-3">
              Get expert evaluation and personalised treatment for Tarsal Tumours.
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
