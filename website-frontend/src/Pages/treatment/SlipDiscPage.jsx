import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import slipDiscImg from "../../assets/img/slip_disc_recovery.webp";

export function SlipDiscPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Slip Disc Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/slip-disc-recovery-without-surgery/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Slip Disc?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Slip Disc, medically known as a herniated or prolapsed disc, occurs when the soft inner portion of an intervertebral disc bulges or slips out through its outer layer, potentially pressing on nearby nerves."
        }
      },
      {
        "@type": "Question",
        "name": "What are the common symptoms of a Slip Disc?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Common symptoms include severe lower back or neck pain, pain radiating to arms or legs (sciatica), numbness, tingling, muscle weakness, and difficulty bending."
        }
      },
      {
        "@type": "Question",
        "name": "Can Slip Disc be treated without surgery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, many cases of Slip Disc can be effectively managed with natural homeopathic treatments, physiotherapy, and lifestyle adjustments, helping patients avoid surgery."
        }
      },
      {
        "@type": "Question",
        "name": "How is Slip Disc diagnosed?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Diagnosis typically involves a physical examination, medical history review, and imaging tests like MRI or CT scans to confirm disc herniation."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Slip Disc Treatment Without Surgery"
        description="Effective recovery for Slip Disc and sciatica pain. Avoid surgery with natural healing."
        keywords="Slip Disc Treatment, Herniated Disc, Disc Prolapse, Sciatica Pain, Back Pain Treatment, Homeopathy for Slip Disc"
        canonical="https://www.kanishkhomeopathy.com/treatment/slip-disc-recovery-without-surgery/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Slip Disc & Herniated Disc Recovery</h1>
            <p className="fs-5 text-muted">
              Learn about Slip Disc, its symptoms, causes, diagnosis,
              and effective natural treatment options for back and nerve pain.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <h2 className="fw-bold mb-3">What is Slip Disc?</h2>
                <p className="fs-5 text-muted">
                  Slip Disc, medically known as a herniated or prolapsed disc, occurs when the soft
                  inner portion of an intervertebral disc bulges or slips out through its outer layer.
                  This can put pressure on nearby nerves, causing pain, numbness, or weakness. Slip
                  Disc commonly affects the lower back and neck regions.
                </p>
                <p className="fs-5 text-muted">
                  If you are experiencing neck pain associated with spinal issues, you may also want to read about <Link to="/treatment/cervical-spondylosis-neck-pain/">Cervical Spondylosis</Link>.
                </p>
              </div>
              <div className="col-lg-6 text-center">
                <img
                  src={slipDiscImg}
                  alt="Slip disc recovery without surgery homeopathy"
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
                "Severe lower back or neck pain",
                "Pain radiating to arms or legs",
                "Numbness or tingling sensation",
                "Muscle weakness",
                "Difficulty bending or standing",
                "Pain worsens on movement",
                "Sciatic pain (leg pain)",
                "Reduced spinal flexibility"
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
            <h2 className="fw-bold mb-3">Causes of Slip Disc</h2>
            <p className="fs-5 text-muted">
              Slip Disc can develop due to several contributing factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Age-related disc degeneration</li>
              <li>Poor posture or prolonged sitting</li>
              <li>Heavy lifting or sudden strain</li>
              <li>Obesity or excess body weight</li>
              <li>Lack of physical activity</li>
              <li>Spinal injury or trauma</li>
              <li>Repetitive stress on the spine</li>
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
                  desc: "Assessing pain, reflexes, muscle strength, and nerve function."
                },
                {
                  title: "Medical History Review",
                  desc: "Understanding pain onset, posture habits, and injury history."
                },
                {
                  title: "MRI Scan",
                  desc: "Confirms disc herniation and nerve compression."
                },
                {
                  title: "CT Scan or X-ray",
                  desc: "Used to rule out other spinal conditions."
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
              <li>Maintaining correct posture during daily activities.</li>
              <li>Avoiding heavy lifting and sudden movements.</li>
              <li>Regular physiotherapy and gentle exercises.</li>
              <li>Weight management to reduce spinal pressure.</li>
              <li>Applying hot or cold compresses for pain relief.</li>
              <li>Homeopathic treatment for long-term recovery.</li>
              <li>Adequate rest and stress management.</li>
            </ul>
          </div>
        </section>
        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Back or Nerve Pain?</h2>
            <p className="fs-5 mb-3">
              Get personalized, gentle, and effective treatment for Slip Disc without surgery.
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
