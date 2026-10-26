import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function SinusitisPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Sinusitis Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/chronic-sinusitis-relief-homeopathy/" }
    ]
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can chronic sinusitis be treated effectively without surgery in Greater Noida West?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathy offers highly effective, non-surgical treatment for chronic sinusitis in Greater Noida West. It helps reduce sinus inflammation, clear nasal blockages, and prevent recurring infections naturally. Individualized remedies strengthen the immune system and address the root cause, whether allergies or nasal polyps, providing long-lasting relief without surgery or antibiotics."
        }
      },
      {
        "@type": "Question",
        "name": "How does homeopathic treatment help in sinus relief?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy strengthens the immune system to stop recurring sinus infections, relieves nasal congestion, reduces facial pain and pressure, and addresses root causes like allergies or nasal polyps without side effects. Constitutional remedies like Kali Bichromicum, Pulsatilla, and Silicea are used based on individual symptom patterns for deep, lasting sinus relief."
        }
      },
      {
        "@type": "Question",
        "name": "Is homeopathy safe for long-term sinus problems?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathic medicines for sinusitis are gentle, non-habit-forming, and well-tolerated for long-term use. They provide lasting relief from sinus headaches, post-nasal drip, nasal blockage, and facial pressure without the risk of antibiotic resistance or steroid side effects, making them ideal for patients with chronic or recurrent sinusitis."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between acute and chronic sinusitis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Acute sinusitis lasts less than 4 weeks and is usually caused by a viral or bacterial infection following a cold. Chronic sinusitis persists for 12 weeks or more and is often linked to allergies, nasal polyps, or a weakened immune system. Homeopathy is particularly effective for chronic sinusitis by addressing the underlying immune and allergic imbalance."
        }
      },
      {
        "@type": "Question",
        "name": "What triggers chronic sinusitis and how can I prevent it?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Chronic sinusitis is triggered by allergic rhinitis, dust and pollution exposure, frequent colds, nasal polyps, deviated nasal septum, and a weakened immune system. Prevention includes avoiding allergens, staying hydrated, practicing steam inhalation, maintaining clean indoor air, eating immunity-boosting foods, and starting homeopathic treatment early to reduce recurrence."
        }
      }
    ]
  };
  const patientFaqs = faqJsonLd.mainEntity.map(e => ({ q: e.name, a: e.acceptedAnswer.text }));


  return (
    <>
      <SEO
        title="Chronic Sinusitis Treatment Without Surgery | Greater Noida West"
        description="Non-surgical chronic sinusitis and sinus headache relief in Greater Noida West. Reduce nasal congestion, polyps, and post-nasal drip naturally with Dr. Kapil Singh."
        keywords="Chronic sinusitis treatment without surgery, sinus headache and congestion homeopathy, maxillary and frontal sinus relief Greater Noida, nasal polyp shrinkage with homeopathy"
        canonical="https://kanishkhomeopathy.com/treatment/chronic-sinusitis-relief-homeopathy/"
        jsonLd={[faqJsonLd, breadcrumb]}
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
            <p className="fs-5 text-muted">
              Chronic sinusitis can feel like a cycle that never fully clears. A blocked nose, thick discharge,
              pressure around the cheeks or forehead, reduced smell, and repeated head heaviness can affect work,
              sleep, and concentration. In some patients, symptoms are seasonal, while in others they continue
              for months because the sinuses stay inflamed and irritated.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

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
            <p className="fs-5 text-muted">
              In many cases, sinusitis begins after a common cold and then stays active because of allergy
              sensitivity, poor sinus drainage, or repeated exposure to dust and pollution. A deviated septum,
              nasal polyps, or chronic inflammation can make it even harder for the sinuses to drain properly,
              which is why recurring cases need a deeper look at the root cause.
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
              <li>Steam inhalation to relieve nasal congestion.</li>
              <li>Avoiding allergens and polluted environments.</li>
              <li>Staying well-hydrated.</li>
              <li>Using saline nasal sprays or rinses.</li>
              <li>Homeopathic treatment for long-term sinus relief. Read our <Link to="/blog/respiratory-diseases-homeopathy">Respiratory Diseases Blog</Link> for more insights.</li>
              <li>Strengthening immunity through proper nutrition.</li>
              <li>Managing stress and ensuring adequate rest.</li>
            </ul>
            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Sinusitis</h3>
            <p className="fs-5 text-muted">
              Homeopathy is used for sinusitis because it aims to reduce the tendency toward repeated inflammation
              instead of only giving temporary relief from congestion. The remedy choice depends on the full
              symptom picture, such as whether the discharge is thick or watery, whether pressure is worse in the
              morning, and whether allergies or infections are the main trigger. That individualized approach can
              support more durable control over time.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs often ask whether sinusitis can return after treatment, whether steam is enough, and
              how to avoid repeated episodes. The answer is that consistent prevention matters: keep exposure to
              dust and smoke low, stay hydrated, treat allergies early, and follow a plan that addresses the root
              tendency to inflammation.
            </p>
          </div>
        </section>
        
        {/* FREQUENTLY ASKED QUESTIONS */}
        <FAQWithSearch faqData={patientFaqs} />


                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="sinusitis" />

        <DosAndDonts disease="sinusitis" />


        <RelatedTreatmentsWidget currentId="sinusitis" />

        <Appoinmentform />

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
