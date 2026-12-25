import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";
import slipDiscImg from "../../assets/img/slip_disc_recovery.webp";

export function SlipDiscPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Slip Disc Treatment", "item": "https://kanishkhomeopathy.com/treatment/slip-disc-recovery-without-surgery/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Slip Disc?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Slip Disc, medically known as a herniated or prolapsed disc, occurs when the soft inner portion of an intervertebral disc bulges or slips out through its outer layer, potentially pressing on nearby nerves. This causes pain, numbness, and weakness along the nerve path. It most commonly affects the lower back (lumbar) and neck (cervical) regions of the spine."
        }
      },
      {
        "@type": "Question",
        "name": "What are the common symptoms of a Slip Disc?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Common symptoms of Slip Disc include severe lower back or neck pain, pain radiating down the arms or legs (sciatica), numbness, tingling, muscle weakness, difficulty bending or standing, and pain that worsens with movement, coughing, or sneezing. Symptoms depend on which disc is affected and how much pressure is placed on surrounding nerves."
        }
      },
      {
        "@type": "Question",
        "name": "Can Slip Disc be treated without surgery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, many cases of Slip Disc can be effectively managed without surgery using natural homeopathic treatments, physiotherapy, and lifestyle adjustments. Homeopathic remedies reduce nerve inflammation, relieve pain, and support disc healing. Most patients experience significant improvement with conservative treatment, avoiding the risks and recovery time associated with spinal surgery."
        }
      },
      {
        "@type": "Question",
        "name": "How is Slip Disc diagnosed?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Slip Disc diagnosis involves a thorough physical examination to assess pain, reflexes, muscle strength, and nerve function, along with a detailed medical history review. Imaging tests like MRI scan are the gold standard to confirm disc herniation and nerve compression. CT scans or X-rays may also be used to rule out other spinal conditions causing similar symptoms."
        }
      },
      {
        "@type": "Question",
        "name": "How long does Slip Disc take to heal with homeopathic treatment?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Recovery time for Slip Disc with homeopathic treatment depends on the severity and duration of the condition. Mild to moderate cases typically show noticeable improvement within 6 to 12 weeks. Chronic or severe cases may require 3 to 6 months of consistent treatment. Homeopathy works by reducing nerve inflammation, relieving pain, and supporting the body's natural disc healing process."
        }
      }
    ]
  };
  const patientFaqs = faqSchema.mainEntity.map(e => ({ q: e.name, a: e.acceptedAnswer.text }));


  return (
    <>
      <SEO
        title="Slip Disc Treatment Without Surgery in Greater Noida West"
        description="Non-surgical slip disc and herniated disc recovery in Greater Noida West. Relieve L4-L5 nerve compression naturally with Dr. Kapil Singh. Consult today."
        keywords="Slip disc treatment without surgery, herniated disc homeopathy Greater Noida, disc bulge recovery without operation, lumbar disc prolapse homeopathic doctor"
        canonical="https://kanishkhomeopathy.com/treatment/slip-disc-recovery-without-surgery/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Slip Disc & Herniated Disc Recovery</h1>
            <p className="fs-5 text-muted">
              Learn about Slip Disc, its symptoms, causes, diagnosis,
              and effective natural treatment options for back and nerve pain.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <h2 className="fw-bold mb-3">What is Slip Disc?</h2>
                <p className="fs-5 text-muted">
                  Slip Disc, medically known as a herniated or prolapsed disc, occurs when the soft
                  inner portion of an intervertebral disc bulges or slips out through its outer layer.
                  This can put pressure on nearby nerves, causing pain, numbness, or weakness. Slip
                  Disc commonly affects the lower back and neck regions.
                </p>
                <p className="fs-5 text-muted">
                  If you are experiencing neck pain associated with spinal issues, you may also want to read about <Link to="/treatment/cervical-spondylosis-neck-pain/">Cervical Spondylosis</Link>.
                </p>
                <p className="fs-5 text-muted">
                  Symptoms can range from mild stiffness to severe radiating pain into the arm or leg. Some
                  patients notice pain after lifting, sitting for long hours, or waking up from sleep, while others
                  develop numbness or weakness that affects normal activities like walking, bending, or holding
                  objects.
                </p>
              </div>
              <div className="col-lg-6 text-center">
                <img
                  src={slipDiscImg}
                  alt="Slip disc recovery without surgery homeopathy"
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
                "Severe lower back or neck pain",
                "Pain radiating to arms or legs",
                "Numbness or tingling sensation",
                "Muscle weakness",
                "Difficulty bending or standing",
                "Pain worsens on movement",
                "Sciatic pain (leg pain)",
                "Reduced spinal flexibility"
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
            <h2 className="fw-bold mb-3">Causes of Slip Disc</h2>
            <p className="fs-5 text-muted">
              Slip Disc can develop due to several contributing factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Age-related disc degeneration</li>
              <li>Poor posture or prolonged sitting</li>
              <li>Heavy lifting or sudden strain</li>
              <li>Obesity or excess body weight</li>
              <li>Lack of physical activity</li>
              <li>Spinal injury or trauma</li>
              <li>Repetitive stress on the spine</li>
            </ul>
            <p className="fs-5 text-muted">
              Slip disc pain often becomes worse when the supporting muscles are weak and the spine is under
              repeated pressure. Long driving hours, desk work, sudden twisting, and poor bending habits can all
              contribute to disc bulging or make an existing problem flare up again.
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
                  desc: "Assessing pain, reflexes, muscle strength, and nerve function."
                },
                {
                  title: "Medical History Review",
                  desc: "Understanding pain onset, posture habits, and injury history."
                },
                {
                  title: "MRI Scan",
                  desc: "Confirms disc herniation and nerve compression."
                },
                {
                  title: "CT Scan or X-ray",
                  desc: "Used to rule out other spinal conditions."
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
              <li>Maintaining correct posture during daily activities.</li>
              <li>Avoiding heavy lifting and sudden movements.</li>
              <li>Regular physiotherapy and gentle exercises.</li>
              <li>Weight management to reduce spinal pressure.</li>
              <li>Applying hot or cold compresses for pain relief.</li>
              <li>Homeopathic treatment for long-term recovery.</li>
              <li>Adequate rest and stress management.</li>
            </ul>
            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Slip Disc</h3>
            <p className="fs-5 text-muted">
              Homeopathy is used for slip disc because it focuses on reducing pain, inflammation, and nerve
              irritation while also addressing the body's tendency to repeat the problem. The treatment is chosen
              according to the exact type of pain, whether it is sharp, aching, burning, or shooting, and whether
              it worsens from movement, sitting, or coughing. That makes care more individualized and often easier
              to continue long term.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs usually ask whether surgery is necessary, how long recovery takes, and whether the disc
              can heal naturally. The answer depends on severity, but many people improve with a proper mix of
              posture correction, strengthening, and supportive homeopathic care.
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
        <HealingJourneyTimeline disease="slip-disc" />

        <DosAndDonts disease="slip-disc" />


        <RelatedTreatmentsWidget currentId="slip-disc" />

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Back or Nerve Pain?</h2>
            <p className="fs-5 mb-3">
              Get personalized, gentle, and effective treatment for Slip Disc without surgery.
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
