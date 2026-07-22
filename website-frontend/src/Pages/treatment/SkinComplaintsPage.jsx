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
          "text": "People often search for a natural way to manage psoriasis and eczema because flare-ups can be frustrating and long lasting. Treatment usually focuses on identifying triggers, calming irritation, and supporting the body over time. Results vary from person to person, so a personalized plan is important for lasting control."
        }
      },
      {
        "@type": "Question",
        "name": "What causes skin complaints to keep coming back?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Repeated skin problems are often linked to triggers such as allergies, stress, infections, food sensitivities, climate changes, or harsh products. Sometimes an underlying health issue keeps the skin inflamed. Finding the trigger matters because the same rash or itching can keep returning unless the cause is addressed alongside symptom relief."
        }
      },
      {
        "@type": "Question",
        "name": "How safe is homeopathic treatment for skin allergies?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Many patients look for gentle treatment when their skin is sensitive, itchy, or easily irritated. A safe approach means using medicines and skincare that match the condition without making the skin worse. It is still wise to get a proper diagnosis, especially if the rash is spreading, painful, infected, or persistent."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to stop allopathic creams while taking homeopathy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "This is a common question, and the safest answer is to follow your doctor's guidance rather than stopping medicines on your own. Some creams control flare-ups quickly, while other long-term treatments may need review. A combined plan can help avoid rebound irritation and make the transition smoother if your doctor advises changes."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to see improvement in skin problems?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Skin complaints do not all improve at the same speed. Minor irritation may settle within days, while chronic conditions like psoriasis or eczema can take longer because the skin barrier and immune response need time to calm down. Consistency with treatment, trigger control, and follow-up care usually gives the best chance of steady improvement."
        }
      },
      {
        "@type": "Question",
        "name": "When should I get my skin checked by a specialist?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You should see a specialist if itching, redness, scaling, or rashes keep returning, spread quickly, or start affecting sleep and daily life. Immediate care is important if there is pus, fever, swelling, severe pain, or sudden worsening. Early evaluation helps confirm the cause and prevents small skin issues from becoming harder to manage."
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
