import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";
import TreatmentStickyBar from "../../Component/TreatmentStickyBar.jsx";
import { FaCheckCircle } from "react-icons/fa";


export function SciaticaPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Sciatica Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/sciatica-pain-relief-greater-noida" }
    ]
  };

  const sciaticaFaqs = [
    {
      q: "What is Sciatica?",
      a: "Sciatica is a condition characterized by pain that radiates along the path of the sciatic nerve, which runs from the lower back through the hips and buttocks and down each leg. It typically affects one side of the body and can range from a mild ache to sharp, burning pain that makes walking and sitting difficult."
    },
    {
      q: "What are the common symptoms of Sciatica?",
      a: "Common symptoms of sciatica include lower back pain, pain radiating down one leg, burning or shooting sensations, numbness, tingling, and muscle weakness in the affected leg or foot. Pain typically worsens when sitting for long periods, sneezing, or coughing, and may make standing or walking uncomfortable for extended durations."
    },
    {
      q: "Can Sciatica be treated without surgery?",
      a: "Yes, sciatica can often be treated effectively without surgery. Homeopathic treatment, physiotherapy, lifestyle modifications, postural correction, and targeted stretching exercises are widely used to relieve sciatic nerve compression. Homeopathy in particular focuses on long-term nerve healing and addressing the root cause rather than just suppressing pain temporarily."
    },
    {
      q: "What causes Sciatica pain to worsen?",
      a: "Sciatica pain commonly worsens due to prolonged sitting, poor posture, sudden bending or twisting movements, obesity, sedentary lifestyle, and heavy lifting. Sleeping on a soft mattress, wearing high heels, and muscle tension in the piriformis area can also aggravate sciatic nerve pressure and intensify pain along the leg."
    },
    {
      q: "How long does Sciatica take to heal with homeopathic treatment?",
      a: "The healing time for sciatica with homeopathic treatment varies based on the severity and underlying cause. Mild cases may show improvement within 4 to 8 weeks, while chronic or severe sciatica may require 3 to 6 months of consistent treatment. Homeopathy works gradually by reducing nerve inflammation, strengthening the spine, and preventing recurrence for lasting relief."
    }
  ];

  // JSON-LD Schema for SEO
  const sciaticaFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": sciaticaFaqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <>
      <SEO
        title="Sciatica Treatment in Greater Noida West | Dr. Kapil Singh"
        description="Effective, non-surgical sciatica pain relief in Greater Noida West. Relieve radiating leg nerve pain and numbness naturally with Dr. Kapil Singh. Consult today."
        keywords="Sciatica treatment in Greater Noida West, sciatic nerve pain relief homeopathy, radiating leg pain doctor Greater Noida, homeopathy for pinched sciatic nerve"
        canonical="https://kanishkhomeopathy.com/treatment/sciatica-pain-relief-greater-noida"
        jsonLd={[sciaticaFaqSchema, breadcrumb]}
      />
      <TreatmentStickyBar treatmentName="Sciatica Treatment" />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Effective Sciatica Treatment in Greater Noida West</h1>
            <p className="fs-5 text-muted">
              Learn about Sciatica, its symptoms, causes, diagnosis,
              and effective natural treatment options for long-lasting nerve pain relief.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Sciatica?</h2>
            <p className="fs-5 text-muted">
              Sciatica is a condition characterized by pain that radiates along the path of the sciatic nerve,
              which runs from the lower back through the hips, buttocks, and down each leg. It usually occurs
              when the sciatic nerve is compressed due to a herniated disc, bone spur, or spinal narrowing.
              Sciatica can be acute or chronic and may significantly affect daily activities.
            </p>
            <p className="fs-5 text-muted">
              Many people describe sciatica as a sharp, electric, burning, or pulling pain that moves from the
              lower spine into the thigh or calf. It may come and go, or remain constant, and it often becomes
              more noticeable after long sitting, lifting, bending, or sudden movement. In some patients, the
              discomfort is not only pain but also numbness, weakness, or a feeling that the leg is not fully
              supporting the body.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Lower back pain",
                "Pain radiating to one leg",
                "Burning or shooting pain",
                "Numbness or tingling in the leg",
                "Weakness in affected leg or foot",
                "Pain worsens while sitting",
                "Difficulty standing or walking",
                "Reduced mobility"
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
            <h2 className="fw-bold mb-3">Causes of Sciatica</h2>
            <p className="fs-5 text-muted">
              Sciatica can develop due to various underlying conditions, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Herniated or slipped disc</li>
              <li>Spinal stenosis</li>
              <li>Degenerative disc disease</li>
              <li>Spondylolisthesis</li>
              <li>Prolonged sitting or poor posture</li>
              <li>Obesity or excess body weight</li>
              <li>Injury or trauma to the spine</li>
            </ul>
            <p className="fs-5 text-muted">
              Sciatica can also be triggered by muscle spasm in the lower back or piriformis region, repeated
              strain from driving or desk work, and inactivity that weakens the core muscles supporting the spine.
              When these problems continue for a long time, inflammation around the nerve can become chronic and
              the pain may start to affect sleep, concentration, and mobility.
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
                  desc: "Checking reflexes, muscle strength, and pain response."
                },
                {
                  title: "Medical History Review",
                  desc: "Evaluating pain pattern, duration, and triggers."
                },
                {
                  title: "X-ray",
                  desc: "Helps detect bone spurs or spinal alignment issues."
                },
                {
                  title: "MRI or CT Scan",
                  desc: "Used to identify nerve compression or disc problems."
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
              <li>Rest and avoiding activities that worsen pain.</li>
              <li>Hot or cold compress for pain relief.</li>
              <li>Regular stretching and gentle exercises.</li>
              <li>Maintaining proper posture.</li>
              <li>Homeopathic treatment for long-term nerve healing.</li>
              <li>Weight management to reduce spinal pressure.</li>
              <li>Stress management and adequate sleep.</li>
              <li>Consult for related issues like <Link to="/treatment/joint-pain-arthritis-homeopathy/">Joint Pains & Arthritis</Link>.</li>
            </ul>
            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Sciatica</h3>
            <p className="fs-5 text-muted">
              Homeopathy is often chosen because it does more than dull the pain. It aims to understand whether
              the sciatica is driven by disc issues, inflammation, stiffness, muscle spasm, or nerve sensitivity,
              then selects a remedy based on the full symptom picture. This individualized approach can support
              better comfort, better mobility, and fewer repeat flare-ups over time. Many patients prefer it
              because it is gentle, non-addictive, and suitable for long-term support alongside posture correction
              and exercise.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs commonly include questions like whether sciatica can improve without surgery, whether
              sitting worsens the condition, and how to reduce recurrence. The practical answer is that early care
              matters most. If you address posture, movement, and the underlying inflammation early, the chances of
              chronic nerve irritation usually become much lower.
            </p>
            <p className="fs-5 text-muted">
              You can also read our <Link to="/news/sciatica-homeopathic-treatment">Sciatica treatment blog</Link> for a more detailed guide on symptoms and recovery.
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
        <FAQWithSearch faqData={sciaticaFaqs} />



        {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="sciatica" />

        <DosAndDonts disease="sciatica" />


        <RelatedTreatmentsWidget currentId="sciatica" />

<Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Sciatic Nerve Pain?</h2>
            <p className="fs-5 mb-3">
              Experience gentle, natural, and long-lasting relief from Sciatica.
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
