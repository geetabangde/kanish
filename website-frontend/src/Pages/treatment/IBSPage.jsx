import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";

export function IBSPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "IBS Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/ibs-irritable-bowel-syndrome-cure/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "What is IBS?", "acceptedAnswer": { "@type": "Answer", "text": "IBS, or Irritable Bowel Syndrome, is a long-term functional digestive disorder that affects the large intestine and causes abdominal discomfort, bloating, and irregular bowel habits." } },
      { "@type": "Question", "name": "What causes IBS to flare up?", "acceptedAnswer": { "@type": "Answer", "text": "Common triggers include stress, food intolerances, irregular meals, hormonal changes, gut sensitivity, and imbalance in gut bacteria." } },
      { "@type": "Question", "name": "Can homeopathy help IBS symptoms?", "acceptedAnswer": { "@type": "Answer", "text": "Homeopathy may help by supporting digestion, calming sensitivity, and reducing recurrence when treatment is matched to the person's symptom pattern and overall constitution." } },
      { "@type": "Question", "name": "Does IBS ever become dangerous?", "acceptedAnswer": { "@type": "Answer", "text": "IBS is usually not dangerous, but persistent pain, bleeding, weight loss, fever, or worsening symptoms should be checked by a doctor because they may point to another condition." } },
      { "@type": "Question", "name": "Can diet really help IBS?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Regular meals, trigger avoidance, good hydration, and simpler foods often reduce gas, bloating, and bowel irregularity in many patients." } }
    ]
  };

  const patientFaqs = [
    {
      q: "Why do IBS symptoms often get worse during stress?",
      a: "Stress affects gut movement and sensitivity, so the bowel may react more strongly with pain, bloating, diarrhea, or constipation."
    },
    {
      q: "Why does homeopathy work for IBS?",
      a: "Homeopathy is chosen to match the person's digestive pattern, stress response, and bowel habits. The aim is to improve overall regulation rather than only giving short-term symptom suppression."
    },
    {
      q: "What food triggers are common in IBS?",
      a: "Many patients react to spicy food, fried food, dairy, caffeine, carbonated drinks, and irregular eating patterns, though triggers differ from person to person."
    },
    {
      q: "When should I get checked urgently?",
      a: "If you have blood in stool, unexplained weight loss, severe pain, repeated vomiting, fever, or symptoms that keep worsening, seek medical evaluation quickly."
    }
  ];

  return (
    <>
      <SEO
        title="Irritable Bowel Syndrome (IBS) Relief"
        description="Natural IBS care for bloating, abdominal pain, irregular bowel habits, and stress-related digestive flare-ups with personalized homeopathic treatment."
        keywords="IBS Treatment, Irritable Bowel Syndrome Homeopathy, Digestive Disorder Treatment, IBS Symptoms Causes, Natural IBS Care, Gut Health Homeopathy"
        canonical="https://www.kanishkhomeopathy.com/treatment/ibs-irritable-bowel-syndrome-cure/"
        jsonLd={breadcrumb}
      />

      <div className="bg-light text-dark">
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Holistic IBS Treatment in Greater Noida West</h1>
            <p className="fs-5 text-muted">Learn about symptoms, causes, diagnosis, and effective management options for IBS, a chronic digestive disorder affecting the large intestine.</p>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is IBS?</h2>
            <p className="fs-5 text-muted">
              IBS (Irritable Bowel Syndrome) is a chronic functional digestive disorder that affects the large intestine. It causes abdominal discomfort, irregular bowel habits, bloating, and digestion-related disturbances. IBS is long-term but manageable with lifestyle changes and proper treatment.
            </p>
            <p className="fs-5 text-muted">
              Many patients describe IBS as a condition that comes and goes. Some days are relatively calm, while other days bring cramps, gas, urgency, constipation, or loose stools. Because the bowel is sensitive, even stress or a small diet change can trigger a flare. That is why long-term management matters.
            </p>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>
            <div className="row g-4">
              {["Abdominal pain or cramping", "Gas and bloating", "Diarrhea, constipation, or mixed pattern", "Mucus in stool", "Incomplete bowel evacuation", "Nausea or indigestion", "Symptoms worsen with stress or certain foods", "Irregular bowel habits"].map((symptom, index) => (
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
            <h2 className="fw-bold mb-3">Causes of IBS</h2>
            <p className="fs-5 text-muted">IBS develops due to a combination of digestive sensitivity, diet, and stress triggers. Key causes include:</p>
            <ul className="fs-5 text-muted">
              <li>Abnormal gut motility</li>
              <li>Food intolerances (dairy, gluten, fried foods)</li>
              <li>Stress, anxiety, and emotional disturbances</li>
              <li>Hormonal fluctuations</li>
              <li>Imbalance in gut bacteria</li>
              <li>Previous stomach infection</li>
              <li>Irregular eating patterns</li>
            </ul>
            <p className="fs-5 text-muted">
              The bowel and nervous system are closely linked, which is why IBS often worsens during tension or poor sleep. A person may also notice that certain meals, long gaps between meals, or travel change the symptoms. Understanding the pattern helps personalize treatment and lifestyle advice.
            </p>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>
            <div className="row g-4">
              {[{ title: "Physical Examination", desc: "Abdominal examination and evaluation of symptoms." }, { title: "Blood Tests", desc: "Check for anemia, inflammation, and infection." }, { title: "Stool Tests", desc: "Rule out infections or digestive disorders." }, { title: "Ultrasound or Colonoscopy", desc: "Done if symptoms are severe or persistent." }].map((item, index) => (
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
              <li>Follow a fibre-rich, easy-to-digest diet.</li>
              <li>Avoid spicy, fried, and processed foods.</li>
              <li>Drink adequate water and avoid long gaps between meals.</li>
              <li>Practice stress reduction techniques like yoga and meditation.</li>
              <li>Regular exercise to improve digestion and bowel movement.</li>
              <li>Avoid caffeine, alcohol, and carbonated drinks.</li>
              <li>Identify and avoid personal food triggers.</li>
              <li>Homeopathic medicines may help improve digestion and reduce recurrence.</li>
            </ul>
            <p className="fs-5 text-muted">
              Why homeopathy works for IBS is that it does not only chase one symptom. It considers the person's bowel pattern, stress level, food reactions, and general constitution. That broader view can be useful when symptoms keep changing or return after short periods of relief.
            </p>
            <p className="fs-5 text-muted">
              Chronic bowel irregularity and straining often trigger secondary anorectal complications. If you experience bleeding, severe pain, or burning during defecation, explore our non-surgical <Link to="/treatment/piles-fistula-homeopathy/">Piles & Fistula Treatment</Link>. Furthermore, if your IBS is heavily driven by emotional stress, our <Link to="/treatment/anxiety-depression-homeopathy/">Natural Anxiety & Stress Relief</Link> provides holistic constitutional care.
            </p>
          </div>
        </section>

        <RelatedTreatmentsWidget currentId="ibs" />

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
            <h2 className="fw-bold mb-2">Struggling with Digestive Issues or Frequent Bloating?</h2>
            <p className="fs-5 mb-3">Get expert guidance and personalised treatment for IBS.</p>
            <Link className="btn btn-dark btn-lg px-4" to="/" state={{ scrollTo: "appointment-form" }}>
              Book a Consultation
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
