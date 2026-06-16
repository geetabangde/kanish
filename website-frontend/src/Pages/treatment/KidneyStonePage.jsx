import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"

export function KidneyStonePage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Kidney Stone Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/homeopathy-kidney-stone-removal/" }
    ]
  };

  return (
    <>
      <SEO
        title="Best Kidney Stone Homeopathic Doctor in Greater Noida West"
        description="Clear kidney stones naturally without surgery. High success rate."
        keywords="Kidney Stone Treatment, Renal Calculi, Kidney Pain, Urinary Stones, Homeopathy for Kidney Stones"
        canonical="https://www.kanishkhomeopathy.com/treatment/homeopathy-kidney-stone-removal/"
        jsonLd={[{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Can kidney stones be dissolved without surgery?",
              "acceptedAnswer": { "@type": "Answer", "text": "Yes, homeopathy offers effective non-surgical treatment to help dissolve and pass kidney stones naturally." }
            }
          ]
        }, breadcrumb]}
      />
      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Painless Kidney Stone Treatment without Surgery</h1>
            <p className="fs-5 text-muted">
              Understand Kidney Stones, their causes, symptoms, diagnosis,
              and natural treatment options for pain-free recovery.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is a Kidney Stone?</h2>
            <p className="fs-5 text-muted">
              Kidney Stones, also known as renal calculi, are hard deposits made of minerals and
              salts that form inside the kidneys. They develop when urine becomes concentrated,
              allowing minerals to crystallize and stick together. Kidney stones can vary in size
              and may cause severe pain when passing through the urinary tract.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Symptoms</h2>

            <div className="row g-4">
              {[
                "Severe pain in the back or side",
                "Pain radiating to lower abdomen or groin",
                "Painful or burning urination",
                "Blood in urine",
                "Frequent urge to urinate",
                "Nausea and vomiting",
                "Cloudy or foul-smelling urine",
                "Fever and chills (if infection present)"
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
            <h2 className="fw-bold mb-3">Causes of Kidney Stones</h2>
            <p className="fs-5 text-muted">
              Kidney stones can form due to several factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Low water intake or dehydration</li>
              <li>High intake of salt or protein-rich diet</li>
              <li>Excess calcium or uric acid in urine</li>
              <li>Obesity or metabolic disorders</li>
              <li>Family history of kidney stones</li>
              <li>Urinary tract infections</li>
              <li>Certain medical conditions and medications</li>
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
                  title: "Urine Test",
                  desc: "Detects blood, infection, or stone-forming minerals."
                },
                {
                  title: "Blood Test",
                  desc: "Checks kidney function and mineral levels."
                },
                {
                  title: "Ultrasound",
                  desc: "Identifies stones and blockage in kidneys."
                },
                {
                  title: "CT Scan",
                  desc: "Provides detailed images of stone size and location."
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
              <li>Drinking plenty of water to flush stones naturally.</li>
              <li>Reducing salt and animal protein intake.</li>
              <li>Maintaining a healthy body weight.</li>
              <li>Pain management during stone passage.</li>
              <li>Preventive dietary and lifestyle changes.</li>
              <li>Homeopathic treatment to dissolve and prevent stones.</li>
              <li>Regular follow-ups to avoid recurrence.</li>
              <li>
                Related Treatment: <Link to="/treatment/gallbladder-stone-homeopathy/">Gall Stone Homeopathic Treatment</Link>
              </li>
            </ul>
          </div>
        </section>

        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Suffering from Kidney Stone Pain?</h2>
            <p className="fs-5 mb-3">
              Get safe, effective, and non-surgical treatment for Kidney Stones with personalized care.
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
