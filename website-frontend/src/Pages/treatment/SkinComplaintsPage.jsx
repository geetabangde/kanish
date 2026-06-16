import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"

export function SkinComplaintsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Skin Diseases Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/skin-diseases-psoriasis-eczema/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can homeopathy treat chronic skin diseases like Psoriasis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathy provides a permanent and natural cure for chronic skin diseases like Psoriasis and Eczema by treating the root cause."
        }
      },
      {
        "@type": "Question",
        "name": "How safe is homeopathic treatment for skin allergies?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathic medicines are safe, gentle, and free from side effects, making them ideal for treating sensitive skin allergies and infections."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to stop allopathic creams while taking homeopathy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It is generally advised to follow the doctor's guidance, but homeopathy aims to reduce dependency on suppressive creams over time."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Psoriasis & Eczema Treatment in Greater Noida West"
        description="Permanent cure for chronic skin diseases. Safe & natural medicines."
        keywords="Skin Complaints Treatment, Skin Disorders, Skin Allergy, Eczema, Psoriasis, Acne Treatment, Homeopathy for Skin Problems"
        canonical="https://www.kanishkhomeopathy.com/treatment/skin-diseases-psoriasis-eczema/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Expert Homeopathic Doctor for Skin Diseases</h1>
            <p className="fs-5 text-muted">
              Learn about common skin complaints, their causes, symptoms, diagnosis,
              and natural treatment options for healthy, glowing skin.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What are Skin Complaints?</h2>
            <p className="fs-5 text-muted">
              Skin complaints refer to a wide range of conditions affecting the skin, hair,
              and nails. These may include infections, allergies, inflammatory conditions,
              and chronic disorders. Skin problems can impact physical comfort, appearance,
              and overall confidence, and may be influenced by internal health and lifestyle.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Symptoms</h2>

            <div className="row g-4">
              {[
                "Itching and irritation",
                "Redness or inflammation",
                "Rashes or eruptions",
                "Dry, flaky, or scaly skin",
                "Acne or pimples",
                "Swelling or hives",
                "Skin discoloration",
                "Cracks or oozing lesions"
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
            <h2 className="fw-bold mb-3">Causes of Skin Complaints</h2>
            <p className="fs-5 text-muted">
              Skin problems can arise due to multiple internal and external factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Allergies to food, chemicals, or cosmetics</li>
              <li>Hormonal imbalance</li>
              <li>Stress and emotional factors</li>
              <li>Infections (bacterial, fungal, viral)</li>
              <li>Poor hygiene or excessive sweating</li>
              <li>Genetic predisposition</li>
              <li>Environmental pollution and climate changes</li>
            </ul>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How are Skin Complaints Diagnosed?</h2>

            <div className="row g-4">
              {[
                {
                  title: "Clinical Examination",
                  desc: "Visual inspection of skin condition and lesion patterns."
                },
                {
                  title: "Medical History Review",
                  desc: "Understanding triggers, allergies, and lifestyle factors."
                },
                {
                  title: "Allergy Testing",
                  desc: "Identifies allergens causing skin reactions."
                },
                {
                  title: "Skin Tests or Biopsy",
                  desc: "Used for persistent or unclear skin conditions."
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
              <li>Identify and avoid triggering factors.</li>
              <li>Maintain proper skin hygiene and hydration.</li>
              <li>Use gentle, skin-friendly products.</li>
              <li>Follow a nutritious, balanced diet.</li>
              <li>Manage stress through lifestyle changes.</li>
              <li>Homeopathic treatment for root-cause healing.</li>
              <li>Long-term care to prevent recurrence.</li>
            </ul>
          </div>
        </section>
        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Concerned About Your Skin Health?</h2>
            <p className="fs-5 mb-3">
              Get personalized, natural, and long-lasting treatment for skin complaints.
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
