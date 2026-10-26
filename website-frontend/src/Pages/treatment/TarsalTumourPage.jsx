import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx';
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function TarsalTumourPage() {
  const tarsalFaqs = [
    {
      q: "Can a tarsal tumour or chalazion be dissolved without surgery or eyelid incisions?",
      a: "Yes. Homeopathy offers an effective non-surgical treatment that dissolves hardened meibomian cyst contents naturally, allowing the eyelid lump to resolve without painful surgical curettage or scarring."
    },
    {
      q: "How long does it take for an eyelid cyst or chalazion to completely disappear with homeopathy?",
      a: "Smaller and recent chalazia typically begin shrinking within 2 to 3 weeks. Chronic, hardened tarsal cysts that have been present for months usually resolve completely within 6 to 10 weeks of constitutional treatment."
    },
    {
      q: "Is homeopathic treatment for chalazion painful or does it affect vision?",
      a: "Not at all. Homeopathic medicines are taken orally in sweet, gentle globules. There are no painful eyelid injections, cutting, or eye drops that cause blurred vision or irritation."
    },
    {
      q: "Why do chalazia keep recurring after surgical removal, and how does homeopathy stop it?",
      a: "Surgery only removes the lump in one gland but does not treat the chronic blepharitis or thick meibum secretions that caused it. Homeopathy corrects glandular metabolism and liquefies secretions, preventing new lumps from forming."
    },
    {
      q: "Can children with eyelid lumps safely take homeopathic remedies?",
      a: "Yes. Children frequently develop chalazia due to uncorrected eye strain or frequent eye rubbing. Homeopathy is gentle, well-tolerated, and child-friendly, offering an effective non-invasive option without surgical procedures under anesthesia."
    }
  ];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Tarsal Tumour Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/tarsal-tumour" }
    ]
  };

  return (
    <>
      <SEO
        title="Tarsal Tumour & Chalazion Natural Treatment | Greater Noida West"
        description="Non-surgical homeopathic care for tarsal tumours, chalazion, and eyelid cysts in Greater Noida West. Painless, gentle resolution with Dr. Kapil Singh."
        keywords="Tarsal tumour and chalazion natural treatment, eyelid cyst removal without surgery homeopathy, painless chalazion cure Greater Noida, meibomian cyst homeopathic doctor"
        canonical="https://kanishkhomeopathy.com/treatment/tarsal-tumour"
        jsonLd={breadcrumb}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Chalazion & Eyelid Cyst (Tarsal Tumour)</h1>
            <p className="fs-5 text-muted">
              Painless, non-surgical homeopathic treatment for chalazia, eyelid lumps, and benign tarsal cysts without surgical incisions or scarring.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is a Chalazion / Tarsal Tumour?</h2>
            <p className="fs-5 text-muted">
              A Tarsal Tumour or Tarsal Cyst most commonly refers to a Chalazion — a harmless, benign inflammatory lump in the eyelid's meibomian oil glands. While the medical term "tumour" simply means a localized swelling, the vast majority are completely non-cancerous cysts that respond effectively to gentle homeopathic dissolution without requiring surgical curettage.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Small lump or swelling on the eyelid",
                "Painless bump (common in benign tumours)",
                "Pain or tenderness if infected",
                "Redness or inflammation",
                "Drooping of the eyelid (ptosis)",
                "Irritation or foreign body sensation",
                "Change in eyelid shape",
                "Occasionally, blurring of vision"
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
            <h2 className="fw-bold mb-3">Causes of Tarsal Tumour</h2>
            <p className="fs-5 text-muted">
              Tarsal tumours can develop due to several factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Blocked meibomian (oil) glands</li>
              <li>Chronic eyelid inflammation</li>
              <li>Infections such as styes or chalazion</li>
              <li>Genetic predisposition</li>
              <li>Exposure to dust or irritants</li>
              <li>Age-related eyelid structural changes</li>
              <li>Rarely, cancerous growths of the eyelid</li>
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
                  title: "Clinical Eyelid Examination",
                  desc: "Doctor examines the lump, size, and characteristics."
                },
                {
                  title: "Slit-Lamp Evaluation",
                  desc: "Used to assess eyelid glands and tumour structure."
                },
                {
                  title: "Biopsy (if required)",
                  desc: "To confirm whether the growth is benign or malignant."
                },
                {
                  title: "Imaging Tests",
                  desc: "Ultrasound or MRI if the lump is large or invasive."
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
            <h2 className="fw-bold mb-3">Dr. Kapil Singh’s Homeopathic Approach to Tarsal Tumour & Chalazion</h2>
            <p className="fs-5 text-muted">
              A tarsal tumour—commonly presenting as a chronic chalazion or meibomian cyst—is a non-infectious inflammatory lump on the eyelid caused by a blocked oil gland. Conventional treatment frequently involves painful surgical incision and curettage, which often leaves eyelid scars and fails to prevent recurrence in adjacent glands. At Kanishk Homeopathy in Greater Noida West, Dr. Kapil Singh offers a painless, non-surgical alternative. Remedies such as Staphysagria, Thuja Occidentalis, Silicea, and Conium Maculatum are prescribed based on the duration, hardness, and constitutional tendency of the patient to form glandular cysts.
            </p>
            <p className="fs-5 text-muted">
              Homeopathic medicine works by liquefying hardened meibomian secretions, promoting natural lymphatic drainage, and resolving chronic eyelid inflammation without any cutting or invasive instrumentation. This gentle approach preserves delicate eyelid tissue, eliminates the lump completely, and corrects the underlying glandular dysfunction to permanently prevent new chalazia from developing.
            </p>
          </div>
        </section>

        {/* FAQ ACCORDION WITH SEARCH & SCHEMA */}
        <FAQWithSearch faqData={tarsalFaqs} />

        {/* MANAGEMENT */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>

            <ul className="fs-5 text-muted">
              <li>Warm compresses for small, benign lumps.</li>
              <li>Maintain eyelid hygiene to prevent recurrence.</li>
              <li>Anti-inflammatory or antibiotic treatment if infected.</li>
              <li>Homeopathic treatment to reduce swelling and recurrence.</li>
              <li>Regular follow-up if tumour size changes.</li>
              <li>Seek immediate care if pain increases or vision becomes affected.</li>
            </ul>
          </div>
        </section>
                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="tarsal-tumour" />

        <DosAndDonts disease="tarsal-tumour" />

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Noticing a Lump on Your Eyelid?</h2>
            <p className="fs-5 mb-3">
              Get expert evaluation and personalised treatment for Tarsal Tumours.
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
