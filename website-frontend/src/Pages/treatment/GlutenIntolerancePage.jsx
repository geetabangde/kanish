import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx';
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function GlutenIntolerancePage() {
  const glutenFaqs = [
    {
      q: "Can homeopathy help treat gluten intolerance and digestive sensitivities?",
      a: "Yes. Homeopathy supports gut lining repair, calms digestive inflammation, and helps modulate immune reactivity, significantly improving digestive comfort, reducing bloating, and supporting natural nutrient absorption."
    },
    {
      q: "What is the difference between Celiac Disease and Non-Celiac Gluten Sensitivity in homeopathy?",
      a: "Celiac disease is an autoimmune condition causing villous atrophy, requiring lifelong gluten avoidance alongside supportive care. Non-celiac gluten sensitivity involves functional gut inflammation and digestive sensitivity, which homeopathy can significantly help manage and improve over time."
    },
    {
      q: "How long does it take to repair the gut lining and stop bloating after eating?",
      a: "Most patients experience a marked reduction in abdominal cramping, gas, and irregular stools within 3 to 6 weeks. Complete gut barrier restoration typically takes 3 to 6 months of constitutional treatment."
    },
    {
      q: "Will I ever be able to reintroduce moderate amounts of wheat into my diet?",
      a: "Many patients with non-celiac gluten sensitivity who undergo full constitutional homeopathic treatment report being able to reintroduce moderate amounts of wheat without experiencing bloating, fatigue, or diarrhea."
    },
    {
      q: "Are there any side effects with homeopathic medicines for digestive disorders?",
      a: "None. Homeopathic medicines are completely natural, non-toxic, and non-habit forming. They promote natural digestive healing without causing dependency or interfering with nutrient absorption."
    }
  ];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Gluten Intolerance Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/gluten-intolerance" }
    ]
  };

  return (
    <>
      <SEO
        title="Gluten Intolerance & Wheat Allergy Treatment | Greater Noida West"
        description="Natural homeopathic treatment for gluten sensitivity and wheat allergy in Greater Noida West. Heal gut lining, reduce bloating, and improve digestion safely."
        keywords="Gluten intolerance and wheat allergy homeopathy, non-celiac gluten sensitivity natural treatment, wheat allergy bloating cure Greater Noida, malabsorption gut lining recovery homeopathy"
        canonical="https://kanishkhomeopathy.com/treatment/gluten-intolerance"
        jsonLd={breadcrumb}
      />


      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Gluten Intolerance</h1>
            <p className="fs-5 text-muted">
              Understand the symptoms, causes, diagnosis, and management of gluten intolerance to improve your digestive health.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Gluten Intolerance?</h2>
            <p className="fs-5 text-muted">
              Gluten intolerance, also known as non-celiac gluten sensitivity, is a condition
              where the body reacts negatively to foods that contain gluten. Unlike celiac
              disease, gluten intolerance does not damage the small intestine but can cause
              significant discomfort and long-term symptoms.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>
            <div className="row g-4">
              {[
                "Bloating & Gas",
                "Abdominal Pain",
                "Diarrhoea or Constipation",
                "Fatigue & Low Energy",
                "Headaches or Migraines",
                "Brain Fog",
                "Skin Rashes",
                "Joint or Muscle Pain",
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
            <h2 className="fw-bold mb-3">Causes of Gluten Intolerance</h2>
            <p className="fs-5 text-muted">
              The exact cause is still being researched, but gluten intolerance is believed
              to be linked with immune system reactions, genetics, and digestive sensitivity.
              Consuming gluten-containing foods like wheat, barley, and rye often triggers
              symptoms.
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
                  title: "Medical History",
                  desc: "Your doctor reviews symptoms, diet habits, and family background."
                },
                {
                  title: "Blood Tests",
                  desc: "To rule out celiac disease and wheat allergy."
                },
                {
                  title: "Elimination Diet",
                  desc: "A gluten-free diet trial to check if symptoms improve."
                },
                {
                  title: "Response Monitoring",
                  desc: "Symptoms are tracked after reintroducing gluten."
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

        {/* MANAGEMENT SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>
            <ul className="fs-5 text-muted">
              <li>Avoid foods containing wheat, barley, rye, and products made from them.</li>
              <li>Follow a structured gluten-free diet recommended by a specialist.</li>
              <li>Monitor food labels carefully to avoid hidden gluten.</li>
              <li>Consider nutritional supplements if you have deficiencies.</li>
              <li>Regular follow-ups with a gastroenterologist or dietician.</li>
            </ul>
          </div>
        </section>
        
        {/* DR. KAPIL SINGH HOMEOPATHIC APPROACH */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-3">Dr. Kapil Singh’s Homeopathic Approach to Gluten Intolerance</h2>
            <p className="fs-5 text-muted">
              Non-celiac gluten sensitivity and wheat intolerance stem from compromised intestinal permeability ("leaky gut") and chronic mucosal inflammation that causes bloating, abdominal cramping, brain fog, and chronic fatigue. At Kanishk Homeopathy, Dr. Kapil Singh provides restorative gut therapy designed to heal the digestive lining rather than merely prescribing lifelong dietary deprivation. Comprehensive constitutional case-taking identifies digestive enzyme insufficiencies, microbiome imbalance, and underlying metabolic weaknesses. Remedies like Lycopodium Clavatum, Carbo Vegetabilis, Nux Vomica, and Alumina are selected based on the patient's individual gastric response.
            </p>
            <p className="fs-5 text-muted">
              By calming immune reactivity in the gut-associated lymphoid tissue (GALT) and stimulating healthy digestive secretions, homeopathy strengthens intestinal barrier function. Over the course of treatment, patients experience substantial relief from painful bloating, gas, irregular bowel movements, and chronic fatigue, gradually restoring their digestive resilience and nutritional absorption naturally.
            </p>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <FAQWithSearch faqData={glutenFaqs} />


                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="gluten-intolerance" />

        <DosAndDonts disease="gluten-intolerance" />


        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Need Help Managing Gluten Intolerance?</h2>
            <p className="fs-5 mb-3">
              Consult our experts for diagnosis, personalised diet plans, and long-term management.
            </p>
            <Link className="btn btn-dark btn-lg px-4" to="/"
              state={{ scrollTo: 'appointment-form' }} >Book a Consultation</Link>
          </div>
        </section>

      </div>
    </>
  );
}
