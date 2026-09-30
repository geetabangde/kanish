import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";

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
      { "@type": "Question", "name": "Can homeopathy treat chronic skin diseases like psoriasis?", "acceptedAnswer": { "@type": "Answer", "text": "Homeopathy is commonly used to help manage chronic skin complaints by reducing flare-ups, easing itching, and supporting the body over time. Results vary from person to person, so a personalized plan is important." } },
      { "@type": "Question", "name": "What causes skin complaints to keep coming back?", "acceptedAnswer": { "@type": "Answer", "text": "Repeated skin problems are often linked to triggers such as allergies, stress, infections, food sensitivities, climate changes, or harsh products. Sometimes an underlying health issue keeps the skin inflamed." } },
      { "@type": "Question", "name": "How safe is homeopathic treatment for skin allergies?", "acceptedAnswer": { "@type": "Answer", "text": "Many patients look for gentle treatment when their skin is sensitive or irritated. A proper diagnosis is still important, especially if the rash is spreading, painful, infected, or persistent." } },
      { "@type": "Question", "name": "Do I need to stop allopathic creams while taking homeopathy?", "acceptedAnswer": { "@type": "Answer", "text": "Do not stop prescribed creams on your own. Some patients may need a combined plan, and the safest approach is to follow your doctor's guidance." } },
      { "@type": "Question", "name": "How long does it take to see improvement in skin problems?", "acceptedAnswer": { "@type": "Answer", "text": "Minor irritation may settle quickly, while chronic conditions like psoriasis or eczema often take longer because the skin barrier and immune response need time to calm down." } },
      { "@type": "Question", "name": "When should I get my skin checked by a specialist?", "acceptedAnswer": { "@type": "Answer", "text": "You should see a specialist if itching, redness, scaling, or rashes keep returning, spread quickly, or affect sleep and daily life. Immediate care is important if there is pus, fever, swelling, or severe pain." } }
    ]
  };

  const patientFaqs = [
    {
      q: "Why do skin complaints flare up again and again?",
      a: "Skin flare-ups often repeat because of triggers like stress, dust, weather, soaps, food sensitivities, sweating, or an underlying immune tendency."
    },
    {
      q: "Why does homeopathy work for skin complaints?",
      a: "Homeopathy is used to support the body's overall tendency toward balance. It aims to reduce recurrence, calm irritation, and treat the person along with the skin, not just the patch on the surface."
    },
    {
      q: "Can psoriasis and eczema both be helped?",
      a: "Yes, both conditions are often managed with individualized care that looks at itching, dryness, scaling, triggers, and the person's general health pattern."
    },
    {
      q: "What should I avoid during a skin flare-up?",
      a: "Avoid harsh soaps, scratching, heavy perfumes, and known trigger foods or products. Gentle skin care and trigger control can make treatment more effective."
    }
  ];

  return (
    <>
      <SEO
        title="Psoriasis & Eczema Treatment in Greater Noida West"
        description="Natural treatment for skin complaints, eczema, psoriasis, itching, and recurring rashes with personalized homeopathic care and trigger control."
        keywords="Skin Complaints Treatment, Skin Disorders, Skin Allergy, Eczema, Psoriasis, Acne Treatment, Homeopathy for Skin Problems"
        canonical="https://www.kanishkhomeopathy.com/treatment/skin-diseases-psoriasis-eczema/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Expert Homeopathic Doctor for Skin Diseases</h1>
            <p className="fs-5 text-muted">Learn about common skin complaints, their causes, symptoms, diagnosis, and natural treatment options for healthy, glowing skin.</p>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What are Skin Complaints?</h2>
            <p className="fs-5 text-muted">
              Skin complaints refer to a wide range of conditions affecting the skin, hair, and nails. These may include infections, allergies, inflammatory conditions, and chronic disorders. Skin problems can impact physical comfort, appearance, and overall confidence, and may be influenced by internal health and lifestyle.
            </p>
            <p className="fs-5 text-muted">
              Many people with eczema, psoriasis, hives, dry skin, or repeated itching notice that symptoms improve for a while and then return. This usually means the skin is reacting to an internal trigger, a habit, or an environmental factor. A good treatment plan needs both symptom relief and long-term trigger management. If you suffer specifically from Eczema, check out our dedicated <Link to="/treatment/eczema-atopic-dermatitis/">Eczema & Atopic Dermatitis Treatment</Link>.
            </p>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>
            <div className="row g-4">
              {["Itching and irritation", "Redness or inflammation", "Rashes or eruptions", "Dry, flaky, or scaly skin", "Acne or pimples", "Swelling or hives", "Skin discoloration", "Cracks or oozing lesions"].map((symptom, index) => (
                <div key={index} className="col-md-4 col-sm-6">
                  <div className="p-3 rounded shadow-sm bg-white h-100 border d-flex align-items-center">
                    <FaCheckCircle className="text-success me-3 fs-4 flex-shrink-0" />
                    <h6 className="fw-bold mb-0 text-dark">{symptom}</h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Causes of Skin Complaints</h2>
            <p className="fs-5 text-muted">Skin problems can arise due to multiple internal and external factors, including:</p>
            <ul className="fs-5 text-muted">
              <li>Allergies to food, chemicals, or cosmetics</li>
              <li>Hormonal imbalance</li>
              <li>Stress and emotional factors</li>
              <li>Infections (bacterial, fungal, viral)</li>
              <li>Poor hygiene or excessive sweating</li>
              <li>Genetic predisposition</li>
              <li>Environmental pollution and climate changes</li>
            </ul>
            <p className="fs-5 text-muted">
              The skin is often a reflection of what is happening inside the body. When digestion is poor, stress is high, or allergies keep returning, the skin may stay irritated for long periods. Identifying the trigger is important because the same rash can behave very differently from one person to another.
            </p>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How are Skin Complaints Diagnosed?</h2>
            <div className="row g-4">
              {[{ title: "Clinical Examination", desc: "Visual inspection of skin condition and lesion patterns." }, { title: "Medical History Review", desc: "Understanding triggers, allergies, and lifestyle factors." }, { title: "Allergy Testing", desc: "Identifies allergens causing skin reactions." }, { title: "Skin Tests or Biopsy", desc: "Used for persistent or unclear skin conditions." }].map((item, index) => (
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
            <p className="fs-5 text-muted">
              Why homeopathy works for skin complaints is that it does not focus only on surface relief. It is chosen to match the person's overall symptom pattern, which can help reduce flare-ups, ease itching, and support calmer skin over time.
            </p>
            <p className="fs-5 text-muted mt-3">
              If you are also experiencing hair thinning or scalp issues, read about our <Link to="/treatment/hair-fall-treatment-homeopathy/">Hair Fall Homeopathic Treatment</Link>.
            </p>
          </div>
        </section>

        <RelatedTreatmentsWidget currentId="skin-complaints" />

        <Appoinmentform />

        <section className="py-5 bg-white border-top">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Patient FAQs</h2>
            <div className="row g-4">
              {patientFaqs.map((item, index) => (
                <div key={index} className="col-md-6">
                  <div className="p-4 border rounded h-100 bg-light">
                    <h5 className="fw-bold">{item.q}</h5>
                    <p className="mb-0 text-muted">{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Concerned About Your Skin Health?</h2>
            <p className="fs-5 mb-3">Get personalized, natural, and long-lasting treatment for skin complaints.</p>
            <Link className="btn btn-dark btn-lg px-4" to="/" state={{ scrollTo: "appointment-form" }}>
              Book a Consultation
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
