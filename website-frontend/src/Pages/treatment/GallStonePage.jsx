import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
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
      {
        "@type": "Question",
        "name": "Can gallstones be treated without surgery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Many people ask if gall stones can be managed without surgery, and the answer depends on the size, number, and symptoms of the stones. Mild cases may be supported with diet changes, medicines, and close medical supervision. Treatment aims to reduce pain, improve digestion, and lower the chance of future attacks."
        }
      },
      {
        "@type": "Question",
        "name": "What are the common symptoms of gallbladder stones?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Gall bladder stones often cause pain in the upper right side of the abdomen, especially after fatty meals. Many people also feel nausea, bloating, vomiting, or discomfort that spreads to the back or shoulder. Some stones stay silent for years, which is why an ultrasound is often needed for a clear diagnosis."
        }
      },
      {
        "@type": "Question",
        "name": "What causes gallstones to form?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Gall stones usually form when bile contains too much cholesterol, too much pigment, or not enough substances that keep it balanced. Risk is higher with obesity, rapid weight loss, pregnancy, diabetes, a family history of stones, and a high-fat low-fiber diet. Understanding the cause helps guide prevention and treatment."
        }
      },
      {
        "@type": "Question",
        "name": "Is homeopathy safe for gallstone relief?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathic care is often chosen by people looking for a gentle, individualized approach. It is important to remember that treatment should be matched to the person's symptoms and medical history. If pain is severe, fever appears, or vomiting continues, urgent medical evaluation is needed because complications can become serious quickly."
        }
      },
      {
        "@type": "Question",
        "name": "When should I see a doctor for gallstone pain?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You should seek medical help if gallstone pain is strong, lasts for several hours, or returns often after meals. Fever, jaundice, vomiting, or pain with chills can suggest infection or blockage. A doctor can decide whether observation, medicines, or surgery is the safest option based on your test results and symptoms."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Gall Stone Treatment without Surgery in Greater Noida West"
        description="Treat gallbladder stones naturally. Avoid surgery with homeopathy."
        keywords="Gall Stone Treatment, Gall Bladder Stone, Cholelithiasis, Gall Stone Pain, Homeopathy for Gall Stones"
        canonical="https://www.kanishkhomeopathy.com/treatment/gallbladder-stone-homeopathy/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Non-Surgical Gallbladder Stone Treatment</h1>
            <p className="fs-5 text-muted">
              Learn about Gall Stones, their causes, symptoms, diagnosis,
              and natural treatment options for long-term relief.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6">
                <h2 className="fw-bold mb-3">What is a Gall Stone?</h2>
                <p className="fs-5 text-muted">
                  Gall Stones, medically known as cholelithiasis, are hardened deposits of bile
                  that form in the gallbladder. They can vary in size and number and may block
                  bile ducts, leading to pain and digestive issues. Some gall stones remain
                  asymptomatic, while others cause severe discomfort.
                </p>
              </div>
              <div className="col-md-6 text-center">
                <img
                  src={gallstoneImg}
                  alt="Gallstone relief without surgery"
                  className="img-fluid rounded shadow-sm"
                  width="720"
                  height="540"
                  style={{ maxHeight: '300px' }}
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
                "Pain in the upper right abdomen",
                "Sudden and intense abdominal pain",
                "Pain radiating to the back or right shoulder",
                "Nausea and vomiting",
                "Indigestion after fatty meals",
                "Bloating and gas",
                "Dark urine or pale stools",
                "Fever if infection develops"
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
            <h2 className="fw-bold mb-3">Causes of Gall Stones</h2>
            <p className="fs-5 text-muted">
              Gall stones may develop due to the following factors:
            </p>

            <ul className="fs-5 text-muted">
              <li>Excess cholesterol in bile</li>
              <li>Improper emptying of the gallbladder</li>
              <li>Obesity or rapid weight loss</li>
              <li>High-fat and low-fiber diet</li>
              <li>Pregnancy and hormonal changes</li>
              <li>Family history of gall stones</li>
              <li>Diabetes or liver disorders</li>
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
                  title: "Ultrasound Scan",
                  desc: "Most common test to detect gall stones."
                },
                {
                  title: "Blood Tests",
                  desc: "Checks liver function and infection signs."
                },
                {
                  title: "CT Scan",
                  desc: "Provides detailed images of gallbladder."
                },
                {
                  title: "MRCP",
                  desc: "Detects stones in bile ducts."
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
              <li>Avoid fatty and fried foods.</li>
              <li>Eat small, frequent meals.</li>
              <li>Maintain a healthy body weight.</li>
              <li>Improve digestion through diet and lifestyle.</li>
              <li>Homeopathic treatment to dissolve stones naturally.</li>
              <li>Prevent recurrence with long-term care.</li>
              <li>Medical consultation for severe pain or complications.</li>
            </ul>
          </div>
        </section>

        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Troubled by Gall Stone Pain?</h2>
            <p className="fs-5 mb-3">
              Get safe, non-surgical, and personalized Gall Stone treatment with expert care.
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
