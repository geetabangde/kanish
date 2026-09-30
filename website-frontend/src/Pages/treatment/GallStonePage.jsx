import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";
import gallstoneImg from "../../assets/images/Gall_Stone.webp";

export function GallStonePage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Gall Stone Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/gallbladder-stone-homeopathy/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Can gallstones be treated without surgery?", "acceptedAnswer": { "@type": "Answer", "text": "Some gallstones can be managed conservatively if they are small and symptoms are mild, but the safest plan depends on the stone size, location, and complications. A doctor should always review the case if pain is recurring." } },
      { "@type": "Question", "name": "What are the common symptoms of gallbladder stones?", "acceptedAnswer": { "@type": "Answer", "text": "Common symptoms include pain in the upper right abdomen, nausea, bloating, vomiting, discomfort after fatty meals, and sometimes pain that spreads to the back or shoulder." } },
      { "@type": "Question", "name": "What causes gallstones to form?", "acceptedAnswer": { "@type": "Answer", "text": "Gallstones usually form when bile becomes imbalanced, such as having too much cholesterol or pigment. Risk is higher with obesity, rapid weight loss, pregnancy, diabetes, and a high-fat low-fiber diet." } },
      { "@type": "Question", "name": "Is homeopathy safe for gallstone relief?", "acceptedAnswer": { "@type": "Answer", "text": "Homeopathic care is often chosen for a gentle, individualized approach. It should be used under professional supervision, and severe pain, fever, jaundice, or vomiting needs urgent medical attention." } },
      { "@type": "Question", "name": "When should I see a doctor for gallstone pain?", "acceptedAnswer": { "@type": "Answer", "text": "You should seek medical help if pain lasts for several hours, keeps returning, or comes with fever, chills, jaundice, or repeated vomiting." } }
    ]
  };

  const patientFaqs = [
    {
      q: "Why does gallstone pain often appear after meals?",
      a: "After eating, the gallbladder contracts to release bile. If stones are present, that contraction can trigger pain, nausea, bloating, or pressure in the upper abdomen."
    },
    {
      q: "Why does homeopathy work for gallstone complaints?",
      a: "Homeopathy is used to support digestion, reduce symptom recurrence, and improve the body's tendency toward balance. The treatment is chosen based on the person's overall pattern, not only the stone itself."
    },
    {
      q: "Can diet help with gallstone symptoms?",
      a: "Yes. Smaller meals, less fried food, better hydration, and a more regular eating schedule can reduce attacks in many people and support better digestion."
    },
    {
      q: "When is surgery more likely needed?",
      a: "Surgery is more likely when stones cause repeated severe pain, infection, blockage, or complications. A doctor can guide the safest choice after evaluating tests and symptoms."
    }
  ];

  return (
    <>
      <SEO
        title="Gall Stone Treatment without Surgery in Greater Noida West"
        description="Natural gallstone care with personalized homeopathic treatment, diet support, symptom relief, and guidance for recurring gallbladder pain."
        keywords="Gall Stone Treatment, Gall Bladder Stone, Cholelithiasis, Gall Stone Pain, Homeopathy for Gall Stones"
        canonical="https://www.kanishkhomeopathy.com/treatment/gallbladder-stone-homeopathy/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Non-Surgical Gallbladder Stone Treatment</h1>
            <p className="fs-5 text-muted">Learn about Gall Stones, their causes, symptoms, diagnosis, and natural treatment options for long-term relief.</p>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6">
                <h2 className="fw-bold mb-3">What is a Gall Stone?</h2>
                <p className="fs-5 text-muted">
                  Gall Stones, medically known as cholelithiasis, are hardened deposits of bile that form in the gallbladder. They can vary in size and number and may block bile ducts, leading to pain and digestive issues. Some gall stones remain asymptomatic, while others cause severe discomfort.
                </p>
                <p className="fs-5 text-muted">
                  Repeated pain after fatty meals, nausea, and bloating often point to a bile flow problem. Many people live with symptoms for months before getting scanned, but early evaluation can help prevent complications and repeated flare-ups.
                </p>
              </div>
              <div className="col-md-6 text-center">
                <img src={gallstoneImg} alt="Gallstone relief without surgery" className="img-fluid rounded shadow-sm" width="720" height="540" style={{ maxHeight: "300px" }} />
              </div>
            </div>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>
            <div className="row g-4">
              {["Pain in the upper right abdomen", "Sudden and intense abdominal pain", "Pain radiating to the back or right shoulder", "Nausea and vomiting", "Indigestion after fatty meals", "Bloating and gas", "Dark urine or pale stools", "Fever if infection develops"].map((symptom, index) => (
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
            <h2 className="fw-bold mb-3">Causes of Gall Stones</h2>
            <p className="fs-5 text-muted">Gall stones may develop due to the following factors:</p>
            <ul className="fs-5 text-muted">
              <li>Excess cholesterol in bile</li>
              <li>Improper emptying of the gallbladder</li>
              <li>Obesity or rapid weight loss</li>
              <li>High-fat and low-fiber diet</li>
              <li>Pregnancy and hormonal changes</li>
              <li>Family history of gall stones</li>
              <li>Diabetes or liver disorders</li>
            </ul>
            <p className="fs-5 text-muted">
              Many gallstone cases start quietly. When bile becomes too concentrated, stones may form and stay unnoticed until they start blocking the flow of bile. This is why recurring indigestion, right-sided pain, and bloating should not be ignored, especially if they keep returning after meals.
            </p>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>
            <div className="row g-4">
              {[{ title: "Ultrasound Scan", desc: "Most common test to detect gall stones." }, { title: "Blood Tests", desc: "Checks liver function and infection signs." }, { title: "CT Scan", desc: "Provides detailed images of gallbladder." }, { title: "MRCP", desc: "Detects stones in bile ducts." }].map((item, index) => (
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
              <li>Avoid fatty and fried foods.</li>
              <li>Eat small, frequent meals.</li>
              <li>Maintain a healthy body weight.</li>
              <li>Improve digestion through diet and lifestyle.</li>
              <li>Homeopathic treatment to dissolve stones naturally.</li>
              <li>Prevent recurrence with long-term care.</li>
              <li>Medical consultation for severe pain or complications.</li>
            </ul>
            <p className="fs-5 text-muted">
              Why homeopathy works in gallstone complaints is that it tries to improve the underlying digestive tendency, reduce repeated attacks, and support the person as a whole. It can be a useful part of a longer-term plan when symptoms are mild to moderate and the case is monitored properly.
            </p>
          </div>
        </section>

        <RelatedTreatmentsWidget currentId="gall-stone" />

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
            <h2 className="fw-bold mb-2">Troubled by Gall Stone Pain?</h2>
            <p className="fs-5 mb-3">Get safe, non-surgical, and personalized Gall Stone treatment with expert care.</p>
            <Link className="btn btn-dark btn-lg px-4" to="/" state={{ scrollTo: "appointment-form" }}>
              Book a Consultation
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
