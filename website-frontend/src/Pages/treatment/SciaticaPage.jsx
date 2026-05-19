import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"

export function SciaticaPage() {
  const sciaticaFaqs = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Sciatica?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Sciatica is a condition characterized by pain that radiates along the path of the sciatic nerve, which runs from the lower back through the hips and buttocks and down each leg."
        }
      },
      {
        "@type": "Question",
        "name": "What are the common symptoms of Sciatica?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Common symptoms include lower back pain, pain radiating to one leg, burning or shooting pain, numbness, tingling, and weakness in the affected leg."
        }
      },
      {
        "@type": "Question",
        "name": "Can Sciatica be treated without surgery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, Sciatica can often be treated naturally without surgery through homeopathic treatments, lifestyle changes, and proper management which focus on long-term nerve healing."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Sciatica Treatment in Greater Noida | Dr. Kapil Singh"
        description="Permanent relief from Sciatica pain without surgery. Consult Dr. Kapil."
        keywords="Sciatica Treatment, Sciatic Nerve Pain, Lower Back Pain, Leg Pain, Chronic Sciatica, Homeopathy for Sciatica"
        canonical="https://www.kanishkhomeopathy.com/treatment/sciatica-pain-relief-greater-noida"
        jsonLd={sciaticaFaqs}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Effective Sciatica Treatment in Greater Noida West</h1>
            <p className="fs-5 text-muted">
              Learn about Sciatica, its symptoms, causes, diagnosis,
              and effective natural treatment options for long-lasting nerve pain relief.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Sciatica?</h2>
            <p className="fs-5 text-muted">
              Sciatica is a condition characterized by pain that radiates along the path of the sciatic nerve,
              which runs from the lower back through the hips, buttocks, and down each leg. It usually occurs
              when the sciatic nerve is compressed due to a herniated disc, bone spur, or spinal narrowing.
              Sciatica can be acute or chronic and may significantly affect daily activities.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Symptoms</h2>

            <div className="row g-4">
              {[
                "Lower back pain",
                "Pain radiating to one leg",
                "Burning or shooting pain",
                "Numbness or tingling in the leg",
                "Weakness in affected leg or foot",
                "Pain worsens while sitting",
                "Difficulty standing or walking",
                "Reduced mobility"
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
            <h2 className="fw-bold mb-3">Causes of Sciatica</h2>
            <p className="fs-5 text-muted">
              Sciatica can develop due to various underlying conditions, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Herniated or slipped disc</li>
              <li>Spinal stenosis</li>
              <li>Degenerative disc disease</li>
              <li>Spondylolisthesis</li>
              <li>Prolonged sitting or poor posture</li>
              <li>Obesity or excess body weight</li>
              <li>Injury or trauma to the spine</li>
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
                  desc: "Checking reflexes, muscle strength, and pain response."
                },
                {
                  title: "Medical History Review",
                  desc: "Evaluating pain pattern, duration, and triggers."
                },
                {
                  title: "X-ray",
                  desc: "Helps detect bone spurs or spinal alignment issues."
                },
                {
                  title: "MRI or CT Scan",
                  desc: "Used to identify nerve compression or disc problems."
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
              <li>Rest and avoiding activities that worsen pain.</li>
              <li>Hot or cold compress for pain relief.</li>
              <li>Regular stretching and gentle exercises.</li>
              <li>Maintaining proper posture.</li>
              <li>Homeopathic treatment for long-term nerve healing.</li>
              <li>Weight management to reduce spinal pressure.</li>
              <li>Stress management and adequate sleep.</li>
              <li>Consult for related issues like <Link to="/treatment/joint-pain-arthritis-homeopathy/">Joint Pains & Arthritis</Link>.</li>
            </ul>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">Frequently Asked Questions</h2>
            <div className="row justify-content-center">
              <div className="col-md-8">
                <div className="mb-4">
                  <h5 className="fw-bold">What is Sciatica?</h5>
                  <p className="text-muted">Sciatica is a condition characterized by pain that radiates along the path of the sciatic nerve, which runs from the lower back through the hips and buttocks and down each leg.</p>
                </div>
                <div className="mb-4">
                  <h5 className="fw-bold">What are the common symptoms of Sciatica?</h5>
                  <p className="text-muted">Common symptoms include lower back pain, pain radiating to one leg, burning or shooting pain, numbness, tingling, and weakness in the affected leg.</p>
                </div>
                <div className="mb-4">
                  <h5 className="fw-bold">Can Sciatica be treated without surgery?</h5>
                  <p className="text-muted">Yes, Sciatica can often be treated naturally without surgery through homeopathic treatments, lifestyle changes, and proper management which focus on long-term nerve healing.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

            <Appoinmentform/>    

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Sciatic Nerve Pain?</h2>
            <p className="fs-5 mb-3">
              Experience gentle, natural, and long-lasting relief from Sciatica.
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
