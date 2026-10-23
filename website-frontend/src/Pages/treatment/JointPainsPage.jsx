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

export function JointPainsPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Joint Pain & Arthritis Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/joint-pain-arthritis-homeopathy/" }
    ]
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What are the common reasons for joint pain and arthritis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Joint pain and arthritis often develop because of wear and tear, inflammation, injury, autoimmune conditions, excess body weight, or repetitive strain. Poor posture, vitamin deficiencies, and aging can also make symptoms worse. In some people, pain starts after infection or overuse. Identifying the exact cause helps choose the right treatment and prevent further stiffness, swelling, and mobility loss."
        }
      },
      {
        "@type": "Question",
        "name": "What is the best treatment for arthritis in Greater Noida West?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy offers effective and holistic treatment for arthritis in Greater Noida West. At Kanishk Homeopathy, we focus on relieving chronic joint pain, reducing stiffness, and improving mobility without side effects. Treatment is selected after understanding the person's symptoms, history, and triggers. The aim is not only pain relief but also better joint function, daily comfort, and long-term support for healing."
        }
      },
      {
        "@type": "Question",
        "name": "How does homeopathy help in chronic joint pain?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy treats chronic joint pain by working on the person's overall pattern of symptoms rather than only suppressing pain. It may help reduce inflammation, ease morning stiffness, improve flexibility, and support better movement over time. Many people also notice fewer flare-ups when treatment is individualized. This approach is gentle and aims for long-term comfort, not just short-term relief."
        }
      },
      {
        "@type": "Question",
        "name": "Can lifestyle changes help with joint pain and arthritis?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, lifestyle changes can make a big difference in joint pain and arthritis. Regular low-impact exercise, maintaining a healthy weight, eating a balanced diet, and avoiding prolonged strain can reduce pressure on joints. Warm compresses, proper rest, and good posture may also help. These changes work best when combined with personalized treatment and consistent follow-up for lasting improvement."
        }
      },
      {
        "@type": "Question",
        "name": "Are there any side effects of homeopathic arthritis care?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, homeopathic treatments are natural, gentle, and free from side effects when used appropriately. They are generally suitable for long-term use and can be taken alongside supportive lifestyle care. Because treatment is individualized, the remedy choice depends on symptoms and the person's overall condition. This makes it a safe option for many people looking for a careful, non-invasive approach."
        }
      },
      {
        "@type": "Question",
        "name": "When should I seek medical help for joint pain?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You should seek medical help if joint pain lasts more than a few days, keeps returning, or comes with swelling, redness, fever, stiffness, or reduced movement. Sudden severe pain after an injury also needs prompt attention. Early evaluation helps identify whether the problem is arthritis, infection, or another condition. Timely care can prevent worsening damage and support faster recovery."
        }
      }
    ]
  };
  const patientFaqs = faqJsonLd.mainEntity.map(e => ({ q: e.name, a: e.acceptedAnswer.text }));


  return (
    <>
      <SEO
        title="Arthritis & Joint Pain Treatment in Greater Noida West"
        description="Natural homeopathic relief for knee arthritis, osteoarthritis, and chronic joint pain in Greater Noida West. Reduce stiffness and inflammation with Dr. Kapil Singh."
        keywords="Arthritis and joint pain homeopathy Greater Noida, knee osteoarthritis treatment homeopathy, rheumatoid joint stiffness natural relief, uric acid joint pain cure"
        canonical="https://kanishkhomeopathy.com/treatment/joint-pain-arthritis-homeopathy/"
        jsonLd={[faqJsonLd, breadcrumb]}
      />

      <div className="bg-light text-dark">

        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Effective Joint Pain & Arthritis Treatment in Greater Noida West</h1>
            <p className="fs-5 text-muted">
              Learn about joint pains, their symptoms, causes, diagnosis, and effective
              natural treatment options to restore joint comfort and mobility.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Joint Pain & Arthritis Relief</h2>
            <p className="fs-5 text-muted">
              Joint pain refers to discomfort, inflammation, or stiffness in one or more joints of the body.
              It can affect knees, shoulders, hips, elbows, wrists, or fingers.
              Relieve chronic joint and knee pain naturally with holistic arthritis care without side effects.
            </p>
            <p className="fs-5 text-muted">
              Our homeopathic approach ensures long-term recovery and improved quality of life.
              If you are also suffering from related conditions like <Link to="/treatment/sciatica-pain-relief-greater-noida">Sciatica</Link>, our specialized treatments can provide comprehensive relief.
            </p>
            <p className="fs-5 text-muted">
              Joint pain may be mild at first, but over time it can reduce movement, disturb sleep, and make
              everyday tasks uncomfortable. Morning stiffness, swelling after activity, and pain when climbing
              stairs or lifting objects are common signs that the joints need proper evaluation and support.
            </p>
          </div>
        </section>

        {/* SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Pain in one or more joints",
                "Joint stiffness, especially in the morning",
                "Swelling or inflammation",
                "Reduced range of motion",
                "Joint tenderness",
                "Warmth around affected joint",
                "Cracking or grinding sensation",
                "Difficulty walking or moving joints"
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
            <h2 className="fw-bold mb-3">Causes of Joint Pains</h2>
            <p className="fs-5 text-muted">
              Joint pains can develop due to several underlying factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Osteoarthritis and age-related degeneration</li>
              <li>Rheumatoid arthritis and autoimmune disorders</li>
              <li>Injury, sprain, or trauma</li>
              <li>Overuse or repetitive joint strain</li>
              <li>Obesity or excess body weight</li>
              <li>Infections affecting the joints</li>
              <li>Nutritional deficiencies</li>
            </ul>
            <p className="fs-5 text-muted">
              Some patients develop joint pain because of inflammatory conditions, while others have wear-and-tear
              changes from years of use. Repetitive strain, lack of movement, poor posture, and uncontrolled
              weight can all increase pressure on the joints and make stiffness worse.
            </p>
          </div>
        </section>

        {/* DIAGNOSIS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How are Joint Pains Diagnosed?</h2>

            <div className="row g-4">
              {[
                {
                  title: "Physical Examination",
                  desc: "Checking joint swelling, tenderness, and movement."
                },
                {
                  title: "Medical History Review",
                  desc: "Understanding pain duration, triggers, and previous injuries."
                },
                {
                  title: "Blood Tests",
                  desc: "Identifying inflammation or autoimmune markers."
                },
                {
                  title: "Imaging Tests",
                  desc: "X-rays or MRI to detect joint damage or degeneration."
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
        <section className="py-5 bg-white border-top">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>

            <ul className="fs-5 text-muted">
              <li>Regular low-impact exercises to maintain joint flexibility.</li>
              <li>Weight management to reduce joint stress.</li>
              <li>Applying hot or cold compresses for pain relief.</li>
              <li>Balanced diet rich in calcium and nutrients.</li>
              <li>Homeopathic treatment for long-term joint health.</li>
              <li>Avoiding prolonged strain on affected joints.</li>
              <li>Stress management and adequate rest.</li>
            </ul>
            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Joint Pains</h3>
            <p className="fs-5 text-muted">
              Homeopathy is often helpful for joint pain because it looks at the pattern of pain, stiffness,
              swelling, and movement limitation rather than only the joint name. Whether the pain is worse in the
              morning, after overuse, in cold weather, or with swelling, the remedy can be chosen more precisely.
              This makes the treatment more personalized and suitable for ongoing care.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs commonly ask whether arthritis can be controlled naturally, whether exercise is safe,
              and how to avoid flare-ups. In general, low-impact movement, healthy weight, and consistent
              treatment can all improve comfort and help preserve joint function.
            </p>
          </div>
        </section>
        
        {/* FREQUENTLY ASKED QUESTIONS */}
        <FAQWithSearch faqData={patientFaqs} />


                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="joint-pains" />

        <DosAndDonts disease="joint-pains" />


        <RelatedTreatmentsWidget currentId="joint-pains" />

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Troubled by Persistent Joint Pain?</h2>
            <p className="fs-5 mb-3">
              Get personalized, gentle, and effective treatment for lasting joint pain relief.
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
