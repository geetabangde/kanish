import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import { FAQWithSearch } from "../../Component/FAQWithSearch";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";
import DosAndDonts from "../../Component/DosAndDonts.jsx";
import HealingJourneyTimeline from "../../Component/HealingJourneyTimeline.jsx";
import trigeminalNeuralgiaImg from "../../assets/images/TRIGEMINAL_NEURALGIA.webp";

export function TrigeminalNeuralgiaPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Trigeminal Neuralgia Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/trigeminal-neuralgia-nerve-pain/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What triggers trigeminal neuralgia pain attacks?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Trigeminal neuralgia pain attacks can be triggered by everyday actions such as chewing, talking, brushing teeth, washing the face, or even a light breeze. In many people, the nerve is already hypersensitive, so small movements can start sharp pain. Stress and fatigue may make episodes feel worse. Knowing the trigger pattern helps patients avoid sudden flare-ups and plan daily activities better."
        }
      },
      {
        "@type": "Question",
        "name": "Can homeopathy treat Trigeminal Neuralgia effectively?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathy offers highly effective and natural treatment for Trigeminal Neuralgia. It focuses on calming the irritated trigeminal nerve, reducing the intensity and frequency of severe facial pain attacks, and promoting long-term healing. Treatment is chosen after looking at the type of pain, triggers, and overall health. The aim is to support steadier relief, better comfort, and fewer severe flare-ups."
        }
      },
      {
        "@type": "Question",
        "name": "What is the main cause of Trigeminal Neuralgia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The most common cause of Trigeminal Neuralgia is the compression of the trigeminal nerve by a nearby blood vessel, which wears away the protective myelin sheath. Other causes include nerve degeneration, injuries, multiple sclerosis, or underlying neurological conditions. In some cases, no clear cause is found immediately. Proper evaluation is important because treatment choice depends on what is irritating the nerve."
        }
      },
      {
        "@type": "Question",
        "name": "Is trigeminal neuralgia the same as regular tooth pain?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No, trigeminal neuralgia is not the same as regular tooth pain, although the pain can feel similar at first. It usually causes sudden, electric shock-like facial pain on one side, often triggered by touch, chewing, or speaking. Tooth pain is generally more constant and related to a dental issue. A careful examination helps separate nerve pain from dental or jaw problems."
        }
      },
      {
        "@type": "Question",
        "name": "Is homeopathic treatment for nerve pain safe?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathic treatment is gentle, natural, and well-tolerated when properly prescribed by an experienced practitioner. Unlike some conventional pain medicines, it does not cause drowsiness or dependency. Many patients prefer it as a supportive long-term option. Because severe nerve pain can have complex causes, it should always be evaluated carefully so the treatment plan is appropriate and well monitored."
        }
      },
      {
        "@type": "Question",
        "name": "When should I see a doctor for facial nerve pain?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You should see a doctor if facial pain is sudden, severe, keeps returning, or is triggered by normal activities like eating or brushing. If the pain is accompanied by numbness, weakness, vision changes, or other neurological symptoms, prompt evaluation is important. Early diagnosis can rule out dental issues and identify nerve compression or another cause before symptoms become harder to manage."
        }
      }
    ]
  };
  const patientFaqs = faqSchema.mainEntity.map(e => ({ q: e.name, a: e.acceptedAnswer.text }));


  return (
    <>
      <SEO
        title="Trigeminal Neuralgia Treatment in Greater Noida West | Nerve Pain Relief"
        description="Specialized homeopathic relief for trigeminal neuralgia and severe electric facial nerve pain in Greater Noida West. Safe, non-surgical care with Dr. Kapil Singh."
        keywords="Trigeminal neuralgia treatment homeopathy, facial electric shock nerve pain relief, 5th cranial nerve pain doctor Greater Noida, tic douloureux natural cure without surgery"
        canonical="https://kanishkhomeopathy.com/treatment/trigeminal-neuralgia-nerve-pain/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">
        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Trigeminal Neuralgia & Severe Nerve Pain Relief</h1>
            <p className="fs-5 text-muted">
              Learn about Trigeminal Neuralgia, its symptoms, causes, diagnosis,
              and effective natural treatment options for severe facial pain.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6">
                <h2 className="fw-bold mb-3">What is Trigeminal Neuralgia?</h2>
                <p className="fs-5 text-muted">
                  Trigeminal Neuralgia is a chronic neurological condition that
                  causes sudden, severe, electric shock-like pain in the face. It
                  occurs due to irritation or compression of the trigeminal nerve,
                  which carries sensation from the face to the brain. Even mild
                  stimulation such as talking, chewing, brushing teeth, or touching
                  the face can trigger intense pain episodes.
                </p>
                <p className="fs-5 text-muted">
                  The pain usually affects one side of the face and can come in brief bursts or repeat many times
                  in a day. Because it is so intense, even simple routines like eating, smiling, shaving, or washing
                  the face may become stressful. Many patients describe the condition as unpredictable and exhausting.
                </p>
              </div>
              <div className="col-md-6 text-center">
                <img
                  src={trigeminalNeuralgiaImg}
                  alt="Trigeminal neuralgia nerve pain relief homeopathy"
                  className="img-fluid rounded shadow-sm"
                  style={{ maxHeight: '300px' }}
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
                "Sudden sharp facial pain",
                "Electric shock-like pain episodes",
                "Pain triggered by chewing or speaking",
                "Pain on one side of the face",
                "Brief but recurrent pain attacks",
                "Burning or stabbing sensation",
                "Pain around jaw, cheek, or teeth",
                "Periods of remission between attacks",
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
            <h2 className="fw-bold mb-3">Causes of Trigeminal Neuralgia</h2>
            <p className="fs-5 text-muted">
              Trigeminal Neuralgia can develop due to various underlying
              factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Compression of the trigeminal nerve by blood vessels</li>
              <li>Age-related nerve degeneration</li>
              <li>Multiple sclerosis (MS)</li>
              <li>Facial injury or trauma</li>
              <li>Brain tumors affecting the nerve</li>
              <li>Stroke or nerve damage</li>
              <li>Dental or sinus infections (rare cases)</li>
            </ul>
            <p className="fs-5 text-muted">
              In some people, the nerve becomes extra sensitive after long-term irritation, making normal touch or
              chewing feel painful. Because the triggers are often small, the condition can be mistaken for dental
              pain at first. A careful evaluation helps distinguish true neuralgia from other facial pain problems.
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
                  title: "Clinical Evaluation",
                  desc: "Assessing pain pattern, triggers, and affected facial areas.",
                },
                {
                  title: "Medical History Review",
                  desc: "Understanding duration, frequency, and severity of pain episodes.",
                },
                {
                  title: "Neurological Examination",
                  desc: "Checking nerve sensitivity and facial reflexes.",
                },
                {
                  title: "MRI Scan",
                  desc: "Identifying nerve compression or underlying neurological causes.",
                },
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
              <li>Avoiding known pain triggers.</li>
              <li>Stress management and adequate rest.</li>
              <li>Maintaining oral and facial hygiene.</li>
              <li>Warm compresses for muscle relaxation.</li>
              <li>Homeopathic treatment for long-term pain control.</li>
              <li>Consult for related nerve and bone issues like <Link to="/treatment/joint-pain-arthritis-homeopathy/">Joint Pains</Link>.</li>
              <li>Supporting nerve health with proper nutrition.</li>
              <li>Regular follow-ups for symptom monitoring.</li>
            </ul>
            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Trigeminal Neuralgia</h3>
            <p className="fs-5 text-muted">
              Homeopathy is used for trigeminal neuralgia because it aims to calm nerve hypersensitivity and
              reduce the frequency of painful attacks in a more individualized way. Treatment choice is based on
              the exact nature of the pain, the trigger pattern, and the patient's overall constitution. That makes
              it a practical option for people who want a gentle and long-term approach.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs often focus on whether the pain can be confused with tooth problems, what triggers are
              most common, and how quickly relief may come. The key is to get the cause checked early, avoid known
              triggers, and use a treatment plan that addresses the nerve irritation properly.
            </p>
            <p className="fs-5 text-muted mt-3">
              If you suffer from chronic headaches or migraines rather than facial nerve pain, consider exploring our <Link to="/treatment/migraine-headache-homeopathy/">Migraine & Chronic Headache Treatment</Link>.
            </p>
          </div>
        </section>
        
        {/* FREQUENTLY ASKED QUESTIONS */}
        <FAQWithSearch faqData={patientFaqs} />


                {/* HEALING JOURNEY TIMELINE (CRO 319) */}
        <HealingJourneyTimeline disease="trigeminal-neuralgia" />

        <DosAndDonts disease="trigeminal-neuralgia" />


        <RelatedTreatmentsWidget currentId="trigeminal-neuralgia" />

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Suffering from Severe Facial Pain?</h2>
            <p className="fs-5 mb-3">
              Get gentle, personalized, and long-term relief for Trigeminal
              Neuralgia.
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
