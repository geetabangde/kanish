import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"

export function JointPainsPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the best treatment for arthritis in Greater Noida West?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy offers effective and holistic treatment for arthritis in Greater Noida West. At Kanishk Homeopathy, we focus on relieving chronic joint pain and improving mobility without side effects."
        }
      },
      {
        "@type": "Question",
        "name": "How does homeopathy help in chronic joint pain?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy treats the root cause of joint pain by stimulating the body's natural healing process. It reduces inflammation, eases stiffness, and helps in long-term relief from knee and shoulder pain."
        }
      },
      {
        "@type": "Question",
        "name": "Are there any side effects of homeopathic arthritis care?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, homeopathic treatments are natural, gentle, and free from side effects. They are safe for long-term use and suitable for all age groups."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Joint Pain & Arthritis Relief"
        description="Relieve chronic joint and knee pain naturally. Holistic arthritis care without side effects."
        keywords="Joint Pain Treatment, Arthritis Joint Pain, Knee Pain, Shoulder Pain, Chronic Joint Pain, Homeopathy for Joint Pain, Arthritis Treatment Greater Noida West"
        canonical="https://www.kanishkhomeopathy.com/treatment/joint-pain-arthritis-homeopathy/"
        jsonLd={faqJsonLd}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Effective Joint Pain & Arthritis Treatment in Greater Noida West</h1>
            <p className="fs-5 text-muted">
              Learn about joint pains, their symptoms, causes, diagnosis, and effective
              natural treatment options to restore joint comfort and mobility.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Joint Pain & Arthritis Relief</h2>
            <p className="fs-5 text-muted">
              Joint pain refers to discomfort, inflammation, or stiffness in one or more joints of the body. 
              It can affect knees, shoulders, hips, elbows, wrists, or fingers. 
              Relieve chronic joint and knee pain naturally with holistic arthritis care without side effects.
            </p>
            <p className="fs-5 text-muted">
              Our homeopathic approach ensures long-term recovery and improved quality of life. 
              If you are also suffering from related conditions like <Link to="/treatment/sciatica-pain-relief-greater-noida">Sciatica</Link>, our specialized treatments can provide comprehensive relief.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Symptoms</h2>

            <div className="row g-4">
              {[
                "Pain in one or more joints",
                "Joint stiffness, especially in the morning",
                "Swelling or inflammation",
                "Reduced range of motion",
                "Joint tenderness",
                "Warmth around affected joint",
                "Cracking or grinding sensation",
                "Difficulty walking or moving joints"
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
            <h2 className="fw-bold mb-3">Causes of Joint Pains</h2>
            <p className="fs-5 text-muted">
              Joint pains can develop due to several underlying factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Osteoarthritis and age-related degeneration</li>
              <li>Rheumatoid arthritis and autoimmune disorders</li>
              <li>Injury, sprain, or trauma</li>
              <li>Overuse or repetitive joint strain</li>
              <li>Obesity or excess body weight</li>
              <li>Infections affecting the joints</li>
              <li>Nutritional deficiencies</li>
            </ul>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How are Joint Pains Diagnosed?</h2>

            <div className="row g-4">
              {[
                {
                  title: "Physical Examination",
                  desc: "Checking joint swelling, tenderness, and movement."
                },
                {
                  title: "Medical History Review",
                  desc: "Understanding pain duration, triggers, and previous injuries."
                },
                {
                  title: "Blood Tests",
                  desc: "Identifying inflammation or autoimmune markers."
                },
                {
                  title: "Imaging Tests",
                  desc: "X-rays or MRI to detect joint damage or degeneration."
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

        {/* FAQ SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">Frequently Asked Questions</h2>
            <div className="accordion" id="jointPainFaq">
              {faqJsonLd.mainEntity.map((faq, index) => (
                <div className="accordion-item mb-3 border rounded shadow-sm" key={index}>
                  <h3 className="accordion-header" id={`heading${index}`}>
                    <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${index}`} aria-expanded="false" aria-controls={`collapse${index}`}>
                      {faq.name}
                    </button>
                  </h3>
                  <div id={`collapse${index}`} className="accordion-collapse collapse" aria-labelledby={`heading${index}`} data-bs-parent="#jointPainFaq">
                    <div className="accordion-body text-muted">
                      {faq.acceptedAnswer.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MANAGEMENT */}
        <section className="py-5 bg-white border-top">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>

            <ul className="fs-5 text-muted">
              <li>Regular low-impact exercises to maintain joint flexibility.</li>
              <li>Weight management to reduce joint stress.</li>
              <li>Applying hot or cold compresses for pain relief.</li>
              <li>Balanced diet rich in calcium and nutrients.</li>
              <li>Homeopathic treatment for long-term joint health.</li>
              <li>Avoiding prolonged strain on affected joints.</li>
              <li>Stress management and adequate rest.</li>
            </ul>
          </div>
        </section>


            <Appoinmentform/>    

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Troubled by Persistent Joint Pain?</h2>
            <p className="fs-5 mb-3">
              Get personalized, gentle, and effective treatment for lasting joint pain relief.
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
