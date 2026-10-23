import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx';
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import { FaCheckCircle } from "react-icons/fa";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function AllergicBronchitisPage() {
  const bronchitisFaqs = [
    {
      q: "How does homeopathy treat allergic bronchitis and persistent chronic cough?",
      a: "Homeopathy desensitizes the hyper-reactive bronchial airways and calms chronic inflammation naturally. By stimulating respiratory mucosal immunity, it eliminates coughing spells without sedating cough syrups."
    },
    {
      q: "How quickly can I expect relief from coughing fits and chest tightness?",
      a: "Acute coughing spasms, throat tickling, and nocturnal coughing fits typically show meaningful improvement within 7 to 14 days. Deep constitutional healing to prevent seasonal bronchitis takes 2 to 4 months."
    },
    {
      q: "Can homeopathic remedies help reduce my reliance on inhalers or cough syrups?",
      a: "Yes. As bronchial inflammation subsides and airway hyper-responsiveness normalizes, patients find their requirement for bronchodilators and suppressive syrups steadily decreases under medical guidance."
    },
    {
      q: "Can children with seasonal bronchitis safely take homeopathic medicines?",
      a: "Yes. Homeopathic remedies are gentle, sweet-tasting, non-toxic, and free from side effects, making them the preferred treatment for infants and young children prone to recurrent chest colds."
    },
    {
      q: "What environmental precautions should I take during allergic bronchitis treatment?",
      a: "Avoid exposure to cold night air, tobacco smoke, harsh chemical fumes, and construction dust. Using an air purifier in NCR cities and drinking warm water throughout the day accelerates recovery."
    }
  ];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Allergic Bronchitis Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/allergic-bronchitis" }
    ]
  };

  return (
    <>
      <SEO
        title="Allergic Bronchitis & Chronic Cough Treatment | Greater Noida West"
        description="Effective homeopathic relief for allergic bronchitis and chronic chest cough in Greater Noida West. Soothe inflamed airways naturally with Dr. Kapil Singh."
        keywords="Allergic bronchitis homeopathic treatment, persistent dry allergic cough cure, chronic bronchial inflammation homeopathy, post-viral reactive cough doctor Greater Noida"
        canonical="https://kanishkhomeopathy.com/treatment/allergic-bronchitis"
        jsonLd={breadcrumb}
      />



      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Allergic Bronchitis</h1>
            <p className="fs-5 text-muted">
              Understand symptoms, causes, diagnosis, and management of allergic bronchitis — a condition where the airways become inflamed due to allergic triggers.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Allergic Bronchitis?</h2>
            <p className="fs-5 text-muted">
              Allergic Bronchitis is an inflammation of the bronchi (airways) caused by exposure to allergens
              such as dust, smoke, pollen, strong odors, pet dander, and pollution.
              It leads to coughing, breathlessness, chest tightness, and mucus production.
              This condition may be acute or chronic and often worsens during seasonal changes.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Persistent cough (usually dry or with mucus)",
                "Breathlessness or difficulty breathing",
                "Wheezing sound during breathing",
                "Chest tightness",
                "Fatigue and weakness",
                "Excessive mucus formation",
                "Symptoms worsen after exposure to allergens",
                "Early morning or night-time coughing"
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
            <h2 className="fw-bold mb-3">Causes of Allergic Bronchitis</h2>
            <p className="fs-5 text-muted">
              Allergic Bronchitis occurs when allergens irritate the airways and trigger inflammation. Major causes include:
            </p>

            <ul className="fs-5 text-muted">
              <li>Dust, pollution, and smoke exposure</li>
              <li>Pollen, mold, and fungal spores</li>
              <li>Strong odors or chemicals (perfumes, cleaning agents)</li>
              <li>Pet hair, dander, or feathers</li>
              <li>Cold weather or sudden temperature changes</li>
              <li>Frequent respiratory infections</li>
              <li>Weak lung immunity</li>
              <li>Genetic susceptibility to allergies</li>
            </ul>
          </div>
        </section>

        {/* DIAGNOSIS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>

            <div className="row g-4">
              {[
                {
                  title: "Physical Examination",
                  desc: "Checking breath sounds, wheezing, and chest congestion."
                },
                {
                  title: "Chest X-ray",
                  desc: "Rules out lung infections or pneumonia."
                },
                {
                  title: "Spirometry (Lung Function Test)",
                  desc: "Measures airflow and lung capacity."
                },
                {
                  title: "Allergy Test",
                  desc: "Identifies allergens such as dust, pollen, pets, etc."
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

        
        {/* DR. KAPIL SINGH HOMEOPATHIC APPROACH */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-3">Dr. Kapil Singh’s Homeopathic Approach to Allergic Bronchitis</h2>
            <p className="fs-5 text-muted">
              Allergic bronchitis involves persistent inflammation and hypersensitivity of the bronchial airways, often resulting in lingering dry coughs, chest tightness, and reactive wheezing. At Kanishk Homeopathy in Greater Noida West, Dr. Kapil Singh approaches allergic bronchitis by targeting the underlying hyper-responsive respiratory immune system rather than relying indefinitely on cough suppressants or steroid inhalers. Remedies such as Blatta Orientalis, Drosera Rotundifolia, Ipecacuanha, and Arsenicum Album are tailored to the patient’s specific cough modalities, environmental dust sensitivity, and weather triggers.
            </p>
            <p className="fs-5 text-muted">
              Homeopathic medicines soothe inflamed bronchial mucosa, liquefy tenacious mucus, and reduce hypersensitivity to air pollution, cold drafts, and seasonal pollen. This targeted immune strengthening prevents acute attacks from turning into chronic bronchial remodeling, allowing patients to breathe comfortably, sleep through the night without coughing spells, and achieve lasting pulmonary vitality.
            </p>
          </div>
        </section>

        {/* FAQ ACCORDION WITH SEARCH & SCHEMA */}
        <FAQWithSearch faqData={bronchitisFaqs} />

        {/* MANAGEMENT */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>

            <ul className="fs-5 text-muted">
              <li>Avoid exposure to dust, smoke, and pollution.</li>
              <li>Use masks in polluted or dusty environments.</li>
              <li>Keep home dust-free; use air purifiers if possible.</li>
              <li>Steam inhalation to reduce airway congestion.</li>
              <li>Warm water drinking to reduce irritation.</li>
              <li>Breathing exercises and yoga to strengthen lungs.</li>
              <li>Homeopathy may help reduce allergic sensitivity and improve immunity.</li>
              <li>Seek immediate care if breathing difficulty increases.</li>
            </ul>
          </div>
        </section>
                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="allergic-bronchitis" />

        <DosAndDonts disease="allergic-bronchitis" />


        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Suffering from Persistent Cough or Breathlessness?</h2>
            <p className="fs-5 mb-3">
              Get expert treatment and long-term relief from allergic bronchitis.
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
