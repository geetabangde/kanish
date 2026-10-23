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


export function LifestyleDisordersPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Lifestyle Disorders Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/lifestyle-disorders-diabetes-hypertension/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are lifestyle disorders and why do they happen?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Lifestyle disorders are health problems that develop gradually because of poor diet, inactivity, stress, irregular sleep, smoking, or other unhealthy habits. Common examples include obesity, diabetes, high blood pressure, and cholesterol issues. These conditions often build up silently over time. Recognizing the cause early helps people change daily routines, reduce risk factors, and protect long-term health before complications appear."
        }
      },
      {
        "@type": "Question",
        "name": "Can homeopathy help manage diabetes and hypertension?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathy can help manage lifestyle disorders like diabetes and hypertension by addressing the root cause and improving overall metabolic health. It is used as supportive care alongside routine monitoring, diet changes, exercise, and medical advice when needed. The goal is to improve overall wellbeing, support better balance, and make long-term management more practical and personalized for the patient."
        }
      },
      {
        "@type": "Question",
        "name": "What symptoms may suggest a lifestyle disorder?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Symptoms can vary, but many people notice persistent fatigue, weight changes, frequent headaches, digestive trouble, high blood pressure, or unstable blood sugar. Stress, poor sleep, and low energy are also common signs. Because these problems develop slowly, they are sometimes ignored until they become serious. Paying attention to repeated changes in the body can help you seek care earlier."
        }
      },
      {
        "@type": "Question",
        "name": "Is homeopathic treatment for lifestyle disorders safe?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathic remedies are natural, safe, and do not cause harmful side effects when prescribed correctly, making them suitable for long-term supportive care. They are commonly chosen by people who want a gentle and individualized approach. Homeopathy does not replace healthy habits, so treatment works best when combined with nutritious food, regular activity, better sleep, and consistent health tracking."
        }
      },
      {
        "@type": "Question",
        "name": "Can lifestyle changes really improve chronic health problems?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, lifestyle changes can strongly influence chronic health problems. Regular exercise, weight control, stress management, enough sleep, and a balanced diet can improve blood sugar, blood pressure, and energy levels. Even small changes, when done consistently, can lower the risk of complications. For many people, treatment becomes more effective when daily habits support the healing process instead of working against it."
        }
      }
    ]
  };
  const patientFaqs = faqSchema.mainEntity.map(e => ({ q: e.name, a: e.acceptedAnswer.text }));


  return (
    <>
      <SEO
        title="Diabetes & Hypertension Holistic Management | Greater Noida West"
        description="Holistic homeopathic management for diabetes, hypertension, and metabolic syndrome in Greater Noida West. Natural support for long-term health with Dr. Kapil Singh."
        keywords="Holistic diabetes and hypertension management homeopathy, high blood pressure natural homeopathic care, blood sugar stabilization without side effects, chronic fatigue lifestyle disease doctor"
        canonical="https://kanishkhomeopathy.com/treatment/lifestyle-disorders-diabetes-hypertension/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Holistic Management of Lifestyle Disorders with Homeopathy</h1>
            <p className="fs-5 text-muted">
              Learn about lifestyle disorders, their symptoms, causes, diagnosis, and effective
              natural treatment options to improve overall health and quality of life.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What are Lifestyle Disorders?</h2>
            <p className="fs-5 text-muted">
              Lifestyle disorders are health conditions that primarily develop due to unhealthy
              lifestyle habits such as poor diet, lack of physical activity, stress, inadequate sleep,
              and substance use. These disorders often progress slowly and may become chronic if not
              managed properly, affecting both physical and mental well-being.
            </p>
            <p className="fs-5 text-muted">
              To learn more about our holistic healing philosophy, please visit our <Link to="/about">About Us</Link> page.
            </p>
            <p className="fs-5 text-muted">
              Many lifestyle disorders start quietly, with symptoms that seem minor at first. Tiredness,
              weight changes, increased thirst, high blood pressure, mood changes, and poor sleep can all be early
              clues that the body's balance is shifting. Catching these signs early makes long-term control much
              easier.
            </p>

          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Persistent fatigue and weakness",
                "Unexplained weight gain or loss",
                "High blood pressure",
                "Irregular blood sugar levels",
                "Digestive problems",
                "Chronic stress or anxiety",
                "Sleep disturbances",
                "Frequent headaches or body pain"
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
            <h2 className="fw-bold mb-3">Causes of Lifestyle Disorders</h2>
            <p className="fs-5 text-muted">
              Lifestyle disorders are mainly caused by long-term unhealthy habits and environmental factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Sedentary lifestyle or lack of exercise</li>
              <li>Unhealthy diet and processed foods</li>
              <li>Chronic stress and mental pressure</li>
              <li>Poor sleep patterns</li>
              <li>Smoking or excessive alcohol consumption</li>
              <li>Obesity and metabolic imbalance</li>
              <li>Genetic susceptibility</li>
            </ul>
            <p className="fs-5 text-muted">
              These conditions usually do not appear overnight. They develop over years of repeated strain on the
              body, especially when diet, sleep, movement, and stress are not balanced. That is why prevention and
              steady daily habits matter just as much as treatment.
            </p>
            <p className="fs-5 text-muted mt-3">
              We also offer specialized <Link to="/treatment/obesity-weight-management/">Obesity & Weight Management</Link> to treat sluggish metabolism and root-cause weight gain, alongside targeted care for <Link to="/treatment/thyroid-disorder-homeopathy/">Thyroid Disorders</Link> and <Link to="/treatment/anxiety-depression-homeopathy/">Natural Anxiety & Depression Relief</Link>.
            </p>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How are Lifestyle Disorders Diagnosed?</h2>

            <div className="row g-4">
              {[
                {
                  title: "Detailed Medical History",
                  desc: "Reviewing lifestyle habits, diet, stress levels, and family history."
                },
                {
                  title: "Physical Examination",
                  desc: "Checking weight, blood pressure, and overall physical health."
                },
                {
                  title: "Blood Tests",
                  desc: "Assessing sugar levels, cholesterol, and metabolic health."
                },
                {
                  title: "Lifestyle Assessment",
                  desc: "Evaluating daily routine, physical activity, and sleep patterns."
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
              <li>Adopting a balanced and nutritious diet.</li>
              <li>Regular physical activity and exercise.</li>
              <li>Stress management through relaxation techniques.</li>
              <li>Maintaining healthy sleep habits.</li>
              <li><Link to="/treatment/obesity-weight-management/">Weight management and obesity care</Link> through constitutional homeopathy.</li>
              <li>Homeopathic treatment for holistic and long-term relief.</li>
              <li>Regular health monitoring and follow-ups.</li>
            </ul>
            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Lifestyle Disorders</h3>
            <p className="fs-5 text-muted">
              Homeopathy works as supportive care by looking at the whole person, including stress levels, sleep
              quality, food habits, and how the body responds to imbalance. For lifestyle disorders, this matters
              because the issue is often not one isolated symptom but a pattern of habits and metabolic stress.
              Treatment is individualized to help improve overall stability and day-to-day wellbeing.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs often ask whether these conditions can be reversed, whether medication is always
              needed, and what changes help most. The short answer is that diet, exercise, sleep, and regular
              monitoring are the foundation, and homeopathy can be a helpful part of a long-term plan.
            </p>
          </div>
        </section>
        
        {/* FREQUENTLY ASKED QUESTIONS */}
        <FAQWithSearch faqData={patientFaqs} />


                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="lifestyle-disorders" />

        <DosAndDonts disease="lifestyle-disorders" />


        <RelatedTreatmentsWidget currentId="lifestyle-disorders" />

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Facing Health Issues Due to Lifestyle?</h2>
            <p className="fs-5 mb-3">
              Take control of your health with personalized and natural lifestyle disorder management.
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
