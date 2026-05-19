import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";

export function SinusitisPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can sinusitis be cured without surgery in Greater Noida West?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathy offers a highly effective, non-surgical treatment for chronic sinusitis in Greater Noida West. It helps reduce inflammation and clear the nasal passage naturally."
        }
      },
      {
        "@type": "Question",
        "name": "How does homeopathic treatment help in sinus relief?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy strengthens the immune system to stop recurring sinus infections, relieves congestion, and addresses the root cause like allergies or nasal polyps without side effects."
        }
      },
      {
        "@type": "Question",
        "name": "Is homeopathy safe for long-term sinus problems?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathic medicines for sinusitis are completely safe, non-habit-forming, and gentle. They provide long-lasting relief from sinus headaches, post-nasal drip, and blockage."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Chronic Sinusitis Relief"
        description="Stop recurring sinus infections naturally. Effective homeopathic relief for Sinusitis."
        keywords="Sinusitis Treatment, Sinus Infection, Chronic Sinusitis, Nasal Congestion, Sinus Headache, Homeopathy for Sinusitis"
        canonical="https://www.kanishkhomeopathy.com/treatment/chronic-sinusitis-relief-homeopathy/"
        jsonLd={faqJsonLd}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Non-Surgical Sinusitis Treatment in Greater Noida West</h1>
            <p className="fs-5 text-muted">
              Learn about Sinusitis, its symptoms, causes, diagnosis,
              and effective natural treatment options for sinus congestion and headaches.
            </p>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Sinusitis?</h2>
            <p className="fs-5 text-muted">
              Sinusitis is an inflammation of the sinus cavities that occurs when the sinuses become
              blocked and filled with fluid, allowing germs to grow. It can be acute or chronic and
              commonly causes nasal congestion, facial pain, pressure, and headaches. Allergies,
              infections, and environmental factors often trigger sinusitis.
            </p>
            <p className="fs-5 text-muted">
              Patients suffering from sinusitis might also experience related respiratory conditions. For instance, discovering relief through proper care is essential, similar to the approach taken for <Link to="/treatment/asthma-management-homeopathy/">Asthma</Link>.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Common Symptoms</h2>

            <div className="row g-4">
              {[
                "Nasal congestion or blockage",
                "Facial pain or pressure",
                "Headache",
                "Thick nasal discharge",
                "Post-nasal drip",
                "Reduced sense of smell",
                "Cough, especially at night",
                "Fatigue and weakness"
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
            <h2 className="fw-bold mb-3">Causes of Sinusitis</h2>
            <p className="fs-5 text-muted">
              Sinusitis may develop due to several underlying causes, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Viral or bacterial infections</li>
              <li>Allergies and allergic rhinitis</li>
              <li>Nasal polyps or deviated nasal septum</li>
              <li>Exposure to pollution or smoke</li>
              <li>Weak immune system</li>
              <li>Frequent colds</li>
              <li>Sudden climate or weather changes</li>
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
                  desc: "Examining nasal passages and facial tenderness."
                },
                {
                  title: "Medical History Review",
                  desc: "Assessing symptom duration and recurrence."
                },
                {
                  title: "Nasal Endoscopy",
                  desc: "Visual examination of sinus openings if required."
                },
                {
                  title: "CT Scan",
                  desc: "Used in chronic or severe cases to assess sinus blockage."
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
            <div className="accordion" id="sinusitisFaq">
              {faqJsonLd.mainEntity.map((faq, index) => (
                <div className="accordion-item mb-3 border rounded shadow-sm" key={index}>
                  <h3 className="accordion-header" id={`heading${index}`}>
                    <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${index}`} aria-expanded="false" aria-controls={`collapse${index}`}>
                      {faq.name}
                    </button>
                  </h3>
                  <div id={`collapse${index}`} className="accordion-collapse collapse" aria-labelledby={`heading${index}`} data-bs-parent="#sinusitisFaq">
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
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>

            <ul className="fs-5 text-muted">
              <li>Steam inhalation to relieve nasal congestion.</li>
              <li>Avoiding allergens and polluted environments.</li>
              <li>Staying well-hydrated.</li>
              <li>Using saline nasal sprays or rinses.</li>
              <li>Homeopathic treatment for long-term sinus relief.</li>
              <li>Strengthening immunity through proper nutrition.</li>
              <li>Managing stress and ensuring adequate rest.</li>
            </ul>
          </div>
        </section>

                 <Appoinmentform/>    


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Tired of Recurrent Sinus Problems?</h2>
            <p className="fs-5 mb-3">
              Get gentle, effective, and long-lasting relief from Sinusitis.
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
