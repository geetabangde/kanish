import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx';
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";
import cervicalImg from "../../assets/img/cervical_spondylosis_relief.webp";

export function CervicalSpondylosisPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Cervical Spondylosis Treatment", "item": "https://kanishkhomeopathy.com/treatment/cervical-spondylosis-neck-pain/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Cervical Spondylosis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Cervical Spondylosis is age-related wear and tear of the neck bones (vertebrae) and discs, leading to chronic neck pain and stiffness. It develops as the discs lose moisture, bones develop spurs, and joints degenerate over time. It is extremely common in adults over 40 and is worsened by poor posture, prolonged screen use, and sedentary habits."
        }
      },
      {
        "@type": "Question",
        "name": "What are the common symptoms of Cervical Spondylosis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Symptoms of Cervical Spondylosis include chronic neck pain and stiffness, headaches at the back of the head, pain radiating to shoulders and arms, numbness or tingling in the fingers, muscle weakness, reduced neck flexibility, grinding sounds in the neck during movement, and in some cases dizziness or balance problems due to nerve compression."
        }
      },
      {
        "@type": "Question",
        "name": "What causes Cervical Spondylosis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Cervical Spondylosis is primarily caused by aging and natural degeneration of cervical vertebrae and discs. Contributing factors include poor posture during prolonged mobile and computer use, previous neck injuries, repetitive occupational strain, dehydrated spinal discs, bone spur formation around joints, and genetic predisposition to early spinal degeneration."
        }
      },
      {
        "@type": "Question",
        "name": "Is homeopathy effective for neck pain relief?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathic treatment is highly effective for chronic neck pain due to Cervical Spondylosis. Individualized remedies help reduce inflammation, relieve nerve compression, and improve neck mobility without side effects. Medicines like Rhus Tox, Calcarea Fluorica, and Hypericum are commonly used based on specific symptom patterns for long-term pain relief."
        }
      },
      {
        "@type": "Question",
        "name": "How can I prevent Cervical Spondylosis from worsening?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can slow the progression of Cervical Spondylosis by maintaining correct posture during work and screen usage, using ergonomic chairs and supportive pillows, doing regular neck stretching exercises, avoiding prolonged static positions, staying active, maintaining a healthy weight, and seeking timely homeopathic treatment to reduce inflammation and prevent further disc degeneration."
        }
      }
    ]
  };
  const patientFaqs = faqSchema.mainEntity.map(e => ({ q: e.name, a: e.acceptedAnswer.text }));


  return (
    <>
      <SEO
        title="Cervical Spondylosis & Neck Pain Treatment | Greater Noida West"
        description="Non-surgical cervical spondylosis and neck pain treatment in Greater Noida West. Relieve neck stiffness, radiating arm numbness, and disc strain with Dr. Kapil Singh."
        keywords="Cervical spondylosis neck pain treatment, neck pain and stiffness homeopathy, cervical spine pain doctor Greater Noida, non-surgical cervical spondylitis relief"
        canonical="https://kanishkhomeopathy.com/treatment/cervical-spondylosis-neck-pain/"
        jsonLd={[faqSchema, breadcrumb]}
      />


      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Cervical Spondylosis & Neck Pain Treatment</h1>
            <p className="fs-5 text-muted">
              Learn about symptoms, causes, diagnosis, and treatment options for cervical spondylosis to reduce neck pain and improve spine health.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <h2 className="fw-bold mb-3">What is Cervical Spondylosis?</h2>
                <p className="fs-5 text-muted">
                  Cervical Spondylosis is age-related wear and tear of the neck bones (vertebrae) and discs.
                  It can lead to chronic neck pain, stiffness, nerve compression, and reduced mobility.
                  It is extremely common and often worsens due to posture issues, screen time, or repetitive strain.
                </p>
                <p className="fs-5 text-muted">
                  Patients with cervical issues may also experience lower back problems. Learn more on our <Link to="/treatment/slip-disc-recovery-without-surgery/">Slip Disc</Link> treatment page.
                </p>
                <p className="fs-5 text-muted">
                  Over time, the neck can lose flexibility and the muscles may become tight from constantly holding
                  the head forward during phone or computer use. That extra strain can irritate nerves, create
                  headaches, and make even simple movements like turning the head while driving uncomfortable.
                </p>
              </div>
              <div className="col-lg-6 text-center">
                <img
                  src={cervicalImg}
                  alt="Cervical Spondylosis neck pain relief homeopathy"
                  className="img-fluid rounded shadow"
                  style={{ maxHeight: "400px" }}
                />
              </div>
            </div>
          </div>
        </section>


        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Neck Pain and Stiffness",
                "Headaches (often at the back of the head)",
                "Pain Radiating to Shoulders and Arms",
                "Numbness or Tingling in Hands",
                "Muscle Weakness",
                "Cracking or Grinding Sound in the Neck",
                "Reduced Neck Flexibility",
                "Dizziness or Vertigo"
              ].map((symptom, index) => (
                <div key={index} className="col-md-4 col-sm-6">
                  <div className="p-3 rounded shadow-sm bg-white h-100 border d-flex align-items-center">
                    <FaCheckCircle className="text-success me-3 fs-4 flex-shrink-0" />
                    <span className="fw-bold mb-0 text-dark">{symptom}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CAUSES */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Causes of Cervical Spondylosis</h2>
            <p className="fs-5 text-muted">
              Cervical spondylosis develops due to gradual degeneration of neck structures.
              Several factors can contribute:
            </p>

            <ul className="fs-5 text-muted">
              <li>Aging and natural wear of cervical vertebrae</li>
              <li>Poor posture (especially from prolonged mobile/computer use)</li>
              <li>Previous neck injury</li>
              <li>Repetitive strain due to work habits</li>
              <li>Dehydrated or worn-out spinal discs</li>
              <li>Bone spurs forming around joints</li>
              <li>Genetic predisposition</li>
            </ul>
            <p className="fs-5 text-muted">
              Lifestyle also plays a major role. Long hours on mobile phones, poor sleep posture, weak back and
              shoulder muscles, and lack of movement can all make symptoms worse. In some people, the neck
              becomes more sensitive to strain because the surrounding muscles are constantly guarding the area.
            </p>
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
                  desc: "Checking neck flexibility, pain points, and muscle strength."
                },
                {
                  title: "X-rays",
                  desc: "Shows bone changes, disc issues, and degeneration."
                },
                {
                  title: "MRI Scan",
                  desc: "Detects nerve compression, disc herniation, and soft tissue problems."
                },
                {
                  title: "Neurological Tests",
                  desc: "Assesses sensation, reflexes, and nerve function."
                }
              ].map((item, index) => (
                <div key={index} className="col-md-3 col-sm-6">
                  <div className="p-4 rounded bg-light border h-100 shadow-sm">
                    <h3 className="fw-bold fs-5">{item.title}</h3>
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
              <li>Apply heat or cold packs to reduce stiffness and pain.</li>
              <li>Follow physiotherapy exercises to strengthen neck muscles.</li>
              <li>Maintain correct posture during work and screen usage.</li>
              <li>Avoid sudden neck movements and heavy lifting.</li>
              <li>Use supportive pillows and ergonomic chairs.</li>
              <li>Homeopathic treatment can help reduce pain, vertigo, and recurrence.</li>
              <li>In severe cases, medical intervention may be required.</li>
            </ul>
            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Cervical Spondylosis</h3>
            <p className="fs-5 text-muted">
              Homeopathy can be helpful because it is tailored to the exact way the neck pain behaves, whether it
              is stiffness, pressure, shooting pain, or pain that worsens after sleep or screen use. The goal is
              not only to reduce pain but also to improve movement, ease muscle tension, and reduce future flare-ups.
              For many patients, that makes it a practical long-term option.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs often ask whether cervical spondylosis is reversible, how to sit correctly at work, and
              whether neck exercises should be done daily. In general, consistency matters most: good posture,
              ergonomic support, gentle movement, and personalized treatment together offer the best outcome.
            </p>
          </div>
        </section>

        {/* COMPARE TREATMENTS SECTION (COMMENTED OUT)
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Compare Treatments</h2>
            <div className="table-responsive">
              <table className="table table-bordered table-hover text-center align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Treatment Method</th>
                    <th>Side Effects</th>
                    <th>Cost</th>
                    <th>Recovery Time</th>
                    <th>Long-term Relief</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="fw-bold">Homeopathy</td>
                    <td>None (Natural & Safe)</td>
                    <td>Low to Moderate</td>
                    <td>Gradual but Steady</td>
                    <td>High (Treats Root Cause)</td>
                  </tr>
                  <tr>
                    <td className="fw-bold">Surgery</td>
                    <td>High Risk (Infection, Nerve Damage)</td>
                    <td>Very High</td>
                    <td>Months (Prolonged Rest)</td>
                    <td>Variable (Recurrence Possible)</td>
                  </tr>
                  <tr>
                    <td className="fw-bold">Physiotherapy</td>
                    <td>Mild Soreness</td>
                    <td>Moderate</td>
                    <td>Weeks to Months</td>
                    <td>Moderate (Best as Supportive)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        */}
        
        {/* FREQUENTLY ASKED QUESTIONS */}
        <FAQWithSearch faqData={patientFaqs} />


                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="cervical-spondylosis" />

        <DosAndDonts disease="cervical-spondylosis" />


        <RelatedTreatmentsWidget currentId="cervical-spondylosis" />

        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Neck Pain?</h2>
            <p className="fs-5 mb-3">
              Get expert guidance, customised homeopathic treatment, and long-term relief strategies.
            </p>

            <Link
              className="btn btn-dark btn-lg px-4"
              to="/"
              state={{ scrollTo: 'appointment-form' }}
            >
              Book a Consultation
            </Link>
          </div>
        </section>

      </div>

    </>

  );
}
