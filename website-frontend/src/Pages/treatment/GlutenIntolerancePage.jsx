import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx'
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function GlutenIntolerancePage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Gluten Intolerance Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/gluten-intolerance" }
    ]
  };

  return (
    <>
      <SEO
        title="Gluten Intolerance Symptoms, Causes & Treatment | Kanishk Homeopathy"
        description="Learn about gluten intolerance including symptoms, causes, diagnosis, and management. Kanishk Homeopathy offers natural and personalised care for digestive health in Greater Noida West."
        keywords="Gluten Intolerance, Gluten Sensitivity Symptoms, Non Celiac Gluten Sensitivity, Digestive Problems Gluten, Gluten Intolerance Treatment, Natural Treatment for Gluten Intolerance, Homeopathy for Gluten Sensitivity, Kanishk Homeopathy"
        canonical="https://www.kanishkhomeopathy.com/treatment/gluten-intolerance"
        jsonLd={breadcrumb}
      />


      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Gluten Intolerance</h1>
            <p className="fs-5 text-muted">
              Understand the symptoms, causes, diagnosis, and management of gluten intolerance to improve your digestive health.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Gluten Intolerance?</h2>
            <p className="fs-5 text-muted">
              Gluten intolerance, also known as non-celiac gluten sensitivity, is a condition
              where the body reacts negatively to foods that contain gluten. Unlike celiac
              disease, gluten intolerance does not damage the small intestine but can cause
              significant discomfort and long-term symptoms.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>
            <div className="row g-4">
              {[
                "Bloating & Gas",
                "Abdominal Pain",
                "Diarrhoea or Constipation",
                "Fatigue & Low Energy",
                "Headaches or Migraines",
                "Brain Fog",
                "Skin Rashes",
                "Joint or Muscle Pain",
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
            <h2 className="fw-bold mb-3">Causes of Gluten Intolerance</h2>
            <p className="fs-5 text-muted">
              The exact cause is still being researched, but gluten intolerance is believed
              to be linked with immune system reactions, genetics, and digestive sensitivity.
              Consuming gluten-containing foods like wheat, barley, and rye often triggers
              symptoms.
            </p>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>

            <div className="row g-4">
              {[
                {
                  title: "Medical History",
                  desc: "Your doctor reviews symptoms, diet habits, and family background."
                },
                {
                  title: "Blood Tests",
                  desc: "To rule out celiac disease and wheat allergy."
                },
                {
                  title: "Elimination Diet",
                  desc: "A gluten-free diet trial to check if symptoms improve."
                },
                {
                  title: "Response Monitoring",
                  desc: "Symptoms are tracked after reintroducing gluten."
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

        {/* MANAGEMENT SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>
            <ul className="fs-5 text-muted">
              <li>Avoid foods containing wheat, barley, rye, and products made from them.</li>
              <li>Follow a structured gluten-free diet recommended by a specialist.</li>
              <li>Monitor food labels carefully to avoid hidden gluten.</li>
              <li>Consider nutritional supplements if you have deficiencies.</li>
              <li>Regular follow-ups with a gastroenterologist or dietician.</li>
            </ul>
          </div>
        </section>
                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="gluten-intolerance" />

        <DosAndDonts disease="gluten-intolerance" />


        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Need Help Managing Gluten Intolerance?</h2>
            <p className="fs-5 mb-3">
              Consult our experts for diagnosis, personalised diet plans, and long-term management.
            </p>
            <Link className="btn btn-dark btn-lg px-4" to="/"
              state={{ scrollTo: 'appointment-form' }} >Book a Consultation</Link>
          </div>
        </section>

      </div>
    </>
  );
}
