import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"


export function LifestyleDisordersPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Lifestyle Disorders Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/lifestyle-disorders-diabetes-hypertension/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can homeopathy help manage diabetes and hypertension?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathy can help manage lifestyle disorders like diabetes and hypertension by addressing the root cause and improving overall metabolic health."
        }
      },
      {
        "@type": "Question",
        "name": "Is homeopathic treatment for lifestyle disorders safe?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathic remedies are natural, safe, and do not cause harmful side effects, making them ideal for long-term management of lifestyle disorders."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Diabetes & Hypertension Management"
        description="Manage blood pressure and sugar levels naturally. Holistic lifestyle disorder care."
        keywords="Lifestyle Disorders Treatment, Chronic Lifestyle Diseases, Diabetes, Obesity, Hypertension, Stress Disorders, Homeopathy Treatment"
        canonical="https://www.kanishkhomeopathy.com/treatment/lifestyle-disorders-diabetes-hypertension/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Holistic Management of Lifestyle Disorders with Homeopathy</h1>
            <p className="fs-5 text-muted">
              Learn about lifestyle disorders, their symptoms, causes, diagnosis, and effective
              natural treatment options to improve overall health and quality of life.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What are Lifestyle Disorders?</h2>
            <p className="fs-5 text-muted">
              Lifestyle disorders are health conditions that primarily develop due to unhealthy
              lifestyle habits such as poor diet, lack of physical activity, stress, inadequate sleep,
              and substance use. These disorders often progress slowly and may become chronic if not
              managed properly, affecting both physical and mental well-being.
            </p>
            <p className="fs-5 text-muted">
              To learn more about our holistic healing philosophy, please visit our <Link to="/about">About Us</Link> page.
            </p>

          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Symptoms</h2>

            <div className="row g-4">
              {[
                "Persistent fatigue and weakness",
                "Unexplained weight gain or loss",
                "High blood pressure",
                "Irregular blood sugar levels",
                "Digestive problems",
                "Chronic stress or anxiety",
                "Sleep disturbances",
                "Frequent headaches or body pain"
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
            <h2 className="fw-bold mb-3">Causes of Lifestyle Disorders</h2>
            <p className="fs-5 text-muted">
              Lifestyle disorders are mainly caused by long-term unhealthy habits and environmental factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Sedentary lifestyle or lack of exercise</li>
              <li>Unhealthy diet and processed foods</li>
              <li>Chronic stress and mental pressure</li>
              <li>Poor sleep patterns</li>
              <li>Smoking or excessive alcohol consumption</li>
              <li>Obesity and metabolic imbalance</li>
              <li>Genetic susceptibility</li>
            </ul>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How are Lifestyle Disorders Diagnosed?</h2>

            <div className="row g-4">
              {[
                {
                  title: "Detailed Medical History",
                  desc: "Reviewing lifestyle habits, diet, stress levels, and family history."
                },
                {
                  title: "Physical Examination",
                  desc: "Checking weight, blood pressure, and overall physical health."
                },
                {
                  title: "Blood Tests",
                  desc: "Assessing sugar levels, cholesterol, and metabolic health."
                },
                {
                  title: "Lifestyle Assessment",
                  desc: "Evaluating daily routine, physical activity, and sleep patterns."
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
              <li>Adopting a balanced and nutritious diet.</li>
              <li>Regular physical activity and exercise.</li>
              <li>Stress management through relaxation techniques.</li>
              <li>Maintaining healthy sleep habits.</li>
              <li>Weight management and lifestyle modification.</li>
              <li>Homeopathic treatment for holistic and long-term relief.</li>
              <li>Regular health monitoring and follow-ups.</li>
            </ul>
          </div>
        </section>


        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Facing Health Issues Due to Lifestyle?</h2>
            <p className="fs-5 mb-3">
              Take control of your health with personalized and natural lifestyle disorder management.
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
