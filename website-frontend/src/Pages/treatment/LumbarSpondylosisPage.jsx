import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"

export function LumbarSpondylosisPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Lumbar Spondylosis Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/lumbar-spondylosis" }
    ]
  };

  return (
    <>
      <SEO
        title="Lumbar Spondylosis Causes, Symptoms & Natural Treatment | Kanishk Homeopathy"
        description="Learn about Lumbar Spondylosis, its causes, symptoms, diagnosis, and natural homeopathic treatment options for long-term back pain relief."
        keywords="Lumbar Spondylosis Treatment, Lower Back Pain, Spine Degeneration, Spondylosis Homeopathy, Chronic Back Pain, Natural Spine Care"
        canonical="https://www.kanishkhomeopathy.com/treatment/lumbar-spondylosis"
        jsonLd={breadcrumb}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Lumbar Spondylosis</h1>
            <p className="fs-5 text-muted">
              Understand Lumbar Spondylosis, its symptoms, causes, diagnosis, and effective natural
              treatment options for chronic lower back pain and stiffness.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Lumbar Spondylosis?</h2>
            <p className="fs-5 text-muted">
              Lumbar Spondylosis is a degenerative condition of the lower spine caused by age-related
              wear and tear of the vertebrae and intervertebral discs. It commonly leads to chronic
              lower back pain, stiffness, and restricted movement. In advanced cases, it may compress
              spinal nerves, causing pain to radiate to the legs.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Symptoms</h2>

            <div className="row g-4">
              {[
                "Chronic lower back pain",
                "Morning stiffness in the back",
                "Pain radiating to hips or legs",
                "Difficulty bending or twisting",
                "Muscle spasms in lower back",
                "Numbness or tingling in legs",
                "Reduced spinal flexibility",
                "Pain worsens with prolonged standing or sitting"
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
            <h2 className="fw-bold mb-3">Causes of Lumbar Spondylosis</h2>
            <p className="fs-5 text-muted">
              Lumbar Spondylosis develops due to multiple contributing factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Age-related degeneration of spinal discs</li>
              <li>Poor posture or prolonged sitting</li>
              <li>Obesity or excess body weight</li>
              <li>Lack of physical activity</li>
              <li>Previous spinal injury</li>
              <li>Repetitive strain or heavy lifting</li>
              <li>Genetic predisposition</li>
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
                  desc: "Assessment of spinal mobility, pain points, and nerve involvement."
                },
                {
                  title: "Medical History Review",
                  desc: "Understanding lifestyle, posture habits, and pain duration."
                },
                {
                  title: "X-ray Imaging",
                  desc: "Detects disc space narrowing and bone spurs."
                },
                {
                  title: "MRI or CT Scan",
                  desc: "Evaluates nerve compression and disc degeneration."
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
              <li>Maintaining correct posture while sitting and standing.</li>
              <li>Regular stretching and strengthening exercises.</li>
              <li>Weight management to reduce spinal load.</li>
              <li>Heat therapy to relieve stiffness and pain.</li>
              <li>Homeopathic treatment for long-term pain relief.</li>
              <li>Stress management and adequate rest.</li>
              <li>Avoiding heavy lifting and sudden movements.</li>
            </ul>
          </div>
        </section>

        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Suffering from Chronic Back Pain?</h2>
            <p className="fs-5 mb-3">
              Get personalized, gentle, and effective treatment for Lumbar Spondylosis.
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

