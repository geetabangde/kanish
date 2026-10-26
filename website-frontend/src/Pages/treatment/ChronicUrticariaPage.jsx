import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx';
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import { FaCheckCircle } from "react-icons/fa";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function ChronicUrticariaPage() {
  const urticariaFaqs = [
    {
      q: "Can homeopathy provide lasting relief for chronic urticaria and hives?",
      a: "Yes. Homeopathy treats chronic urticaria by addressing immune hypersensitivity and stabilizing mast cells from within. Unlike antihistamines that merely suppress symptoms temporarily, constitutional homeopathy aims for deep, sustained remission and significantly reduced flare frequency."
    },
    {
      q: "How long does it take to reduce intense itching and wheal formation?",
      a: "Most patients experience noticeable reduction in itching intensity and flare duration within 2 to 4 weeks. Full constitutional stabilization for long-standing chronic hives generally takes 3 to 6 months."
    },
    {
      q: "Will my hives flare up initially when starting homeopathic treatment?",
      a: "In some patients who have relied heavily on steroid creams or daily high-dose antihistamines, a temporary mild adjustment period can occur as synthetic chemicals leave the system. Dr. Kapil Singh carefully balances dosage to ensure gentle, comfortable healing."
    },
    {
      q: "Can I taper off daily antihistamines while on homeopathic medication?",
      a: "Yes. Homeopathic medicines can be taken alongside conventional antihistamines initially. As the frequency and severity of hives reduce, antihistamines can be gradually and safely tapered under medical supervision."
    },
    {
      q: "What common food and lifestyle triggers should I avoid during urticaria treatment?",
      a: "Common triggers include artificial food preservatives, excessive heat or hot showers, fermented foods, sudden stress, tight synthetic clothing, and certain non-steroidal anti-inflammatory painkillers (NSAIDs)."
    }
  ];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Chronic Urticaria Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/chronic-urticaria" }
    ]
  };

  return (
    <>
      <SEO
        title="Chronic Urticaria & Hives Treatment in Greater Noida West"
        description="Steroid-free homeopathic treatment for chronic urticaria, hives, and allergic skin wheals in Greater Noida West. Calm histamine flares naturally with Dr. Kapil Singh."
        keywords="Chronic urticaria and hives treatment homeopathy, skin allergy hives natural relief, red itchy wheals homeopathic doctor, histamine allergy relief without antihistamines"
        canonical="https://kanishkhomeopathy.com/treatment/chronic-urticaria"
        jsonLd={breadcrumb}
      />



      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Chronic Urticaria</h1>
            <p className="fs-5 text-muted">
              Understand symptoms, causes, diagnosis, triggers, and treatment options for chronic urticaria (chronic hives) to manage flare-ups and improve quality of life.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Chronic Urticaria?</h2>
            <p className="fs-5 text-muted">
              Chronic Urticaria is a skin condition where red, itchy, raised welts (hives)
              appear again and again for more than 6 weeks. These hives can occur anywhere
              on the body and may come and go unpredictably.
              It is often caused by immune system overreaction, allergies, or unknown factors.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Red, Raised, Itchy Bumps (Hives)",
                "Swelling of Lips, Eyes, or Face (Angioedema)",
                "Burning or Stinging Sensation",
                "Welts That Change Shape or Location",
                "Symptoms Worsening at Night",
                "Hives Lasting More Than 24 Hours",
                "Flare-ups Triggered by Heat or Stress",
                "Recurring Episodes for Weeks or Months"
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
            <h2 className="fw-bold mb-3">Causes of Chronic Urticaria</h2>
            <p className="fs-5 text-muted">
              In many cases, the exact cause is unknown (idiopathic). However, several factors can trigger or worsen chronic urticaria:
            </p>

            <ul className="fs-5 text-muted">
              <li>Autoimmune reactions</li>
              <li>Allergies (foods, medications, insect bites)</li>
              <li>Infections (viral, bacterial)</li>
              <li>Stress and emotional triggers</li>
              <li>Temperature changes (heat, cold, sunlight)</li>
              <li>Pressure on the skin (tight clothing)</li>
              <li>Hormonal changes</li>
              <li>Chronic inflammatory conditions</li>
            </ul>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>

            <div className="row g-4">
              {[
                {
                  title: "Clinical Examination",
                  desc: "Evaluation of skin rashes, swelling patterns, and welts."
                },
                {
                  title: "Medical History",
                  desc: "Understanding triggers, duration, and recurrence of hives."
                },
                {
                  title: "Blood Tests",
                  desc: "To check for allergies, infections, or autoimmune markers."
                },
                {
                  title: "Allergy Testing",
                  desc: "Skin prick tests to identify allergen triggers."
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
            <h2 className="fw-bold mb-3">Dr. Kapil Singh’s Homeopathic Approach to Chronic Urticaria</h2>
            <p className="fs-5 text-muted">
              At Kanishk Homeopathy in Greater Noida West, Dr. Kapil Singh treats chronic urticaria as an internal immune dysregulation rather than a mere topical skin rash. Daily antihistamines and oral corticosteroids only temporarily suppress histamine release, often causing rebound flares once discontinued. Dr. Singh’s protocol focuses on uncovering the deeper constitutional triggers—such as temperature sensitivity, food preservatives, emotional stress, gut flora imbalances, or autoimmune predispositions. Personalized remedies such as Apis Mellifica, Urtica Urens, Natrum Muriaticum, and Sulphur are prescribed based on the patient's exact modalities.
            </p>
            <p className="fs-5 text-muted">
              By modulating the body's mast cell reactivity and regulating the hypersensitive immune pathway, homeopathy progressively reduces the frequency, severity, and duration of hives. Patients experience clear, comfortable skin and long-term remission, breaking free from chronic antihistamine dependency without drowsiness, dry mouth, or rebound attacks.
            </p>
          </div>
        </section>

        {/* FAQ ACCORDION WITH SEARCH & SCHEMA */}
        <FAQWithSearch faqData={urticariaFaqs} />

        {/* MANAGEMENT */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>

            <ul className="fs-5 text-muted">
              <li>Avoid known triggers such as heat, stress, or specific foods.</li>
              <li>Use cool compresses to reduce itching and redness.</li>
              <li>Take anti-histamines to control flare-ups (as prescribed).</li>
              <li>Wear loose, light clothing to avoid pressure hives.</li>
              <li>Reduce stress with relaxation and breathing exercises.</li>
              <li>Homeopathic or long-term treatments to reduce recurrence.</li>
            </ul>
          </div>
        </section>
                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="chronic-urticaria" />

        <DosAndDonts disease="chronic-urticaria" />

        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Suffering from Chronic Urticaria?</h2>
            <p className="fs-5 mb-3">
              Get expert treatment, customised homeopathic medication, and long-term relief strategies.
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
