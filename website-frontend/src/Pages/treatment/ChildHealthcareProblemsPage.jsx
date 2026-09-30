import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";

export function ChildHealthcareProblemsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Child Healthcare Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/pediatric-homeopathy-child-healthcare/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the most common health problems in children?",
        "acceptedAnswer": { "@type": "Answer", "text": "Children commonly face frequent colds, coughs, digestive issues, low immunity, skin allergies, poor appetite, fatigue, and delayed growth. Some also struggle with emotional or attention concerns. Early care, healthy habits, and regular monitoring can help children recover faster and stay stronger over time." }
      },
      {
        "@type": "Question",
        "name": "Is homeopathy safe for newborns and infants?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes, homeopathy is generally gentle and suitable for newborns and infants when prescribed properly. The remedy is selected individually after understanding the baby's symptoms and history. Because infants are delicate, treatment should always be guided by a qualified practitioner." }
      },
      {
        "@type": "Question",
        "name": "Can homeopathy help improve a child's immunity?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. Homeopathic care focuses on improving the body's natural defense system so children can handle infections better over time. It is often used along with good nutrition, sleep, and hygiene habits to support better overall resistance." }
      },
      {
        "@type": "Question",
        "name": "Does homeopathy help with behavioral issues in children?",
        "acceptedAnswer": { "@type": "Answer", "text": "Homeopathy can be helpful when behavior is linked with sleep issues, digestion problems, anxiety, or poor general health. It looks at the child's sleep, mood, digestion, and physical health together so the plan is more individualized." }
      },
      {
        "@type": "Question",
        "name": "How can I improve my child's growth and development?",
        "acceptedAnswer": { "@type": "Answer", "text": "Balanced meals, enough sleep, physical activity, and reduced stress at home support healthy growth. If the child is often unwell or has a poor appetite, personalized treatment may also help. Healthy routines and timely care work best together." }
      },
      {
        "@type": "Question",
        "name": "Are homeopathic medicines easy for children to take?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes, homeopathic medicines usually come in small sweet pills or simple doses, which many children find easy to take. Parents should follow the exact instructions given by the practitioner so the remedy is used safely and effectively." }
      }
    ]
  };

  const patientFaqs = [
    {
      q: "Which child health problems respond well to homeopathic care?",
      a: "Frequent colds, low immunity, digestive complaints, poor appetite, recurrent infections, skin allergies, and slow recovery often respond well when treatment is individualized and consistent."
    },
    {
      q: "Why do children fall ill repeatedly?",
      a: "Repeated illness can happen because of weak immunity, poor sleep, nutrition gaps, allergies, stress, and exposure to infections. A detailed case review helps identify the main trigger."
    },
    {
      q: "Why does homeopathy work for child healthcare problems?",
      a: "Homeopathy is used to support the child's overall constitution instead of only one symptom. It aims to improve resistance, appetite, sleep, digestion, and recovery, which can reduce recurrence over time."
    },
    {
      q: "When should parents get medical help?",
      a: "High fever, breathing trouble, dehydration, repeated vomiting, severe weakness, or a child who is not improving should be evaluated promptly by a doctor."
    }
  ];

  return (
    <>
      <SEO
        title="Best Child Homeopathic Doctor in Greater Noida West"
        description="Gentle homeopathic care for child health problems, frequent infections, low immunity, poor appetite, and healthy growth with personalized treatment."
        keywords="Child Healthcare Problems, Pediatric Health Issues, Child Immunity Problems, Homeopathy for Children, Child Growth Issues, Natural Child Treatment"
        canonical="https://www.kanishkhomeopathy.com/treatment/pediatric-homeopathy-child-healthcare/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Pediatric Homeopathy: Safe & Natural Care for Your Child</h1>
            <p className="fs-5 text-muted">
              Understand common health problems in children, their symptoms, causes, diagnosis, and safe natural treatment options for overall growth and immunity.
            </p>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What are Child Healthcare Problems?</h2>
            <p className="fs-5 text-muted">
              Child healthcare problems include a wide range of physical, emotional, and developmental conditions that affect infants and children during their growing years. These may involve immunity issues, frequent infections, digestive problems, nutritional deficiencies, behavioral concerns, or delayed growth and development. Early identification and holistic care are essential for a child's healthy future. Conditions like <Link to="/treatment/adenoid-hypertrophy-children-homeopathy/">Adenoid Hypertrophy</Link> as well as neurodevelopmental concerns like <Link to="/treatment/autism-adhd-children-homeopathy/">Autism & ADHD in Children</Link> can be gently and effectively supported with constitutional homeopathy.
            </p>
            <p className="fs-5 text-muted">
              Parents often notice repeated colds, fever, cough, stomach upset, skin rashes, or poor appetite. In many cases, the issue is not only the illness itself but also weak resistance, disturbed sleep, poor eating patterns, allergies, or environmental exposure. Homeopathy looks at the whole child, including appetite, mood, digestion, and growth pattern, so the treatment plan is more complete.
            </p>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>
            <div className="row g-4">
              {["Frequent cold, cough, or infections", "Poor appetite or digestion", "Delayed physical growth", "Low immunity", "Repeated fever episodes", "Skin allergies or rashes", "Behavioral or attention issues", "Weakness and fatigue"].map((symptom, index) => (
                <div key={index} className="col-md-4 col-sm-6">
                  <div className="p-3 rounded shadow-sm bg-white h-100 border d-flex align-items-center">
                    <FaCheckCircle className="text-success me-3 fs-4 flex-shrink-0" />
                    <h6 className="fw-bold mb-0 text-dark">{symptom}</h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Causes of Child Healthcare Problems</h2>
            <p className="fs-5 text-muted">Various factors can contribute to health problems in children, including:</p>
            <ul className="fs-5 text-muted">
              <li>Weak immune system</li>
              <li>Poor nutrition or unhealthy eating habits</li>
              <li>Genetic predisposition</li>
              <li>Environmental pollution</li>
              <li>Lack of proper sleep</li>
              <li>Stress or emotional factors</li>
              <li>Frequent antibiotic use</li>
            </ul>
            <p className="fs-5 text-muted">
              In children, one small trigger can create a cycle of repeated illness. A child who eats poorly may develop low energy, get infections more often, and recover slowly. A child with allergies may struggle with blocked nose, cough, or skin irritation, while poor sleep can lead to weakness and irritability. Finding the root cause is the first step toward lasting improvement.
            </p>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How are These Diagnosed?</h2>
            <div className="row g-4">
              {[{ title: "Detailed Case History", desc: "Understanding the child's physical, emotional, and developmental history." }, { title: "Physical Examination", desc: "Assessing growth, immunity, and general health parameters." }, { title: "Diet & Lifestyle Review", desc: "Evaluating eating habits, sleep patterns, and daily routine." }, { title: "Growth Monitoring", desc: "Tracking height, weight, and developmental milestones." }].map((item, index) => (
                <div key={index} className="col-md-3 col-sm-6">
                  <div className="p-4 rounded bg-light border h-100 shadow-sm">
                    <h5 className="fw-bold">{item.title}</h5>
                    <p className="mb-0 text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>
            <ul className="fs-5 text-muted">
              <li>Strengthening immunity through natural remedies.</li>
              <li>Balanced diet rich in nutrients.</li>
              <li>Proper sleep and daily routine.</li>
              <li>Reducing dependency on frequent antibiotics.</li>
              <li>Homeopathic treatment for long-term health improvement.</li>
              <li>Managing emotional, sensory, and behavioral challenges gently through specialized <Link to="/treatment/autism-adhd-children-homeopathy/">Autism & ADHD Homeopathic Support</Link>.</li>
              <li>Regular health monitoring and follow-ups.</li>
            </ul>
            <p className="fs-5 text-muted">
              Why homeopathy works here is that it does not only look at one episode of sickness. It tries to improve the child's overall vitality so the body can handle infections more confidently. When the child sleeps better, eats better, and becomes less prone to repeated flare-ups, parents often notice steady progress in growth, energy, and comfort.
            </p>
          </div>
        </section>

        <RelatedTreatmentsWidget currentId="child-healthcare" />

        <Appoinmentform />

        <section className="py-5 bg-white border-top">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Patient FAQs</h2>
            <div className="row g-4">
              {patientFaqs.map((item, index) => (
                <div key={index} className="col-md-6">
                  <div className="p-4 border rounded h-100 bg-light">
                    <h5 className="fw-bold">{item.q}</h5>
                    <p className="mb-0 text-muted">{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Concerned About Your Child's Health?</h2>
            <p className="fs-5 mb-3">Get safe, gentle, and effective child healthcare solutions tailored to your child's needs.</p>
            <Link className="btn btn-dark btn-lg px-4" to="/" state={{ scrollTo: "appointment-form" }}>
              Book a Consultation
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
