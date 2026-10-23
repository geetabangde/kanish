import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";
import { FaCheckCircle } from "react-icons/fa";


export function KidneyStonePage() {
  const kidneyFaqs = [
  {
    "q": "Can kidney stones be dissolved without surgery?",
    "a": "Yes, homeopathy offers effective non-surgical treatment to help dissolve and pass kidney stones naturally. Remedies like Berberis Vulgaris, Lycopodium, and Cantharis work by correcting metabolic imbalance, reducing stone formation, and relieving urinary pain without the need for invasive procedures or surgery."
  },
  {
    "q": "What are the early warning signs of kidney stones?",
    "a": "Early signs include severe pain in the back or side below the ribs, pain radiating to the lower abdomen and groin, burning sensation during urination, frequent urge to urinate, cloudy or foul-smelling urine, nausea, and blood in urine. Recognising these symptoms early helps in timely and effective treatment."
  },
  {
    "q": "What foods should I avoid if I have kidney stones?",
    "a": "If you have kidney stones, avoid high-oxalate foods like spinach, beets, and nuts. Reduce intake of table salt, animal proteins, and sugary drinks. Limit vitamin C supplements in excess. A diet rich in fruits, vegetables, and adequate water helps prevent stone formation and supports homeopathic treatment."
  },
  {
    "q": "How much water should I drink to prevent kidney stones?",
    "a": "You should drink at least 8 to 10 glasses of water daily to prevent kidney stones. Adequate hydration dilutes urine, reduces mineral concentration, and helps flush out small stones naturally. Lemon water and barley water are also beneficial as they contain natural compounds that inhibit stone formation."
  },
  {
    "q": "Can kidney stones come back after treatment?",
    "a": "Yes, kidney stones can recur if underlying causes like dehydration, poor diet, or metabolic disorders are not addressed. Homeopathic treatment helps reduce recurrence by correcting the root metabolic imbalance. Combined with dietary changes, adequate hydration, and regular follow-ups, the risk of kidney stone recurrence can be significantly reduced."
  }
];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Kidney Stone Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/homeopathy-kidney-stone-removal/" }
    ]
  };

  return (
    <>
      <SEO
        title="Kidney Stone Removal Without Surgery in Greater Noida West"
        description="Painless kidney stone removal without surgery in Greater Noida West. Safely dissolve renal calculi and prevent recurrence with Dr. Kapil Singh. Consult today."
        keywords="Kidney stone removal without surgery homeopathy, best kidney stone homeopathic doctor Greater Noida West, painless urinary stone dissolution, calcium oxalate renal calculi cure"
        canonical="https://kanishkhomeopathy.com/treatment/homeopathy-kidney-stone-removal/"
        jsonLd={[{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Can kidney stones be dissolved without surgery?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, homeopathy offers effective non-surgical treatment to help dissolve and pass kidney stones naturally. Remedies like Berberis Vulgaris, Lycopodium, and Cantharis work by correcting metabolic imbalance, reducing stone formation, and relieving urinary pain without the need for invasive procedures or surgery."
              }
            },
            {
              "@type": "Question",
              "name": "What are the early warning signs of kidney stones?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Early signs include severe pain in the back or side below the ribs, pain radiating to the lower abdomen and groin, burning sensation during urination, frequent urge to urinate, cloudy or foul-smelling urine, nausea, and blood in urine. Recognising these symptoms early helps in timely and effective treatment."
              }
            },
            {
              "@type": "Question",
              "name": "What foods should I avoid if I have kidney stones?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "If you have kidney stones, avoid high-oxalate foods like spinach, beets, and nuts. Reduce intake of table salt, animal proteins, and sugary drinks. Limit vitamin C supplements in excess. A diet rich in fruits, vegetables, and adequate water helps prevent stone formation and supports homeopathic treatment."
              }
            },
            {
              "@type": "Question",
              "name": "How much water should I drink to prevent kidney stones?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "You should drink at least 8 to 10 glasses of water daily to prevent kidney stones. Adequate hydration dilutes urine, reduces mineral concentration, and helps flush out small stones naturally. Lemon water and barley water are also beneficial as they contain natural compounds that inhibit stone formation."
              }
            },
            {
              "@type": "Question",
              "name": "Can kidney stones come back after treatment?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, kidney stones can recur if underlying causes like dehydration, poor diet, or metabolic disorders are not addressed. Homeopathic treatment helps reduce recurrence by correcting the root metabolic imbalance. Combined with dietary changes, adequate hydration, and regular follow-ups, the risk of kidney stone recurrence can be significantly reduced."
              }
            }
          ]
        }, breadcrumb]}
      />
      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Painless Kidney Stone Treatment without Surgery</h1>
            <p className="fs-5 text-muted">
              Understand Kidney Stones, their causes, symptoms, diagnosis,
              and natural treatment options for pain-free recovery.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is a Kidney Stone?</h2>
            <p className="fs-5 text-muted">
              Kidney Stones, also known as renal calculi, are hard deposits made of minerals and
              salts that form inside the kidneys. They develop when urine becomes concentrated,
              allowing minerals to crystallize and stick together. Kidney stones can vary in size
              and may cause severe pain when passing through the urinary tract.
            </p>
            <p className="fs-5 text-muted">
              Depending on their size and location, kidney stones may remain silent for a long time or cause
              sudden pain that comes in waves. Some stones pass naturally, while others may block urine flow and
              require medical attention. People often notice the problem only after severe flank pain, burning
              urination, or blood in urine appears.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Severe pain in the back or side",
                "Pain radiating to lower abdomen or groin",
                "Painful or burning urination",
                "Blood in urine",
                "Frequent urge to urinate",
                "Nausea and vomiting",
                "Cloudy or foul-smelling urine",
                "Fever and chills (if infection present)"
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
            <h2 className="fw-bold mb-3">Causes of Kidney Stones</h2>
            <p className="fs-5 text-muted">
              Kidney stones can form due to several factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Low water intake or dehydration</li>
              <li>High intake of salt or protein-rich diet</li>
              <li>Excess calcium or uric acid in urine</li>
              <li>Obesity or metabolic disorders</li>
              <li>Family history of kidney stones</li>
              <li>Urinary tract infections</li>
              <li>Certain medical conditions and medications</li>
            </ul>
            <p className="fs-5 text-muted">
              A low-fluid lifestyle, too much packaged food, sweating without proper hydration, and recurring
              urinary infections can all make the urine more concentrated and increase stone formation. In some
              cases, there may also be an inherited tendency to form stones more easily, which is why prevention
              becomes just as important as treatment.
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
                  title: "Urine Test",
                  desc: "Detects blood, infection, or stone-forming minerals."
                },
                {
                  title: "Blood Test",
                  desc: "Checks kidney function and mineral levels."
                },
                {
                  title: "Ultrasound",
                  desc: "Identifies stones and blockage in kidneys."
                },
                {
                  title: "CT Scan",
                  desc: "Provides detailed images of stone size and location."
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
              <li>Drinking plenty of water to flush stones naturally.</li>
              <li>Reducing salt and animal protein intake.</li>
              <li>Maintaining a healthy body weight.</li>
              <li>Pain management during stone passage.</li>
              <li>Preventive dietary and lifestyle changes.</li>
              <li>Homeopathic treatment to dissolve and prevent stones.</li>
              <li>Regular follow-ups to avoid recurrence.</li>
              <li>
                Related Treatment: <Link to="/treatment/gallbladder-stone-homeopathy/">Gall Stone Homeopathic Treatment</Link>
              </li>
            </ul>
            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Kidney Stones</h3>
            <p className="fs-5 text-muted">
              Homeopathy is used for kidney stones because it is aimed at the person, not only the stone. The
              treatment plan may help with pain, urinary burning, stone recurrence tendency, and the metabolic
              imbalance that contributes to repeated stone formation. It is especially useful for patients who
              want a non-surgical, gentle option for ongoing support, along with hydration and diet changes.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs often focus on whether stones can come back, which foods should be avoided, and how much
              water is enough. The key is consistent prevention: enough fluids, sensible diet, and treatment that
              looks at the underlying tendency rather than only the immediate episode.
            </p>
          </div>
        </section>
        
        {/* FREQUENTLY ASKED QUESTIONS */}
        <FAQWithSearch faqData={kidneyFaqs} />


                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="kidney-stone" />

        <DosAndDonts disease="kidney-stone" />


        <RelatedTreatmentsWidget currentId="kidney-stone" />

        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Suffering from Kidney Stone Pain?</h2>
            <p className="fs-5 mb-3">
              Get safe, effective, and non-surgical treatment for Kidney Stones with personalized care.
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
