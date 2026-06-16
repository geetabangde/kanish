import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import trigeminalNeuralgiaImg from "../../assets/images/TRIGEMINAL_NEURALGIA.webp";

export function TrigeminalNeuralgiaPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Trigeminal Neuralgia Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/trigeminal-neuralgia-nerve-pain/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can homeopathy treat Trigeminal Neuralgia effectively?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathy offers highly effective and natural treatment for Trigeminal Neuralgia. It focuses on calming the irritated trigeminal nerve, reducing the intensity and frequency of severe facial pain attacks, and promoting long-term healing."
        }
      },
      {
        "@type": "Question",
        "name": "What is the main cause of Trigeminal Neuralgia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The most common cause of Trigeminal Neuralgia is the compression of the trigeminal nerve by a nearby blood vessel, which wears away the protective myelin sheath. Other causes include nerve degeneration, injuries, or underlying neurological conditions."
        }
      },
      {
        "@type": "Question",
        "name": "Is homeopathic treatment for nerve pain safe?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathic treatment is completely safe, natural, and free from harmful side effects. Unlike conventional painkillers or anticonvulsants, homeopathic remedies do not cause drowsiness or dependency, making them safe for long-term use."
        }
      }
    ]
  };

  return (
    <>
      <SEO
        title="Trigeminal Neuralgia Treatment"
        description="Relieve sharp facial and nerve pain naturally. Expert homeopathic neuralgia care."
        keywords="Trigeminal Neuralgia Treatment, Facial Nerve Pain, Trigeminal Nerve Disorder, Homeopathy for Neuralgia, Chronic Facial Pain"
        canonical="https://www.kanishkhomeopathy.com/treatment/trigeminal-neuralgia-nerve-pain/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">
        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Trigeminal Neuralgia & Severe Nerve Pain Relief</h1>
            <p className="fs-5 text-muted">
              Learn about Trigeminal Neuralgia, its symptoms, causes, diagnosis,
              and effective natural treatment options for severe facial pain.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6">
                <h2 className="fw-bold mb-3">What is Trigeminal Neuralgia?</h2>
                <p className="fs-5 text-muted">
                  Trigeminal Neuralgia is a chronic neurological condition that
                  causes sudden, severe, electric shock-like pain in the face. It
                  occurs due to irritation or compression of the trigeminal nerve,
                  which carries sensation from the face to the brain. Even mild
                  stimulation such as talking, chewing, brushing teeth, or touching
                  the face can trigger intense pain episodes.
                </p>
              </div>
              <div className="col-md-6 text-center">
                <img
                  src={trigeminalNeuralgiaImg}
                  alt="Trigeminal neuralgia nerve pain relief homeopathy"
                  className="img-fluid rounded shadow-sm"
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
                "Sudden sharp facial pain",
                "Electric shock-like pain episodes",
                "Pain triggered by chewing or speaking",
                "Pain on one side of the face",
                "Brief but recurrent pain attacks",
                "Burning or stabbing sensation",
                "Pain around jaw, cheek, or teeth",
                "Periods of remission between attacks",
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
            <h2 className="fw-bold mb-3">Causes of Trigeminal Neuralgia</h2>
            <p className="fs-5 text-muted">
              Trigeminal Neuralgia can develop due to various underlying
              factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Compression of the trigeminal nerve by blood vessels</li>
              <li>Age-related nerve degeneration</li>
              <li>Multiple sclerosis (MS)</li>
              <li>Facial injury or trauma</li>
              <li>Brain tumors affecting the nerve</li>
              <li>Stroke or nerve damage</li>
              <li>Dental or sinus infections (rare cases)</li>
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
                  title: "Clinical Evaluation",
                  desc: "Assessing pain pattern, triggers, and affected facial areas.",
                },
                {
                  title: "Medical History Review",
                  desc: "Understanding duration, frequency, and severity of pain episodes.",
                },
                {
                  title: "Neurological Examination",
                  desc: "Checking nerve sensitivity and facial reflexes.",
                },
                {
                  title: "MRI Scan",
                  desc: "Identifying nerve compression or underlying neurological causes.",
                },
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
              <li>Avoiding known pain triggers.</li>
              <li>Stress management and adequate rest.</li>
              <li>Maintaining oral and facial hygiene.</li>
              <li>Warm compresses for muscle relaxation.</li>
              <li>Homeopathic treatment for long-term pain control.</li>
              <li>Consult for related nerve and bone issues like <Link to="/treatment/joint-pain-arthritis-homeopathy/">Joint Pains</Link>.</li>
              <li>Supporting nerve health with proper nutrition.</li>
              <li>Regular follow-ups for symptom monitoring.</li>
            </ul>
          </div>
        </section>

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Suffering from Severe Facial Pain?</h2>
            <p className="fs-5 mb-3">
              Get gentle, personalized, and long-term relief for Trigeminal
              Neuralgia.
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
