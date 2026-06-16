import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx'
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"

export function IBSPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "IBS Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/ibs-irritable-bowel-syndrome-cure/" }
    ]
  };

  return (
    <>
      <SEO
        title="Irritable Bowel Syndrome (IBS) Relief"
        description="Relieve IBS symptoms naturally. Root cause healing for digestion."
        keywords="IBS Treatment, Irritable Bowel Syndrome Homeopathy, Digestive Disorder Treatment, IBS Symptoms Causes, Natural IBS Care, Gut Health Homeopathy"
        canonical="https://www.kanishkhomeopathy.com/treatment/ibs-irritable-bowel-syndrome-cure/"
        jsonLd={breadcrumb}
      />



      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Holistic IBS Treatment in Greater Noida West</h1>
            <p className="fs-5 text-muted">
              Learn about symptoms, causes, diagnosis, and effective management options for IBS — a chronic digestive disorder affecting the large intestine.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is IBS?</h2>
            <p className="fs-5 text-muted">
              IBS (Irritable Bowel Syndrome) is a chronic functional digestive disorder that affects the large intestine.
              It causes abdominal discomfort, irregular bowel habits, bloating, and digestion-related disturbances.
              IBS is long-term but manageable with lifestyle changes and proper treatment.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Symptoms</h2>

            <div className="row g-4">
              {[
                "Abdominal pain or cramping",
                "Gas and bloating",
                "Diarrhea, constipation, or mixed pattern",
                "Mucus in stool",
                "Incomplete bowel evacuation",
                "Nausea or indigestion",
                "Symptoms worsen with stress or certain foods",
                "Irregular bowel habits"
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
            <h2 className="fw-bold mb-3">Causes of IBS</h2>
            <p className="fs-5 text-muted">
              IBS develops due to a combination of digestive sensitivity, diet, and stress triggers. Key causes include:
            </p>

            <ul className="fs-5 text-muted">
              <li>Abnormal gut motility</li>
              <li>Food intolerances (dairy, gluten, fried foods)</li>
              <li>Stress, anxiety, and emotional disturbances</li>
              <li>Hormonal fluctuations</li>
              <li>Imbalance in gut bacteria</li>
              <li>Previous stomach infection</li>
              <li>Irregular eating patterns</li>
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
                  desc: "Abdominal examination and evaluation of symptoms."
                },
                {
                  title: "Blood Tests",
                  desc: "Check for anemia, inflammation, and infection."
                },
                {
                  title: "Stool Tests",
                  desc: "Rule out infections or digestive disorders."
                },
                {
                  title: "Ultrasound or Colonoscopy",
                  desc: "Done if symptoms are severe or persistent."
                }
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
              <li>Follow a fibre-rich, easy-to-digest diet.</li>
              <li>Avoid spicy, fried, and processed foods.</li>
              <li>Drink adequate water and avoid long gaps between meals.</li>
              <li>Practice stress reduction techniques like yoga and meditation.</li>
              <li>Regular exercise to improve digestion and bowel movement.</li>
              <li>Avoid caffeine, alcohol, and carbonated drinks.</li>
              <li>Identify and avoid personal food triggers.</li>
              <li>Homeopathic medicines may help improve digestion and reduce recurrence.</li>
            </ul>
          </div>
        </section>
        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Digestive Issues or Frequent Bloating?</h2>
            <p className="fs-5 mb-3">
              Get expert guidance and personalised treatment for IBS.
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
