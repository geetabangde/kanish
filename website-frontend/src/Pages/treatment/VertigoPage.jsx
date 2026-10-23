import React from "react";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx'

export function VertigoPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Vertigo Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/vertigo" }
    ]
  };

  return (
    <>
        <SEO
          title="Vertigo Treatment in Greater Noida West | Kanishk Homeopathy"
          description="Specialized vertigo & dizziness treatment in Greater Noida West. Address BPPV, inner ear disorders, and balance issues safely with Dr. Kapil Singh. Book now."
          keywords="Vertigo Treatment, Dizziness Symptoms, Inner Ear Treatment, BPPV Homeopathy, Balance Disorder Treatment"
          canonical="https://kanishkhomeopathy.com/treatment/vertigo"
          jsonLd={breadcrumb}
        />
    

    <div className="bg-light text-dark">

      {/* HERO SECTION */}
      <section className="py-5 bg-white border-bottom">
        <div className="container text-center">
          <h1 className="display-5 fw-bold mb-3">Vertigo</h1>
          <p className="fs-5 text-muted">
            Learn about the symptoms, causes, diagnosis, and treatment options for vertigo to reduce dizziness and improve balance.
          </p>
        </div>
      </section>

      {/* WHAT IS SECTION */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold mb-3">What is Vertigo?</h2>
          <p className="fs-5 text-muted">
            Vertigo is a sensation that you or your surroundings are spinning or moving, even when you are still. 
            It is usually caused by inner ear or balance system disorders. Vertigo can lead to nausea, imbalance, 
            and difficulty standing or walking.
          </p>
        </div>
      </section>

      {/* SYMPTOMS */}
      <section className="py-5 bg-white border-top border-bottom">
        <div className="container">
          <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

          <div className="row g-4">
            {[
              "Spinning Sensation",
              "Loss of Balance",
              "Nausea or Vomiting",
              "Head Heaviness",
              "Ringing in the Ears",
              "Blurred Vision",
              "Difficulty Standing or Walking",
              "Sweating or Anxiety During Episodes"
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
          <h2 className="fw-bold mb-3">Causes of Vertigo</h2>
          <p className="fs-5 text-muted">
            Vertigo is commonly caused by issues in the inner ear or disturbances in body balance mechanisms. 
            Major causes include:
          </p>

          <ul className="fs-5 text-muted">
            <li>BPPV (Benign Paroxysmal Positional Vertigo)</li>
            <li>Inner ear infection or inflammation</li>
            <li>Meniere’s disease</li>
            <li>Migraine-related vertigo</li>
            <li>Head or neck injury</li>
            <li>Low blood pressure</li>
            <li>Anemia or dehydration</li>
            <li>Stress and lack of sleep</li>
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
                title: "Physical & Balance Examination",
                desc: "Checking balance, eye movements, and dizziness triggers."
              },
              {
                title: "Dix-Hallpike Test",
                desc: "A specific test used to diagnose BPPV."
              },
              {
                title: "Hearing Tests",
                desc: "To detect inner ear–related issues."
              },
              {
                title: "MRI or CT Scan",
                desc: "Recommended if symptoms are severe or persistent."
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
            <li>Avoid sudden head movements.</li>
            <li>Stay hydrated to prevent dizziness episodes.</li>
            <li>Perform vestibular exercises (balance training).</li>
            <li>Follow Epley Maneuver for BPPV cases.</li>
            <li>Avoid excessive stress, screen time, and lack of sleep.</li>
            <li>Homeopathic medicines can help reduce recurrence and symptoms.</li>
            <li>Seek medical attention if vertigo is persistent or severe.</li>
          </ul>
        </div>
      </section>
                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="vertigo" />

        <DosAndDonts disease="vertigo" />


      {/* CTA SECTION */}
      <section className="py-5 bg-warning text-dark text-center">
        <div className="container">
          <h2 className="fw-bold mb-2">Experiencing Frequent Dizziness?</h2>
          <p className="fs-5 mb-3">
            Get expert guidance, personalised treatment, and long-term vertigo management.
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
