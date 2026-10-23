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
import adenoidImg from "../../assets/img/adenoid_treatment_kids.webp";

export function AdenoidHypertrophyPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Adenoid Hypertrophy Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/adenoid-hypertrophy-children-homeopathy/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Adenoid Hypertrophy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Adenoid Hypertrophy refers to the abnormal enlargement of the adenoid glands located behind the nose, which play a role in immune defense during early childhood. When enlarged, adenoids block nasal airflow, causing breathing difficulties, mouth breathing, snoring, and recurrent infections. It is most common in children between 3 and 10 years of age."
        }
      },
      {
        "@type": "Question",
        "name": "What are the common symptoms of Adenoid Hypertrophy in children?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Common symptoms include persistent mouth breathing, nasal blockage, snoring during sleep, sleep disturbances or apnea, nasal speech, frequent ear infections, recurrent colds and throat infections, and difficulty swallowing. Some children may also experience poor concentration at school due to disrupted sleep caused by enlarged adenoids blocking the airway."
        }
      },
      {
        "@type": "Question",
        "name": "Can Adenoids be treated without surgery?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, safe and effective homeopathic medicines can help reduce adenoid size naturally and help children avoid surgery. Remedies like Baryta Carbonica, Calcarea Carbonica, and Tuberculinum are commonly used based on individual symptoms. With consistent homeopathic treatment, many children show significant improvement in breathing, reduced infections, and better sleep within a few months."
        }
      },
      {
        "@type": "Question",
        "name": "How is Adenoid Hypertrophy diagnosed?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Diagnosis involves a physical examination to assess breathing patterns and mouth breathing habits, a detailed medical history review for frequency of infections and sleep problems, and in some cases nasal endoscopy for direct visualization or an X-ray of the nasopharynx to accurately assess the size and degree of adenoid enlargement in children."
        }
      },
      {
        "@type": "Question",
        "name": "At what age do adenoids naturally shrink in children?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Adenoids typically start naturally shrinking around age 7 to 8 and usually become insignificant by the teenage years as the immune system matures. However, if enlarged adenoids are causing significant breathing problems, sleep disturbances, or recurrent ear infections before that age, early homeopathic treatment can accelerate their reduction and prevent complications safely."
        }
      }
    ]
  };
  const patientFaqs = faqSchema.mainEntity.map(e => ({ q: e.name, a: e.acceptedAnswer.text }));


  return (
    <>
      <SEO
        title="Adenoid Hypertrophy Treatment for Kids Without Surgery | Greater Noida"
        description="Safe pediatric homeopathy for enlarged adenoids in Greater Noida West. Help children overcome mouth breathing, snoring, and recurring infections without surgery."
        keywords="Adenoid hypertrophy treatment for kids without surgery, child enlarged adenoids homeopathy Greater Noida, kids mouth breathing snoring cure, adenoiditis non-surgical pediatric treatment"
        canonical="https://kanishkhomeopathy.com/treatment/adenoid-hypertrophy-children-homeopathy/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Adenoid Hypertrophy Treatment for Kids Without Surgery</h1>
            <p className="fs-5 text-muted">
              Learn about Adenoid Hypertrophy, its symptoms, causes, diagnosis,
              and effective natural treatment options for better breathing and ENT health.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <h2 className="fw-bold mb-3">What is Adenoid Hypertrophy?</h2>
                <p className="fs-5 text-muted">
                  Adenoid Hypertrophy refers to the abnormal enlargement of the adenoid glands, which
                  are located behind the nose and play a role in immune defense during early childhood.
                  When enlarged, adenoids can block airflow through the nasal passages, leading to
                  breathing difficulties, recurrent infections, and sleep disturbances, especially
                  in children.
                </p>
                <p className="fs-5 text-muted">
                  For more information on pediatric wellness, visit our <Link to="/treatment/pediatric-homeopathy-child-healthcare/">Child Healthcare</Link> page.
                </p>
                <p className="fs-5 text-muted">
                  Parents often notice that the child sleeps with the mouth open, snores loudly, wakes up tired,
                  or keeps getting colds and ear infections. In some children, the problem affects school
                  concentration, appetite, and overall growth because proper sleep and nasal breathing are
                  repeatedly disturbed.
                </p>
              </div>
              <div className="col-lg-6 text-center">
                <img
                  src={adenoidImg}
                  alt="Adenoid hypertrophy treatment for kids without surgery"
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
                "Mouth breathing",
                "Nasal blockage or congestion",
                "Snoring during sleep",
                "Sleep disturbances or apnea",
                "Nasal speech (hyponasal voice)",
                "Frequent ear infections",
                "Recurrent colds and throat infections",
                "Difficulty swallowing"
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
            <h2 className="fw-bold mb-3">Causes of Adenoid Hypertrophy</h2>
            <p className="fs-5 text-muted">
              Adenoid enlargement can occur due to several factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Recurrent upper respiratory infections</li>
              <li>Allergic reactions</li>
              <li>Chronic sinus or nasal infections</li>
              <li>Exposure to pollution or passive smoking</li>
              <li>Weak immunity</li>
              <li>Genetic predisposition</li>
              <li>Frequent colds in early childhood</li>
            </ul>
            <p className="fs-5 text-muted">
              Enlarged adenoids are often linked with repeated inflammation rather than one single cause. A child
              who is frequently exposed to dust, pollution, smoke, or recurring allergies may continue to have
              swelling in the adenoid tissue. That is why treatment usually needs to focus on both symptom relief
              and the tendency to keep getting infections.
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
                  desc: "Evaluating breathing pattern and mouth breathing habits."
                },
                {
                  title: "Medical History Review",
                  desc: "Assessing frequency of infections and sleep problems."
                },
                {
                  title: "Nasal Endoscopy",
                  desc: "Direct visualization of enlarged adenoids if required."
                },
                {
                  title: "X-ray of Nasopharynx",
                  desc: "Used to assess the size of adenoids in children."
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
              <li>Managing allergies and recurrent infections.</li>
              <li>Improving immunity through balanced nutrition.</li>
              <li>Avoiding exposure to smoke and pollution.</li>
              <li>Ensuring proper sleep and breathing hygiene.</li>
              <li>Homeopathic treatment to reduce adenoid size naturally. Read our <Link to="/blog/respiratory-diseases-homeopathy">Respiratory Diseases Blog</Link> for more details.</li>
              <li>Monitoring hearing and ear health.</li>
              <li>Regular follow-ups to track improvement.</li>
            </ul>
            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Adenoid Hypertrophy</h3>
            <p className="fs-5 text-muted">
              Homeopathy is often chosen because it aims to reduce the tendency toward repeated swelling and
              infection, not just quiet the symptoms for a few days. Remedies are selected according to the
              child's total symptom pattern, including mouth breathing, recurrent colds, snoring, ear issues, and
              overall immunity. This personalized approach can be a gentle option for children who need longer-term
              support.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs commonly ask whether adenoids always need surgery, whether they shrink with age, and
              how long improvement takes. In many cases, early attention to allergies, infections, sleep quality,
              and nasal breathing can reduce complications and help children feel better more naturally.
            </p>
          </div>
        </section>
        
        {/* FREQUENTLY ASKED QUESTIONS */}
        <FAQWithSearch faqData={patientFaqs} />


                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="adenoid-hypertrophy" />

        <DosAndDonts disease="adenoid-hypertrophy" />


        <RelatedTreatmentsWidget currentId="adenoid-hypertrophy" />

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Is Your Child Facing Breathing Issues?</h2>
            <p className="fs-5 mb-3">
              Get safe, gentle, and effective treatment for Adenoid Hypertrophy without surgery.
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
