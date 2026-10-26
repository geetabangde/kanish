import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';
import SEO from '../../Component/SEO.jsx'
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx"
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";

export function FistulaInAno() {
  const fistulaFaqs = [
    {
      q: "Can Fistula in Ano heal without surgery or Ksharsutra?",
      a: "In many uncomplicated cases, individualized homeopathic treatment can reduce perianal inflammation, clear persistent pus discharge, and support natural fibrotic closure of the tract without invasive surgery. Complex, high, or branching fistulas are carefully assessed to determine whether medical management or collaborative surgical care is best."
    },
    {
      q: "What causes an anal fistula to form in the first place?",
      a: "Most anal fistulas develop from an infected anal crypt gland that forms an abscess (perianal abscess). When the abscess drains or bursts through the skin near the anus, it leaves behind an abnormal epithelialized tunnel connecting the anal canal to the outer skin."
    },
    {
      q: "How long does homeopathic treatment take for anal fistula?",
      a: "Noticeable reduction in pain, swelling, and foul-smelling discharge typically begins within 3 to 6 weeks. Complete closure of simple fistulous tracts and prevention of recurrent abscesses generally requires 3 to 6 months of disciplined constitutional therapy."
    },
    {
      q: "What dietary and self-care steps prevent fistula flare-ups?",
      a: "Preventing hard stools and straining is essential. A high-fiber diet, drinking 8-10 glasses of water daily, regular warm water sitz baths for 10-15 minutes after bowel movements, and maintaining gentle perianal hygiene significantly accelerate recovery."
    }
  ];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Fistula in Ano Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/fistula-in-ano" }
    ]
  };

  return (
    <>
      <SEO
        title="Fistula in Ano Causes, Symptoms & Natural Treatment | Kanishk Homeopathy"
        description="Non-surgical homeopathic treatment for Fistula in Ano in Greater Noida West. Gentle, long-term healing and recurrence prevention with Dr. Kapil Singh."
        keywords="Fistula in Ano Treatment, Anal Fistula Homeopathy, Fistula Symptoms Causes, Chronic Anal Fistula Treatment, Natural Fistula Care, Non-Surgical Fistula Treatment"
        canonical="https://www.kanishkhomeopathy.com/treatment/fistula-in-ano"
        jsonLd={breadcrumb}
      />



      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Fistula in Ano</h1>
            <p className="fs-5 text-muted">
              Understand symptoms, causes, diagnosis, and effective long-term treatment solutions for Fistula-in-Ano.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Fistula in Ano?</h2>
            <p className="fs-5 text-muted">
              Fistula in Ano is an abnormal tunnel between the anal canal and the outer skin near the anus.
              It usually develops due to infection, abscess formation, or chronic inflammation in anal glands.
              It often causes pain, discharge, discomfort, and repeated infections.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Pain around the anus",
                "Pus or watery discharge",
                "Blood discharge at times",
                "Swelling near the anus",
                "Redness or irritation",
                "Recurring abscess or boils",
                "Foul-smelling discharge",
                "Pain while sitting or bowel movement"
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
            <h2 className="fw-bold mb-3">Causes of Fistula in Ano</h2>
            <p className="fs-5 text-muted">
              Fistula develops due to infection in anal glands leading to an abscess.
              Major causes include:
            </p>

            <ul className="fs-5 text-muted">
              <li>Anal abscess (most common cause)</li>
              <li>Chronic infection in anal glands</li>
              <li>Inflammatory bowel disease</li>
              <li>Crohn’s disease</li>
              <li>Anal injury or trauma</li>
              <li>Tuberculosis (in rare cases)</li>
              <li>Repeated anal infections</li>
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
                  title: "Physical Examination",
                  desc: "Checking for external opening, discharge, and swelling."
                },
                {
                  title: "Proctoscopy",
                  desc: "Used to examine the anal canal for internal opening."
                },
                {
                  title: "MRI Fistulogram",
                  desc: "Helps identify fistula tract depth and branching."
                },
                {
                  title: "Ultrasound or CT Scan",
                  desc: "Used for complex or deep fistula cases."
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
              <li>Keep anal area clean and dry.</li>
              <li>Avoid constipation; eat fibre-rich food.</li>
              <li>Sitz bath (warm water soaking) reduces pain and swelling.</li>
              <li>Control infection with proper medication.</li>
              <li>Homeopathic medicines help reduce pain, discharge and recurrence.</li>
              <li>Seek medical advice for recurrent abscess or severe pain.</li>
            </ul>
          </div>
        </section>
        {/* FAQ ACCORDION WITH SEARCH & SCHEMA */}
        <FAQWithSearch faqData={fistulaFaqs} />

        {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="fistula-in-ano" />

        <DosAndDonts disease="fistula-in-ano" />


        <Appoinmentform />


        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Suffering from Pain or Discharge?</h2>
            <p className="fs-5 mb-3">
              Get specialised treatment, long-term relief, and personalised care for Fistula in Ano.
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
