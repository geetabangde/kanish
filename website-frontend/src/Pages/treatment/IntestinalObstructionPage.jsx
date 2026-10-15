import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx'
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function IntestinalObstructionPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Intestinal Obstruction Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/intestinal-obstruction" }
    ]
  };

  return (
    <>
      <SEO
        title="Intestinal Obstruction Causes, Symptoms & Natural Treatment | Kanishk Homeopathy"
        description="Learn about intestinal obstruction, its causes, symptoms, diagnosis, and natural homeopathic treatment options. Expert digestive care by Dr. Kapil Singh at Kanishk Homeopathy."
        keywords="Intestinal Obstruction Treatment, Bowel Obstruction Homeopathy, Intestinal Blockage Symptoms, Digestive Obstruction Treatment, Natural Bowel Care, Gastrointestinal Disorders"
        canonical="https://www.kanishkhomeopathy.com/treatment/intestinal-obstruction"
        jsonLd={breadcrumb}
      />


      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Intestinal Obstruction</h1>
            <p className="fs-5 text-muted">
              Learn about symptoms, causes, diagnosis, and management of intestinal obstruction — a condition where the movement of food, fluids, and gas through the intestines is blocked.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Intestinal Obstruction?</h2>
            <p className="fs-5 text-muted">
              Intestinal obstruction occurs when the small or large intestine becomes partially or completely blocked.
              This prevents normal movement of digested food, fluids, and gas.
              It may be caused by physical blockages (such as hernias or tumors) or functional causes where the intestines stop working properly.
              This condition can be serious and may require urgent medical attention.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Severe abdominal pain or cramps",
                "Abdominal bloating or swelling",
                "Vomiting or nausea",
                "Constipation or inability to pass gas",
                "Loss of appetite",
                "Severe dehydration",
                "Abdominal tenderness",
                "High-pitched or absent bowel sounds"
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
            <h2 className="fw-bold mb-3">Causes of Intestinal Obstruction</h2>
            <p className="fs-5 text-muted">
              Intestinal obstruction may occur due to mechanical blockage or functional problems. Common causes include:
            </p>

            <ul className="fs-5 text-muted">
              <li>Hernias (trapped intestine)</li>
              <li>Intestinal tumors or growths</li>
              <li>Scar tissue (adhesions) after abdominal surgery</li>
              <li>Inflammatory bowel diseases (IBD)</li>
              <li>Twisting of the intestine (volvulus)</li>
              <li>Impacted stool (fecal impaction)</li>
              <li>Intestinal infections</li>
              <li>Paralysis of intestinal muscles (paralytic ileus)</li>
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
                  title: "Physical Examination",
                  desc: "Checking abdominal swelling, tenderness, and bowel sounds."
                },
                {
                  title: "Abdominal X-ray",
                  desc: "Detects blockages, air-fluid levels, and swelling in the intestine."
                },
                {
                  title: "Ultrasound or CT Scan",
                  desc: "Provides detailed images to identify the exact cause of the blockage."
                },
                {
                  title: "Blood Tests",
                  desc: "Check for dehydration, infection, and electrolyte imbalance."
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
              <li>Hospital observation and monitoring for severe cases.</li>
              <li>IV fluids to treat dehydration and correct imbalances.</li>
              <li>Nasogastric tube to relieve pressure and vomiting.</li>
              <li>Avoiding solid foods until bowel function improves.</li>
              <li>Treating the underlying cause (hernias, infections, adhesions, etc.).</li>
              <li>Homeopathy may help in mild functional obstruction and post-surgical recovery.</li>
              <li>Seek immediate medical attention if symptoms worsen.</li>
            </ul>
          </div>
        </section>
                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="intestinal-obstruction" />

        <DosAndDonts disease="intestinal-obstruction" />


        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Severe Abdominal Pain or Constipation?</h2>
            <p className="fs-5 mb-3">
              Get expert guidance and personalised treatment for intestinal issues.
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
