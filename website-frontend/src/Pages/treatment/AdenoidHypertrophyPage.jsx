import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import adenoidImg from "../../assets/img/adenoid_treatment_kids.webp";

export function AdenoidHypertrophyPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Adenoid Hypertrophy Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/adenoid-hypertrophy-children-homeopathy/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Adenoid Hypertrophy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Adenoid Hypertrophy refers to the abnormal enlargement of the adenoid glands, which are located behind the nose and play a role in immune defense during early childhood."
        }
      },
      {
        "@type": "Question",
        "name": "What are the common symptoms of Adenoid Hypertrophy in children?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Common symptoms include mouth breathing, nasal blockage, snoring, sleep disturbances, frequent ear infections, and recurrent colds."
        }
      },
      {
        "@type": "Question",
        "name": "Can Adenoids be treated without surgery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, safe and effective homeopathic medicines can help reduce adenoid size naturally and avoid surgery."
        }
      },
      {
        "@type": "Question",
        "name": "How is Adenoid Hypertrophy diagnosed?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Diagnosis involves physical examination, medical history review, and sometimes nasal endoscopy or X-ray of the nasopharynx."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Adenoids Treatment for Children"
        description="Avoid surgery for childhood adenoids. Safe, sweet, and effective homeopathic medicines."
        keywords="Adenoid Hypertrophy Treatment, Enlarged Adenoids, Mouth Breathing in Children, Snoring Child, Homeopathy for Adenoids"
        canonical="https://www.kanishkhomeopathy.com/treatment/adenoid-hypertrophy-children-homeopathy/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Adenoid Hypertrophy Treatment for Kids Without Surgery</h1>
            <p className="fs-5 text-muted">
              Learn about Adenoid Hypertrophy, its symptoms, causes, diagnosis,
              and effective natural treatment options for better breathing and ENT health.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <h2 className="fw-bold mb-3">What is Adenoid Hypertrophy?</h2>
                <p className="fs-5 text-muted">
                  Adenoid Hypertrophy refers to the abnormal enlargement of the adenoid glands, which
                  are located behind the nose and play a role in immune defense during early childhood.
                  When enlarged, adenoids can block airflow through the nasal passages, leading to
                  breathing difficulties, recurrent infections, and sleep disturbances, especially
                  in children.
                </p>
                <p className="fs-5 text-muted">
                  For more information on pediatric wellness, visit our <Link to="/treatment/pediatric-homeopathy-child-healthcare/">Child Healthcare</Link> page.
                </p>
              </div>
              <div className="col-lg-6 text-center">
                <img
                  src={adenoidImg}
                  alt="Adenoid hypertrophy treatment for kids without surgery"
                  className="img-fluid rounded shadow"
                  style={{ maxHeight: "400px" }}
                />
              </div>
            </div>
          </div>
        </section>


        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Symptoms</h2>

            <div className="row g-4">
              {[
                "Mouth breathing",
                "Nasal blockage or congestion",
                "Snoring during sleep",
                "Sleep disturbances or apnea",
                "Nasal speech (hyponasal voice)",
                "Frequent ear infections",
                "Recurrent colds and throat infections",
                "Difficulty swallowing"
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
            <h2 className="fw-bold mb-3">Causes of Adenoid Hypertrophy</h2>
            <p className="fs-5 text-muted">
              Adenoid enlargement can occur due to several factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Recurrent upper respiratory infections</li>
              <li>Allergic reactions</li>
              <li>Chronic sinus or nasal infections</li>
              <li>Exposure to pollution or passive smoking</li>
              <li>Weak immunity</li>
              <li>Genetic predisposition</li>
              <li>Frequent colds in early childhood</li>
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
                  desc: "Evaluating breathing pattern and mouth breathing habits."
                },
                {
                  title: "Medical History Review",
                  desc: "Assessing frequency of infections and sleep problems."
                },
                {
                  title: "Nasal Endoscopy",
                  desc: "Direct visualization of enlarged adenoids if required."
                },
                {
                  title: "X-ray of Nasopharynx",
                  desc: "Used to assess the size of adenoids in children."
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
              <li>Managing allergies and recurrent infections.</li>
              <li>Improving immunity through balanced nutrition.</li>
              <li>Avoiding exposure to smoke and pollution.</li>
              <li>Ensuring proper sleep and breathing hygiene.</li>
              <li>Homeopathic treatment to reduce adenoid size naturally. Read our <Link to="/blog/respiratory-diseases-homeopathy">Respiratory Diseases Blog</Link> for more details.</li>
              <li>Monitoring hearing and ear health.</li>
              <li>Regular follow-ups to track improvement.</li>
            </ul>
          </div>
        </section>
        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Is Your Child Facing Breathing Issues?</h2>
            <p className="fs-5 mb-3">
              Get safe, gentle, and effective treatment for Adenoid Hypertrophy without surgery.
            </p>

            <Link
              className="btn btn-dark btn-lg px-4"
              to="/"
              state={{ scrollTo: "appointment-form" }}
            >
              Book a Consultation
            </Link>
          </div>
        </section>

      </div>
    </>
  );
}
