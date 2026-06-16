import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"

export function AsthmaPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Asthma Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/asthma-management-homeopathy/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the best natural treatment for asthma?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy offers a safe and natural way to manage asthma by reducing airway inflammation and strengthening immunity."
        }
      },
      {
        "@type": "Question",
        "name": "Can homeopathy reduce inhaler dependency?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, individualized homeopathic treatment can help reduce the frequency and severity of asthma attacks, eventually decreasing dependency on inhalers."
        }
      },
      {
        "@type": "Question",
        "name": "Is homeopathic asthma treatment safe for children?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathic remedies are natural, non-toxic, and safe for children and adults alike."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Asthma Treatment in Greater Noida West"
        description="Manage asthma naturally and reduce inhaler dependency. Safe homeopathic care."
        keywords="Asthma Treatment, Bronchial Asthma, Breathing Problem, Wheezing, Homeopathy for Asthma"
        canonical="https://www.kanishkhomeopathy.com/treatment/asthma-management-homeopathy/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Safe Homeopathic Treatment for Asthma in Children & Adults</h1>
            <p className="fs-5 text-muted">
              Learn about Asthma, its causes, symptoms, diagnosis,
              and natural treatment options for better breathing and quality of life.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Asthma?</h2>
            <p className="fs-5 text-muted">
              Asthma is a chronic respiratory condition in which the airways become inflamed,
              narrowed, and produce excess mucus, making breathing difficult. It can affect
              people of all ages and is often triggered by allergens, pollution, exercise,
              cold air, or respiratory infections.
            </p>
            <p className="fs-5 text-muted">
              For those suffering from nasal allergies, understanding <Link to="/treatment/allergic-rhinitis-dust-allergy/">Allergic Rhinitis</Link> is also important as it often co-exists with asthma.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Symptoms</h2>
            <div className="row g-4">
              {[
                "Shortness of breath",
                "Wheezing sound while breathing",
                "Chest tightness or pain",
                "Persistent coughing",
                "Difficulty breathing at night",
                "Fatigue due to poor oxygen supply",
                "Rapid breathing",
                "Frequent respiratory infections"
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
            <h2 className="fw-bold mb-3">Causes of Asthma</h2>
            <p className="fs-5 text-muted">
              Asthma may develop due to a combination of genetic and environmental factors, including:
            </p>
            <ul className="fs-5 text-muted">
              <li>Family history of asthma or allergies</li>
              <li>Exposure to dust, pollen, or pet dander</li>
              <li>Air pollution and smoking</li>
              <li>Cold air or sudden weather changes</li>
              <li>Respiratory infections</li>
              <li>Physical exertion or exercise</li>
              <li>Stress and emotional triggers</li>
            </ul>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>
            <div className="row g-4">
              {[
                { title: "Physical Examination", desc: "Doctor listens to breathing sounds and checks symptoms." },
                { title: "Spirometry Test", desc: "Measures lung function and airflow obstruction." },
                { title: "Peak Flow Test", desc: "Assesses how well air moves out of lungs." },
                { title: "Allergy Testing", desc: "Identifies allergic triggers causing asthma." }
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

        {/* MANAGEMENT */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>
            <ul className="fs-5 text-muted">
              <li>Avoid known allergens and triggers.</li>
              <li>Maintain clean and dust-free surroundings.</li>
              <li>Practice breathing exercises and yoga.</li>
              <li>Follow a healthy, immunity-boosting diet.</li>
              <li>Homeopathic treatment to reduce dependency on inhalers. Learn more in our <Link to="/blog/respiratory-diseases-homeopathy">Respiratory Diseases Guide</Link>.</li>
              <li>Long-term management for fewer asthma attacks.</li>
              <li>Regular medical monitoring for lung health.</li>
            </ul>
          </div>
        </section>

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Breathing Problems?</h2>
            <p className="fs-5 mb-3">
              Get safe, effective, and long-term Asthma management with personalized care.
            </p>
            <Link className="btn btn-dark btn-lg px-4" to="/" state={{ scrollTo: "appointment-form" }}>
              Book a Consultation
            </Link>
          </div>
        </section>

      </div>
    </>
  );
}
