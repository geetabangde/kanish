import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function AsthmaPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Asthma Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/asthma-management-homeopathy/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the best natural treatment for asthma?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy is one of the most effective natural treatments for asthma. It reduces airway inflammation, strengthens immunity, and decreases the frequency of attacks by addressing the root cause. Individualized remedies like Arsenicum Album, Natrum Sulphuricum, and Blatta Orientalis are commonly used based on the patient's specific symptoms and triggers."
        }
      },
      {
        "@type": "Question",
        "name": "Can homeopathy reduce inhaler dependency?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, consistent homeopathic treatment can significantly reduce the frequency and severity of asthma attacks over time, which gradually decreases the need for inhalers. Patients often report fewer episodes, better breathing, and reduced dependency on rescue inhalers. However, inhaler use should only be tapered under medical supervision to ensure patient safety."
        }
      },
      {
        "@type": "Question",
        "name": "Is homeopathic asthma treatment safe for children?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathic remedies are completely natural, non-toxic, and free from steroidal side effects, making them safe for children of all ages. They come in sweet pill form which children accept easily. Homeopathy also addresses related conditions like allergic rhinitis and adenoid issues that commonly co-exist with childhood asthma."
        }
      },
      {
        "@type": "Question",
        "name": "What are common asthma triggers I should avoid?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Common asthma triggers include dust, pollen, pet dander, mold, cigarette smoke, air pollution, cold air, exercise, respiratory infections, and strong chemical odors. Emotional stress and certain foods can also worsen symptoms. Identifying and avoiding your specific triggers, alongside homeopathic treatment, helps reduce asthma attacks and improves quality of life."
        }
      },
      {
        "@type": "Question",
        "name": "How long does homeopathic treatment take to show results for asthma?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most patients notice improvement in asthma symptoms within 4 to 8 weeks of starting homeopathic treatment, with fewer attacks and better breathing. Long-term results, including reduced inhaler dependency and improved immunity, are usually seen within 3 to 6 months of consistent treatment. Chronic or severe cases may require longer individualized care for lasting relief."
        }
      }
    ]
  };
  const patientFaqs = faqSchema.mainEntity.map(e => ({ q: e.name, a: e.acceptedAnswer.text }));


  return (
    <>
      <SEO
        title="Asthma Treatment in Greater Noida West | Kanishk Homeopathy"
        description="Natural bronchial asthma treatment for children and adults in Greater Noida West. Reduce inhaler dependency and wheezing flare-ups safely with Dr. Kapil Singh."
        keywords="Asthma treatment in Greater Noida West, bronchial asthma homeopathy for adults kids, inhaler dependence reduction homeopathy, chest wheezing breathlessness doctor"
        canonical="https://kanishkhomeopathy.com/treatment/asthma-management-homeopathy/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Safe Homeopathic Treatment for Asthma in Children & Adults</h1>
            <p className="fs-5 text-muted">
              Learn about Asthma, its causes, symptoms, diagnosis,
              and natural treatment options for better breathing and quality of life.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Asthma?</h2>
            <p className="fs-5 text-muted">
              Asthma is a chronic respiratory condition in which the airways become inflamed,
              narrowed, and produce excess mucus, making breathing difficult. It can affect
              people of all ages and is often triggered by allergens, pollution, exercise,
              cold air, or respiratory infections.
            </p>
            <p className="fs-5 text-muted">
              For those suffering from nasal allergies, understanding <Link to="/treatment/allergic-rhinitis-dust-allergy/">Allergic Rhinitis</Link> is also important as it often co-exists with asthma.
            </p>
            <p className="fs-5 text-muted">
              Asthma symptoms may come and go, but the condition itself is usually long-term and needs regular
              management. Some patients only notice mild wheezing during activity, while others experience night
              coughing, chest tightness, and breathlessness after even small triggers. Because it is a reactive
              airway disorder, early control can make a real difference in day-to-day comfort.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>
            <div className="row g-4">
              {[
                "Shortness of breath",
                "Wheezing sound while breathing",
                "Chest tightness or pain",
                "Persistent coughing",
                "Difficulty breathing at night",
                "Fatigue due to poor oxygen supply",
                "Rapid breathing",
                "Frequent respiratory infections"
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
            <h2 className="fw-bold mb-3">Causes of Asthma</h2>
            <p className="fs-5 text-muted">
              Asthma may develop due to a combination of genetic and environmental factors, including:
            </p>
            <ul className="fs-5 text-muted">
              <li>Family history of asthma or allergies</li>
              <li>Exposure to dust, pollen, or pet dander</li>
              <li>Air pollution and smoking</li>
              <li>Cold air or sudden weather changes</li>
              <li>Respiratory infections</li>
              <li>Physical exertion or exercise</li>
              <li>Stress and emotional triggers</li>
            </ul>
            <p className="fs-5 text-muted">
              In many patients, asthma is linked with a sensitive immune system and recurring inflammation in the
              airways. Dust, pollution, smoke, cold weather, and repeated infections can keep the lungs irritated,
              making symptoms worse over time. Children may also have overlapping allergy issues, which is why
              treating the whole pattern matters.
            </p>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>
            <div className="row g-4">
              {[
                { title: "Physical Examination", desc: "Doctor listens to breathing sounds and checks symptoms." },
                { title: "Spirometry Test", desc: "Measures lung function and airflow obstruction." },
                { title: "Peak Flow Test", desc: "Assesses how well air moves out of lungs." },
                { title: "Allergy Testing", desc: "Identifies allergic triggers causing asthma." }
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
              <li>Avoid known allergens and triggers.</li>
              <li>Maintain clean and dust-free surroundings.</li>
              <li>Practice breathing exercises and yoga.</li>
              <li>Follow a healthy, immunity-boosting diet.</li>
              <li>Homeopathic treatment to reduce dependency on inhalers. Learn more in our <Link to="/blog/respiratory-diseases-homeopathy">Respiratory Diseases Guide</Link>.</li>
              <li>Long-term management for fewer asthma attacks.</li>
              <li>Regular medical monitoring for lung health.</li>
            </ul>
            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Asthma</h3>
            <p className="fs-5 text-muted">
              Homeopathy is often chosen for asthma because it focuses on the patient's full pattern of symptoms,
              not just the breathing difficulty. The aim is to reduce susceptibility to triggers, support calmer
              airways, and improve the overall tendency toward recurring attacks. Many patients prefer this
              approach because it is gentle, individualized, and can be used alongside lifestyle control and
              medical supervision.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs usually ask whether asthma gets worse in winter, whether allergies can trigger attacks,
              and how to reduce night-time symptoms. The practical answer is to avoid triggers, maintain regular
              follow-up, and keep rescue medication available as advised by a doctor.
            </p>
          </div>
        </section>
        
        {/* FREQUENTLY ASKED QUESTIONS */}
        <FAQWithSearch faqData={patientFaqs} />


                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="asthma" />

        <DosAndDonts disease="asthma" />


        <RelatedTreatmentsWidget currentId="asthma" />

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Breathing Problems?</h2>
            <p className="fs-5 mb-3">
              Get safe, effective, and long-term Asthma management with personalized care.
            </p>
            <Link className="btn btn-dark btn-lg px-4" to="/" state={{ scrollTo: "appointment-form" }}>
              Book a Consultation
            </Link>
          </div>
        </section>

      </div>
    </>
  );
}
