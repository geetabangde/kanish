import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx'
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";
import TreatmentStickyBar from "../../Component/TreatmentStickyBar.jsx";

export function AllergicRhinitisPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Allergic Rhinitis Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/allergic-rhinitis-dust-allergy/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the common triggers for allergic rhinitis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Common triggers for allergic rhinitis include pollen, dust mites, pet dander, mold spores, air pollution, smoke, and strong chemical odors. Seasonal changes and indoor allergens like bedding dust can also trigger nasal inflammation. Identifying and avoiding specific triggers is the first and most important step toward managing allergic rhinitis effectively."
        }
      },
      {
        "@type": "Question",
        "name": "How can I get relief from dust allergy naturally?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Natural relief from dust allergy includes keeping indoor spaces clean, using air purifiers, washing bedding frequently, and practicing steam inhalation. Homeopathy provides effective, long-term relief from dust allergy and sneezing by addressing the underlying immune sensitivity with individualized remedies like Allium Cepa, Arsenicum Album, and Sabadilla."
        }
      },
      {
        "@type": "Question",
        "name": "Can allergic rhinitis lead to other respiratory issues?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, untreated allergic rhinitis can worsen and lead to conditions like chronic sinusitis, nasal polyps, ear infections, and asthma. Persistent nasal inflammation weakens the respiratory tract's defenses, making it more vulnerable to infections. Early homeopathic treatment reduces the risk of such complications by correcting immune hypersensitivity at its root."
        }
      },
      {
        "@type": "Question",
        "name": "Is allergic rhinitis a permanent condition?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Allergic rhinitis is a chronic condition that can be managed effectively but may not fully disappear without proper treatment. With consistent homeopathic care, allergen avoidance, immune strengthening, and dietary changes, the severity and frequency of allergic episodes can be significantly reduced, and many patients experience lasting relief with minimal recurrence."
        }
      },
      {
        "@type": "Question",
        "name": "What is the difference between allergic rhinitis and sinusitis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Allergic rhinitis is an immune reaction to allergens causing sneezing, runny nose, and watery eyes, while sinusitis is an inflammation or infection of the sinus cavities causing facial pain, pressure, and thick discharge. Both conditions can co-exist, and untreated allergic rhinitis is a leading cause of chronic sinusitis. Homeopathy addresses both conditions holistically."
        }
      }
    ]
  };
  const patientFaqs = faqSchema.mainEntity.map(e => ({ q: e.name, a: e.acceptedAnswer.text }));


  return (
    <>
      <SEO
        title="Allergic Rhinitis & Dust Allergy Treatment in Greater Noida West"
        description="Permanent relief from allergic rhinitis, morning sneezing, and dust allergies with personalized homeopathy in Greater Noida West. Safe care by Dr. Kapil Singh."
        keywords="Allergic rhinitis and dust allergy treatment homeopathy, pollen and dust sneezing cure Greater Noida, morning sneezing allergy homeopathic doctor, seasonal hay fever homeopathy"
        canonical="https://kanishkhomeopathy.com/treatment/allergic-rhinitis-dust-allergy/"
        jsonLd={[faqSchema, breadcrumb]}
      />
      <TreatmentStickyBar treatmentName="Allergic Rhinitis Treatment" />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Allergic Rhinitis & Dust Allergy Treatment</h1>
            <p className="fs-5 text-muted">
              Learn about the causes, symptoms, diagnosis, and effective treatments for Allergic Rhinitis to improve your breathing and daily comfort.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Allergic Rhinitis?</h2>
            <p className="fs-5 text-muted">
              Allergic Rhinitis, commonly known as hay fever, is an allergic reaction
              that occurs when your immune system overreacts to substances like pollen,
              dust mites, animal dander, or mould. This results in inflammation of the
              nasal passages, causing sneezing, congestion, and irritation.
            </p>
            <p className="fs-5 text-muted">
              Nasal allergies are often linked to other sinus issues. You can read more about <Link to="/treatment/chronic-sinusitis-relief-homeopathy/">Sinusitis Treatment</Link> for comprehensive relief.
            </p>
            <p className="fs-5 text-muted">
              The condition may be seasonal, triggered by pollen and weather changes, or perennial, meaning it
              happens throughout the year because of dust mites, mould, pets, or indoor allergens. Some people
              also develop a strong morning sneezing pattern, while others notice worsening symptoms in air
              conditioned rooms, while cleaning, or after exposure to smoke and pollution.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>
            <div className="row g-4">
              {[
                "Frequent Sneezing",
                "Runny or Stuffy Nose",
                "Itchy Nose or Throat",
                "Watery or Red Eyes",
                "Postnasal Drip",
                "Coughing",
                "Fatigue",
                "Facial Pressure or Headache",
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
            <h2 className="fw-bold mb-3">Causes of Allergic Rhinitis</h2>
            <p className="fs-5 text-muted">
              Allergic Rhinitis is triggered when allergens enter the body and the immune
              system perceives them as harmful. This causes the release of histamine,
              leading to inflammation and symptoms. Common triggers include pollen, dust mites,
              pet dander, mould spores, and environmental pollutants.
            </p>
            <p className="fs-5 text-muted">
              The real problem is not just the allergen itself but the immune system's overreaction. That is why
              repeated exposure can keep causing sneezing, blockage, itching, and watery eyes even when the person
              tries regular over-the-counter remedies. Identifying the trigger pattern is essential for lasting
              control.
            </p>
            <p className="fs-5 text-muted">
              If you want a broader overview, read our <Link to="/blog/respiratory-diseases-homeopathy">Respiratory Diseases Blog</Link> for related treatment ideas.
            </p>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>
            <div className="row g-4">
              {[
                { title: "Medical History", desc: "A review of your symptoms, triggers, and environmental exposure." },
                { title: "Physical Examination", desc: "Checking nasal passages, throat, and eyes for inflammation." },
                { title: "Allergy Testing", desc: "Skin prick or blood tests to identify specific allergens." },
                { title: "Symptom Tracking", desc: "Monitoring symptom patterns based on seasons or environments." }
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

        {/* MANAGEMENT SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>
            <ul className="fs-5 text-muted">
              <li>Avoid exposure to known allergens like pollen, dust, and pets.</li>
              <li>Use prescribed antihistamines or nasal corticosteroids.</li>
              <li>Keep indoor air clean using filters or air purifiers.</li>
              <li>Rinse nasal passages with saline water for relief.</li>
              <li>Consider long-term immunotherapy for chronic cases. You can also explore our <Link to="/blog/respiratory-diseases-homeopathy">Respiratory Diseases Blog</Link> for homeopathic perspectives.</li>
            </ul>
            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Allergic Rhinitis</h3>
            <p className="fs-5 text-muted">
              Homeopathy may help by calming the body's oversensitive response to allergens rather than only
              temporarily drying the nose or suppressing sneezing. Remedies are chosen according to how the
              symptoms behave, whether there is watery discharge, blockage, itching, or repeated colds. This
              individualized approach can be useful for patients who want long-term management instead of short
              bursts of relief.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs usually ask if allergic rhinitis can be cured permanently, whether it can lead to
              asthma or sinusitis, and what makes dust allergy worse. The most practical answer is that control
              improves when treatment is combined with trigger avoidance, home care, and consistent follow-up.
            </p>
          </div>
        </section>
        
        {/* FREQUENTLY ASKED QUESTIONS */}
        <FAQWithSearch faqData={patientFaqs} />


                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="allergic-rhinitis" />

        <DosAndDonts disease="allergic-rhinitis" />


        <RelatedTreatmentsWidget currentId="allergic-rhinitis" />

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Allergic Rhinitis?</h2>
            <p className="fs-5 mb-3">
              Get expert guidance, personalised treatment plans, and long-term allergy management.
            </p>
            <Link className="btn btn-dark btn-lg px-4" to="/" state={{ scrollTo: 'appointment-form' }}>Book a Consultation</Link>
          </div>
        </section>

      </div>
    </>
  );
}
