import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";

export function LeucorrhoeaTreatmentPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Leucorrhoea Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/leucorrhoea-homeopathy/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Is homeopathy safe for treating leucorrhoea?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, homeopathy is completely safe, gentle, and natural. It treats leucorrhoea without disrupting the delicate vaginal flora or causing any side effects, making it ideal for women of all ages." } },
      { "@type": "Question", "name": "How long does it take to cure white discharge with homeopathy?", "acceptedAnswer": { "@type": "Answer", "text": "Improvement is often seen within a few weeks of starting treatment. A complete cure depends on whether the discharge is due to an infection, hormonal imbalance, or stress, usually taking 2 to 4 months." } },
      { "@type": "Question", "name": "Can leucorrhoea cause backache and weakness?", "acceptedAnswer": { "@type": "Answer", "text": "Yes, chronic or severe leucorrhoea is frequently accompanied by lower back pain, pelvic heaviness, and extreme weakness or fatigue. Our homeopathic remedies address these associated symptoms as well." } },
      { "@type": "Question", "name": "Do I need to undergo internal examinations for this treatment?", "acceptedAnswer": { "@type": "Answer", "text": "Homeopathic prescriptions are based primarily on your detailed symptom history, the nature of the discharge, and your overall emotional and physical state. Routine physical examinations are usually not necessary for prescribing." } },
      { "@type": "Question", "name": "Can stress and diet affect vaginal discharge?", "acceptedAnswer": { "@type": "Answer", "text": "Absolutely. Emotional stress, poor nutrition, and lack of hygiene can lower immunity and disrupt hormonal balance, leading to or worsening leucorrhoea. We provide holistic guidance alongside medication." } }
    ]
  };

  const patientFaqs = [
    {
      q: "Is homeopathy safe for treating leucorrhoea?",
      a: "Yes, homeopathy is completely safe, gentle, and natural. It treats leucorrhoea without disrupting the delicate vaginal flora or causing any side effects, making it ideal for women of all ages."
    },
    {
      q: "How long does it take to cure white discharge with homeopathy?",
      a: "Improvement is often seen within a few weeks of starting treatment. A complete cure depends on whether the discharge is due to an infection, hormonal imbalance, or stress, usually taking 2 to 4 months."
    },
    {
      q: "Can leucorrhoea cause backache and weakness?",
      a: "Yes, chronic or severe leucorrhoea is frequently accompanied by lower back pain, pelvic heaviness, and extreme weakness or fatigue. Our homeopathic remedies address these associated symptoms as well."
    },
    {
      q: "Do I need to undergo internal examinations for this treatment?",
      a: "Homeopathic prescriptions are based primarily on your detailed symptom history, the nature of the discharge, and your overall emotional and physical state. Routine physical examinations are usually not necessary for prescribing."
    },
    {
      q: "Can stress and diet affect vaginal discharge?",
      a: "Absolutely. Emotional stress, poor nutrition, and lack of hygiene can lower immunity and disrupt hormonal balance, leading to or worsening leucorrhoea. We provide holistic guidance alongside medication."
    }
  ];

  return (
    <>
      <SEO
        title="Safe & Natural Leucorrhoea Treatment for Women | Greater Noida"
        description="Experience safe, natural, and permanent relief from Leucorrhoea (white discharge) with expert homeopathic treatment in Greater Noida. Gentle care for women's health."
        keywords="Leucorrhoea treatment homeopathy, white discharge cure, natural treatment for vaginal discharge, women's health clinic Greater Noida"
        canonical="https://www.kanishkhomeopathy.com/treatment/leucorrhoea-homeopathy/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Safe & Natural Leucorrhoea Treatment for Women</h1>
            <p className="fs-5 text-muted">A gentle, side-effect-free homeopathic approach to treating abnormal white discharge, restoring your confidence and intimate health.</p>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Understanding Leucorrhoea</h2>
            <p className="fs-5 text-muted">
              Leucorrhoea, commonly known as white discharge, is a condition frequently experienced by women. While mild, clear, and odorless discharge is a normal physiological function that helps keep the vaginal tract clean and healthy, an abnormal change can be distressing. If the discharge becomes excessive, foul-smelling, thick, yellowish, or is accompanied by severe itching, burning, and backache, it requires gentle medical attention.
            </p>
            <p className="fs-5 text-muted">
              Many women suffer in silence due to hesitation or fear of invasive treatments. At our clinic, we provide a comfortable, non-judgmental, and women-friendly environment where you can freely discuss your health. We understand the physical discomfort—such as pelvic pain, extreme fatigue, and irritation—as well as the emotional toll this condition can take.
            </p>
            <p className="fs-5 text-muted">
              Conventional treatments often rely on strong antibiotics or antifungal creams that provide only temporary relief and can disrupt the natural, healthy bacterial flora of the vagina, leading to recurrent infections. Homeopathy, on the other hand, offers a safe, holistic, and permanent solution. We treat the root cause, whether it is a hormonal imbalance, nutritional deficiency, or a persistent infection.
            </p>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Causes and Symptoms</h2>
            <div className="row g-4">
              {[
                "Hormonal Imbalance (Puberty, Menopause, PCOS)", 
                "Vaginal Infections (Yeast, Bacterial)", 
                "Poor Menstrual Hygiene", 
                "Nutritional Deficiencies & Anemia", 
                "Severe Lower Backache & Pelvic Pain", 
                "Intense Itching and Burning", 
                "Thick, Yellowish or Foul-smelling Discharge", 
                "Profound Weakness and Lethargy"
              ].map((cause, index) => (
                <div key={index} className="col-md-4 col-sm-6">
                  <div className="p-3 rounded shadow-sm bg-white h-100 border d-flex align-items-center">
                    <FaCheckCircle className="text-success me-3 fs-4 flex-shrink-0" />
                    <h6 className="fw-bold mb-0 text-dark">{cause}</h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">The Homeopathic Approach to Women's Health</h2>
            <p className="fs-5 text-muted">
              Homeopathy approaches Leucorrhoea by looking at the woman as a whole. Our treatment protocols are customized based on the specific nature of your discharge (color, consistency, odor) and your accompanying symptoms, such as mood swings, backache, or menstrual irregularities.
            </p>
            <p className="fs-5 text-muted">
              The goal of our homeopathic remedies is to boost your body’s natural immune response to fight off infections naturally while stabilizing hormonal fluctuations. Because the medicines are highly diluted and natural, they do not cause any adverse side effects. They are perfectly safe for young girls, pregnant women, and nursing mothers.
            </p>
            <p className="fs-5 text-muted">
              If your leucorrhoea is linked to broader hormonal issues like Polycystic Ovarian Syndrome, our treatment aligns perfectly with our <Link to="/treatment/pcos-treatment-homeopathy/">PCOS/PCOD Treatment</Link> to ensure comprehensive care for your reproductive health.
            </p>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">Why Choose Us for Your Treatment?</h2>
            <div className="row g-4">
              {[
                { title: "Women-Friendly Care", desc: "A compassionate and strictly confidential environment for your comfort." }, 
                { title: "No Harmful Antibiotics", desc: "Preserving your natural vaginal flora with 100% natural medicines." }, 
                { title: "Treats Associated Symptoms", desc: "Relieves accompanying backache, weakness, and irritation effectively." }, 
                { title: "Prevents Recurrence", desc: "Addresses the root cause to ensure the problem does not keep coming back." }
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

        <RelatedTreatmentsWidget currentId="leucorrhoea-treatment" />

        <Appoinmentform />

        <section className="py-5 bg-white border-top">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Frequently Asked Questions</h2>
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
            <h2 className="fw-bold mb-2">Reclaim Your Health and Comfort</h2>
            <p className="fs-5 mb-3">Don't let Leucorrhoea disrupt your daily life. Consult our experts for a safe, natural cure.</p>
            <Link className="btn btn-dark btn-lg px-4" to="/" state={{ scrollTo: "appointment-form" }}>
              Book a Confidential Consultation
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
