import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";
import TreatmentStickyBar from "../../Component/TreatmentStickyBar.jsx";

export function AnxietyDepressionPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Anxiety & Depression Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/anxiety-depression-homeopathy/" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can homeopathy effectively treat anxiety and depression without side effects?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Homeopathic medicines work by restoring the body's natural neurochemical and emotional balance. Unlike conventional antidepressants or tranquilizers, homeopathic remedies are non-sedative, non-habit-forming, and cause no chemical dependency, brain fog, or withdrawal symptoms."
        }
      },
      {
        "@type": "Question",
        "name": "How quickly does homeopathic medicine provide relief from panic attacks?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Acute homeopathic remedies like Aconitum Napellus and Arsenicum Album can calm sudden palpitations, chest tightness, and hyperventilation within minutes to hours. Constitutional treatment over a few months progressively reduces the frequency and intensity of panic attacks until they resolve."
        }
      },
      {
        "@type": "Question",
        "name": "Can I take homeopathic treatment while already on allopathic antidepressants?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathy can be safely integrated alongside conventional psychiatric medications without adverse drug interactions. Over time, as your mental resilience and mood stability improve, any reduction of conventional dosages should be done strictly under the supervision of your prescribing psychiatrist."
        }
      },
      {
        "@type": "Question",
        "name": "What causes anxiety disorders and depression from a homeopathic perspective?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy views anxiety and depression as systemic mind-body disharmonies triggered by prolonged emotional stress, unresolved grief, chronic illnesses, hormonal imbalances (such as thyroid or PCOS), burnout, or inherited constitutional sensitivity."
        }
      },
      {
        "@type": "Question",
        "name": "How is constitutional homeopathy customized for mental health?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "At Kanishk Homeopathy, Dr. Kapil Singh conducts a comprehensive evaluation of your emotional triggers, sleep patterns, fears, physical symptoms, digestive health, and personality traits to prescribe a constitutional remedy precisely matching your unique profile."
        }
      }
    ]
  };

  const patientFaqs = [
    {
      q: "Can homeopathy cure anxiety and panic disorders permanently?",
      a: "Homeopathy works at the root cause by strengthening emotional resilience and nervous system regulation. With tailored constitutional care and healthy lifestyle habits, most patients achieve lasting freedom from recurring panic attacks and chronic generalized anxiety."
    },
    {
      q: "Will homeopathic medicines make me drowsy or affect my work performance?",
      a: "Not at all. Homeopathic remedies do not contain sedatives or chemical tranquilizers. They enhance mental clarity, focus, and energy levels while naturally calming nervous restlessness."
    },
    {
      q: "How does stress and anxiety impact physical health?",
      a: "The mind and body are inseparable. Chronic anxiety frequently manifests as physical complaints including IBS (Irritable Bowel Syndrome), acid reflux, migraines, high blood pressure, and insomnia."
    },
    {
      q: "What should I do in an acute mental health crisis?",
      a: "If you experience severe clinical depression accompanied by self-harm thoughts or suicidal impulses, immediate emergency medical or psychiatric intervention is mandatory. Please reach out to emergency helplines such as Tele-MANAS (14416)."
    }
  ];

  return (
    <>
      <SEO
        title="Natural Anxiety & Depression Relief No Side Effects | Kanishk Homeopathy"
        description="Overcome anxiety, panic attacks, chronic stress, and depression naturally with safe, non-habit forming homeopathic care in Greater Noida West. Expert care by Dr. Kapil Singh."
        keywords="Anxiety and depression homeopathy, natural anxiety relief no side effects, panic attack treatment homeopathy, depression relief greater noida, stress management homeopathy"
        canonical="https://www.kanishkhomeopathy.com/treatment/anxiety-depression-homeopathy/"
        jsonLd={[faqSchema, breadcrumb]}
      />
      <TreatmentStickyBar treatmentName="Anxiety & Depression Relief" />

      <div className="bg-light text-dark">
        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Natural Anxiety & Depression Relief with No Side Effects</h1>
            <p className="fs-5 text-muted max-w-700 mx-auto">
              Restore emotional equilibrium, mental peace, and restful sleep through personalized, non-sedative homeopathic care at Kanishk Homeopathy, Greater Noida West.
            </p>
            <div className="mt-3">
              <span className="badge bg-success-subtle text-success border border-success px-3 py-2 me-2 fs-6">
                100% Non-Habit Forming
              </span>
              <span className="badge bg-primary-subtle text-primary border border-primary px-3 py-2 me-2 fs-6">
                Zero Chemical Drowsiness
              </span>
              <span className="badge bg-info-subtle text-info-emphasis border border-info px-3 py-2 fs-6">
                Holistic Mind-Body Healing
              </span>
            </div>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Understanding Anxiety & Depression: Beyond Temporary Mood Swings</h2>
            <p className="fs-5 text-muted">
              Anxiety and depression are not signs of personal weakness; they are intricate neuro-biological and psychological imbalances that affect millions of individuals across all ages. Persistent apprehension, chest tightness, racing thoughts, dread, emotional numbness, and debilitating sorrow can make daily professional and personal tasks feel insurmountable.
            </p>
            <p className="fs-5 text-muted">
              In modern medicine, mental health cannot be treated in isolation from physical well-being. Prolonged stress triggers systemic hormonal dysregulation, exacerbating conditions like{" "}
              <Link to="/treatment/lifestyle-disorders-diabetes-hypertension/" style={{ color: "#258D78", fontWeight: 600 }}>
                Lifestyle Disorders & Hypertension
              </Link>
              , gut disturbances like{" "}
              <Link to="/treatment/ibs-irritable-bowel-syndrome-cure/" style={{ color: "#258D78", fontWeight: 600 }}>
                Irritable Bowel Syndrome (IBS)
              </Link>
              , and chronic tension headaches or{" "}
              <Link to="/treatment/migraine-headache-homeopathy/" style={{ color: "#258D78", fontWeight: 600 }}>
                Migraines
              </Link>
              . Homeopathy treats the whole individual—harmonizing both the emotional state and physical constitution without artificial suppression.
            </p>
          </div>
        </section>

        {/* SYMPTOMS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>
            <div className="row g-4">
              {[
                { title: "Excessive Worry & Fear", desc: "Persistent racing thoughts and catastrophic expectations about everyday situations." },
                { title: "Sudden Panic Attacks", desc: "Rapid heartbeat, shortness of breath, trembling, cold sweats, and fear of impending doom." },
                { title: "Chronic Fatigue & Low Energy", desc: "Persistent physical lethargy, heaviness in limbs, and inability to initiate routine tasks." },
                { title: "Sleep Disturbances", desc: "Difficulty falling asleep, frequent night awakenings, night sweats, or restless dreams." },
                { title: "Emotional Numbness & Anhedonia", desc: "Loss of interest in hobbies, socializing, and activities that once brought pleasure." },
                { title: "Digestive Somatization", desc: "Nervous stomach, irritable bowel flare-ups, abdominal cramping, or sudden nausea under stress." },
                { title: "Brain Fog & Lack of Concentration", desc: "Memory lapses, indecisiveness, and difficulty focusing on work or academic tasks." },
                { title: "Unexplained Physical Aches", desc: "Chronic muscle tension in neck, shoulders, jaw clenching, and tension headaches." }
              ].map((symptom, index) => (
                <div key={index} className="col-md-4 col-sm-6">
                  <div className="p-3 rounded shadow-sm bg-white h-100 border d-flex align-items-center">
                    <FaCheckCircle className="text-success me-3 fs-4 flex-shrink-0" />
                    <h6 className="fw-bold mb-0 text-dark">{symptom.title}</h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CAUSES AND TRIGGERS */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Core Triggers Behind Emotional Dysregulation</h2>
            <p className="fs-5 text-muted">
              Mental health imbalances emerge from an interplay of genetic vulnerabilities, environmental pressures, and somatic health shifts:
            </p>
            <ul className="fs-5 text-muted">
              <li><b>Prolonged Workplace & Academic Burnout:</b> Relentless high-stress environments without adequate recovery or downtime.</li>
              <li><b>Unresolved Grief & Trauma:</b> Deep emotional shocks such as bereavement, relationship breakdowns, or childhood adversity.</li>
              <li><b>Neurotransmitter Dysregulation:</b> Fluctuations in serotonin, dopamine, and GABA pathways influencing mood and circadian rhythm.</li>
              <li><b>Hormonal Fluctuations:</b> Metabolic shifts during postpartum, perimenopause, thyroid disorders, or PCOS.</li>
              <li><b>Nutritional & Gut Microbiome Deficiencies:</b> Poor nutrition, chronic gut inflammation, and sedentary indoor routines.</li>
            </ul>
            <p className="fs-5 text-muted mt-3">
              You can also read our informative clinical blog on{" "}
              <Link to="/news/homeopathy-for-anxiety-stress-relief" style={{ color: "#258D78", fontWeight: 600 }}>
                Homeopathy for Anxiety: Managing Stress Naturally
              </Link>{" "}
              for further practical daily management techniques.
            </p>
          </div>
        </section>

        {/* WHY CONVENTIONAL MEDICINE HAS DRAWBACKS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-3">Limitations of Conventional Sedatives & Antidepressants</h2>
            <p className="fs-5 text-muted">
              While conventional psychiatric medications (SSRIs, SNRIs, benzodiazepines) are sometimes utilized in severe acute crises, they frequently carry distressing adverse effects that lead many individuals to seek gentler alternatives:
            </p>
            <div className="row g-4 mt-1">
              {[
                { title: "Habit Formation & Dependency", desc: "Benzodiazepines can create rapid physical and psychological dependence within weeks." },
                { title: "Emotional Blunting", desc: "Patients often report feeling disconnected, flat, or unable to experience genuine joy or grief." },
                { title: "Severe Discontinuation Symptoms", desc: "Tapering off medications can cause 'brain zaps', severe rebound anxiety, and insomnia." },
                { title: "Metabolic & Sexual Side Effects", desc: "Unexplained weight gain, persistent daytime sedation, lethargy, and loss of libido." }
              ].map((item, idx) => (
                <div key={idx} className="col-md-6">
                  <div className="p-4 border rounded bg-light h-100">
                    <h5 className="fw-bold text-danger mb-2">{item.title}</h5>
                    <p className="text-muted mb-0">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW HOMEOPATHY HEALS */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">How Homeopathy Restores Mental Wellness Naturally</h2>
            <p className="fs-5 text-muted">
              Homeopathy does not use sedative chemicals to numb emotions. Instead, constitutional remedies act as subtle biological catalysts that stimulate the brain's innate self-regulating mechanisms:
            </p>
            <div className="row g-4 mt-2">
              {[
                {
                  remedy: "Arsenicum Album",
                  desc: "Premier remedy for restless, intense anxiety accompanied by fear of illness, death, or insecurity. Sufferers feel worse after midnight and pace anxiously."
                },
                {
                  remedy: "Ignatia Amara",
                  desc: "Indicated for acute depression, silent brooding, and mood swings following sudden bereavement, heartbreak, or severe disappointment. Often accompanied by sighing and a lump sensation in the throat."
                },
                {
                  remedy: "Natrum Muriaticum",
                  desc: "Suited for chronic introverted sadness, dwelling on past unpleasant events, sensitivity to criticism, and weeping when alone while rejecting consolation."
                },
                {
                  remedy: "Aconitum Napellus",
                  desc: "Remarkably effective for sudden, violent panic attacks with bounding pulse, cold sweat, fear of crowds, and intense restlessness."
                },
                {
                  remedy: "Gelsemium Sempervirens",
                  desc: "The gold standard for anticipatory anxiety—dread before public speaking, exams, or interviews leading to trembling weakness, diarrhea, and mental paralysis."
                },
                {
                  remedy: "Kali Phosphoricum",
                  desc: "A celebrated nerve tonic for mental exhaustion, occupational burnout, nervous breakdown, brain fatigue, and restless insomnia in high-stress professionals."
                }
              ].map((item, idx) => (
                <div key={idx} className="col-md-4">
                  <div className="p-4 rounded border bg-white h-100 shadow-sm">
                    <h5 className="fw-bold" style={{ color: "#258D78" }}>{item.remedy}</h5>
                    <p className="text-muted small mb-0">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPARISON TABLE */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Treatment Comparison: Homeopathy vs Conventional Care</h2>
            <div className="table-responsive">
              <table className="table table-bordered table-hover text-center align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Feature</th>
                    <th>Constitutional Homeopathy</th>
                    <th>Allopathic Sedatives / Antidepressants</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="fw-bold text-start ps-3">Chemical Addiction Risk</td>
                    <td className="text-success fw-bold">Zero Risk (Non-habit forming)</td>
                    <td className="text-danger">High (Especially Benzodiazepines)</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-start ps-3">Daytime Drowsiness</td>
                    <td className="text-success fw-bold">None; improves mental clarity</td>
                    <td className="text-danger">Frequent sedation & brain fog</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-start ps-3">Withdrawal / Rebound Attacks</td>
                    <td className="text-success fw-bold">No withdrawal symptoms</td>
                    <td className="text-danger">Rebound anxiety common upon stopping</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-start ps-3">Treatment Philosophy</td>
                    <td>Addresses underlying emotional root cause</td>
                    <td>Suppresses or alters synaptic neurotransmitters</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-start ps-3">Personalization</td>
                    <td>Tailored to patient's unique mind-body constitution</td>
                    <td>Standardized dosage protocols</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Real Patient Recovery Stories</h2>
            <div className="row g-4">
              <div className="col-md-6">
                <div className="p-4 rounded bg-white border shadow-sm h-100">
                  <div className="d-flex text-warning mb-2">
                    {"★".repeat(5)}
                  </div>
                  <p className="text-muted fst-italic">
                    "I had suffered from terrifying panic attacks and claustrophobia for over two years. Conventional anti-anxiety pills made me feel emotionally numb and exhausted all day. Under Dr. Kapil Singh's compassionate care at Kanishk Homeopathy, my constitutional remedy made a world of difference within 6 weeks. My panic attacks have completely stopped, and I feel like myself again without any medication dependency."
                  </p>
                  <h6 className="fw-bold mb-0 text-dark">— Rajesh M., Senior Software Architect, Noida</h6>
                </div>
              </div>
              <div className="col-md-6">
                <div className="p-4 rounded bg-white border shadow-sm h-100">
                  <div className="d-flex text-warning mb-2">
                    {"★".repeat(5)}
                  </div>
                  <p className="text-muted fst-italic">
                    "After a major personal bereavement, I fell into deep depression, insomnia, and nervous stomach issues. Dr. Kapil listened to my entire life history patiently and prescribed Ignatia and Kali Phos. Gradually, the heavy weight in my chest lifted, my sleep cycle normalised, and my vitality returned naturally. Homeopathy gave me back my peace of mind."
                  </p>
                  <h6 className="fw-bold mb-0 text-dark">— Sunita V., Educator, Greater Noida West</h6>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Frequently Asked Questions</h2>
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <div className="accordion" id="anxietyFaqAccordion">
                  {patientFaqs.map((faq, index) => (
                    <div className="accordion-item mb-3 border rounded shadow-sm" key={index}>
                      <h2 className="accordion-header" id={`heading${index}`}>
                        <button
                          className="accordion-button collapsed fw-bold"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#collapse${index}`}
                          aria-expanded="false"
                          aria-controls={`collapse${index}`}
                        >
                          {faq.q}
                        </button>
                      </h2>
                      <div
                        id={`collapse${index}`}
                        className="accordion-collapse collapse"
                        aria-labelledby={`heading${index}`}
                        data-bs-parent="#anxietyFaqAccordion"
                      >
                        <div className="accordion-body text-muted">
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* YMYL COMPLIANCE MEDICAL & MENTAL HEALTH DISCLAIMER */}
            <div className="row justify-content-center mt-4">
              <div className="col-lg-9">
                <div className="alert alert-secondary border-start border-4 border-warning p-4">
                  <h6 className="fw-bold text-dark">
                    <i className="fa fa-info-circle me-2 text-warning"></i>
                    Important Mental Health & Emergency Psychiatric Disclaimer (YMYL Compliance)
                  </h6>
                  <p className="mb-2 text-muted small">
                    The medical and psychological information provided on this webpage is published for informational and holistic wellness awareness purposes only. It is not intended to serve as a substitute for acute hospital emergency care or formal psychiatric crisis intervention. Homeopathic remedies are prescribed as safe, individualized, complementary constitutional therapy for mild to moderate anxiety, stress, emotional burnout, and mood stabilization.
                  </p>
                  <p className="mb-0 text-muted small">
                    <strong>Crisis Helpline:</strong> If you or someone you know is experiencing acute suicidal ideation, severe psychotic episodes, or thoughts of self-harm, please immediately contact national 24/7 mental health emergency helplines such as <strong>Tele-MANAS (Toll-Free: 14416)</strong> or <strong>KIRAN Helpline (1800-599-0019)</strong> in India, or visit the nearest hospital emergency department immediately.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <RelatedTreatmentsWidget currentId="anxiety-depression" />

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Take the First Step Toward Calm & Emotional Well-being</h2>
            <p className="fs-5 mb-3">
              Consult Dr. Kapil Singh for personalized, side-effect-free homeopathic mental health care.
            </p>
            <Link
              className="btn btn-dark btn-lg px-4"
              to="/"
              state={{ scrollTo: "appointment-form" }}
            >
              Book a Confidential Consultation
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
