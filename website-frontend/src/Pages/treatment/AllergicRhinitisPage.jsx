import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx'
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"

export function AllergicRhinitisPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Allergic Rhinitis Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/allergic-rhinitis-dust-allergy/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the common triggers for allergic rhinitis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Common triggers include pollen, dust mites, pet dander, and mold spores."
        }
      },
      {
        "@type": "Question",
        "name": "How can I get relief from dust allergy naturally?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy provides effective relief from dust allergy and sneezing by addressing the underlying immune sensitivity."
        }
      },
      {
        "@type": "Question",
        "name": "Can allergic rhinitis lead to other respiratory issues?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, untreated allergic rhinitis can sometimes worsen or lead to conditions like sinusitis or asthma."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Allergic Rhinitis Relief"
        description="Stop sneezing and nasal congestion naturally. Effective dust allergy relief."
        keywords="Allergic Rhinitis Treatment, Hay Fever Homeopathy, Nasal Allergy Treatment, Sneezing Allergy, Allergic Rhinitis Symptoms, Natural Allergy Care"
        canonical="https://www.kanishkhomeopathy.com/treatment/allergic-rhinitis-dust-allergy/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Allergic Rhinitis & Dust Allergy Treatment</h1>
            <p className="fs-5 text-muted">
              Learn about the causes, symptoms, diagnosis, and effective treatments for Allergic Rhinitis to improve your breathing and daily comfort.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Allergic Rhinitis?</h2>
            <p className="fs-5 text-muted">
              Allergic Rhinitis, commonly known as hay fever, is an allergic reaction
              that occurs when your immune system overreacts to substances like pollen,
              dust mites, animal dander, or mould. This results in inflammation of the
              nasal passages, causing sneezing, congestion, and irritation.
            </p>
            <p className="fs-5 text-muted">
              Nasal allergies are often linked to other sinus issues. You can read more about <Link to="/treatment/chronic-sinusitis-relief-homeopathy/">Sinusitis Treatment</Link> for comprehensive relief.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Symptoms</h2>
            <div className="row g-4">
              {[
                "Frequent Sneezing",
                "Runny or Stuffy Nose",
                "Itchy Nose or Throat",
                "Watery or Red Eyes",
                "Postnasal Drip",
                "Coughing",
                "Fatigue",
                "Facial Pressure or Headache",
              ].map((symptom, index) => (
                <div key={index} className="col-md-3 col-sm-6">
                  <div className="p-4 rounded shadow-sm bg-light text-center h-100 border">
                    <h6 className="fw-bold mb-0">{symptom}</h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CAUSES */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Causes of Allergic Rhinitis</h2>
            <p className="fs-5 text-muted">
              Allergic Rhinitis is triggered when allergens enter the body and the immune
              system perceives them as harmful. This causes the release of histamine,
              leading to inflammation and symptoms. Common triggers include pollen, dust mites,
              pet dander, mould spores, and environmental pollutants.
            </p>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>
            <div className="row g-4">
              {[
                { title: "Medical History", desc: "A review of your symptoms, triggers, and environmental exposure." },
                { title: "Physical Examination", desc: "Checking nasal passages, throat, and eyes for inflammation." },
                { title: "Allergy Testing", desc: "Skin prick or blood tests to identify specific allergens." },
                { title: "Symptom Tracking", desc: "Monitoring symptom patterns based on seasons or environments." }
              ].map((item, index) => (
                <div key={index} className="col-md-3 col-sm-6">
                  <div className="p-4 rounded bg-light border h-100 shadow-sm">
                    <h5 className="fw-bold">{item.title}</h5>
                    <p className="mb-0 text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MANAGEMENT SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>
            <ul className="fs-5 text-muted">
              <li>Avoid exposure to known allergens like pollen, dust, and pets.</li>
              <li>Use prescribed antihistamines or nasal corticosteroids.</li>
              <li>Keep indoor air clean using filters or air purifiers.</li>
              <li>Rinse nasal passages with saline water for relief.</li>
              <li>Consider long-term immunotherapy for chronic cases. You can also explore our <Link to="/blog/respiratory-diseases-homeopathy">Respiratory Diseases Blog</Link> for homeopathic perspectives.</li>
            </ul>
          </div>
        </section>

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Allergic Rhinitis?</h2>
            <p className="fs-5 mb-3">
              Get expert guidance, personalised treatment plans, and long-term allergy management.
            </p>
            <Link className="btn btn-dark btn-lg px-4" to="/" state={{ scrollTo: 'appointment-form' }}>Book a Consultation</Link>
          </div>
        </section>

      </div>
    </>
  );
}
