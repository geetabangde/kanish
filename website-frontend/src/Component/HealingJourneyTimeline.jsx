// src/Component/HealingJourneyTimeline.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaUserMd, 
  FaBullseye, 
  FaHeartbeat, 
  FaCheckCircle, 
  FaCalendarCheck, 
  FaShieldAlt, 
  FaAward, 
  FaArrowRight 
} from 'react-icons/fa';
import { treatmentDosAndDontsData } from './treatmentDosAndDontsData.js';
import './HealingJourneyTimeline.css';

/**
 * Categorized healing timeline generator for clinical accuracy across all conditions
 */
function getCategorySpecificContent(diseaseKey, displayCondition) {
  const condLower = displayCondition.toLowerCase();

  // Spine & Nerve conditions
  if (['sciatica', 'slip-disc', 'cervical-spondylosis', 'lumbar-spondylosis', 'trigeminal-neuralgia', 'joint-pains'].includes(diseaseKey)) {
    return {
      step1: {
        tag: "Step 01 • In-Depth Assessment",
        duration: "Day 1 • 30–45 Mins",
        title: "1. Deep Consultation",
        desc: `Every case of ${condLower} has distinct underlying triggers. We conduct a detailed, unhurried consultation to evaluate your pain radiating patterns, posture habits, spinal or joint imaging (MRI/X-rays), medical history, and daily stress factors.`,
        highlights: [
          "360° Nerve compression & musculoskeletal evaluation",
          "Comprehensive review of MRI, X-rays & past reports",
          "Lifestyle, posture ergonomics & pain trigger analysis",
          "Dedicated one-on-one session with Dr. Kapil Singh"
        ],
        outcome: `Accurate root-level diagnosis and customized recovery blueprint designed specifically for you.`
      },
      step2: {
        tag: "Step 02 • Precision Formulation",
        duration: "Weeks 1–6 • Active Healing",
        title: "2. Root Cause Targeting",
        desc: `Conventional painkillers only numb pain signals temporarily. Our customized constitutional homeopathic remedies actively calm nerve and joint inflammation, ease muscle spasms, decompress irritated roots, and restore local blood circulation naturally.`,
        highlights: [
          "Constitutional remedies targeted directly at root causes",
          "Relieves deep inflammation & shooting discomfort",
          "Relaxes severe muscular spasms without sedative effects",
          "100% natural, gentle, and non-habit forming"
        ],
        outcome: `Substantial pain reduction, eased stiffness, and active reversal of nerve/joint inflammation.`
      },
      step3: {
        tag: "Step 03 • Lasting Wellness",
        duration: "Month 2+ • Relapse Prevention",
        title: "3. Permanent Natural Recovery",
        desc: `Long-term freedom from ${condLower} requires complete tissue resilience and lifestyle balance. We strengthen supporting ligaments, provide personalized posture and movement protocols, and build core stability so pain never returns.`,
        highlights: [
          "Strengthens spinal & joint supporting structures",
          "Restores nerve sheath vitality & pain-free mobility",
          "Personalized ergonomic, sitting & stretching guidance",
          "Sustained recovery avoiding risky surgical interventions"
        ],
        outcome: `Permanent freedom from pain, restored mobility, and long-term peace of mind.`
      }
    };
  }

  // Skin conditions
  if (['acne-rosacea', 'eczema', 'vitiligo', 'chronic-urticaria', 'skin-complaints', 'tarsal-tumour'].includes(diseaseKey)) {
    return {
      step1: {
        tag: "Step 01 • Comprehensive Evaluation",
        duration: "Day 1 • 30–45 Mins",
        title: "1. Deep Consultation",
        desc: `Skin disorders reflect internal immunological and metabolic imbalances. We explore your flare-up triggers, allergy history, hormonal factors, dietary habits, and emotional stress in a detailed, compassionate consultation.`,
        highlights: [
          "In-depth analysis of dermal symptoms & flare triggers",
          "Review of past steroid/topical treatments & side effects",
          "Immune & metabolic health assessment",
          "Dedicated one-on-one consultation with Dr. Kapil Singh"
        ],
        outcome: `Identifying internal immune triggers behind your skin condition.`
      },
      step2: {
        tag: "Step 02 • Internal Healing",
        duration: "Weeks 1–6 • Root Cause Action",
        title: "2. Root Cause Targeting",
        desc: `Instead of applying suppressive steroid ointments that cause rebound flare-ups, constitutional homeopathy works from the inside out to detoxify metabolic pathways, calm immune hyper-reactivity, and rebalance melanin/barrier function.`,
        highlights: [
          "100% natural internal remedies (no suppressive steroids)",
          "Restores natural skin barrier and immune balance",
          "Calms itching, burning, inflammation & patch spread",
          "Zero chemical toxicity or thinning of the skin"
        ],
        outcome: `Active reduction in inflammation, itching, and new lesion formation.`
      },
      step3: {
        tag: "Step 03 • Lasting Clear Health",
        duration: "Month 2+ • Natural Restoration",
        title: "3. Permanent Natural Recovery",
        desc: `We achieve deep tissue cellular healing and stabilize your immune system, supported by customized diet and skincare protocols to ensure clear, healthy skin without relapse.`,
        highlights: [
          "Permanent stabilization of immune responses",
          "Sustained natural pigment & dermal regeneration",
          "Personalized diet, hydration & skincare protocol",
          "Freedom from lifelong dependence on chemical creams"
        ],
        outcome: `Healthy, naturally radiant skin with long-lasting freedom from recurrences.`
      }
    };
  }

  // Respiratory & ENT conditions
  if (['asthma', 'allergic-rhinitis', 'allergic-bronchitis', 'sinusitis', 'adenoid-hypertrophy'].includes(diseaseKey)) {
    return {
      step1: {
        tag: "Step 01 • Respiratory Assessment",
        duration: "Day 1 • 30–45 Mins",
        title: "1. Deep Consultation",
        desc: `Chronic respiratory issues stem from heightened mucosal sensitivity and environmental triggers. We analyze your seasonal allergies, chest patterns, inhaler history, family tendencies, and immune resilience in depth.`,
        highlights: [
          "Complete airway sensitivity & allergic trigger mapping",
          "Review of prior inhalers, antibiotics & allergy tests",
          "Environmental, seasonal & dietary habit review",
          "Dedicated consultation with Dr. Kapil Singh"
        ],
        outcome: `Pinpointing exact allergic hypersensitivities and respiratory triggers.`
      },
      step2: {
        tag: "Step 02 • Mucosal Healing",
        duration: "Weeks 1–6 • Airway Decongestion",
        title: "2. Root Cause Targeting",
        desc: `Our constitutional remedies target bronchial hyperactivity and mucosal inflammation at the source, gradually reducing your dependence on emergency bronchodilators and antihistamines.`,
        highlights: [
          "Naturally calms airway hyper-reactivity & congestion",
          "Eases chronic coughing, wheezing, sneezing & sinus blockage",
          "Gentle remedies without drowsiness or drug resistance",
          "Builds internal airway resistance naturally"
        ],
        outcome: `Significant drop in attack frequency, clearer breathing, and reduced inhaler reliance.`
      },
      step3: {
        tag: "Step 03 • Long-Term Immunity",
        duration: "Month 2+ • Respiratory Vitality",
        title: "3. Permanent Natural Recovery",
        desc: `By strengthening pulmonary vitality and normalizing your body's immune response to weather changes and allergens, we help you breathe freely and live an active life year-round.`,
        highlights: [
          "Robust respiratory immunity against dust, pollen & cold weather",
          "Permanent resolution of chronic mucosal inflammation",
          "Personalized breathing routines & preventive guidelines",
          "Sustained health avoiding surgical adenoid/sinus procedures"
        ],
        outcome: `Effortless breathing, peaceful uninterrupted sleep, and permanent natural wellness.`
      }
    };
  }

  // Digestive & Urinary conditions
  if (['ibs', 'piles-fistula', 'fistula-in-ano', 'kidney-stone', 'gallstone', 'gluten-intolerance', 'intestinal-obstruction'].includes(diseaseKey)) {
    return {
      step1: {
        tag: "Step 01 • Gastrointestinal Mapping",
        duration: "Day 1 • 30–45 Mins",
        title: "1. Deep Consultation",
        desc: `Digestive and urinary complaints require a thorough investigation of gut motility, dietary intolerances, metabolic crystallization, vascular pressure, and nervous system gut-brain balance.`,
        highlights: [
          "Complete gut motility & metabolic profile analysis",
          "Review of ultrasound, endoscopic & blood reports",
          "Dietary habits, lifestyle & stress correlation",
          "Dedicated case evaluation with Dr. Kapil Singh"
        ],
        outcome: `Accurate identification of metabolic, gut, or vascular root causes.`
      },
      step2: {
        tag: "Step 02 • Restorative Therapy",
        duration: "Weeks 1–6 • Tissue Healing",
        title: "2. Root Cause Targeting",
        desc: `Our targeted remedies work naturally to dissolve stones, heal anal fissures/veins, normalize intestinal peristalsis, and reduce mucosal inflammation without harsh laxatives or invasive surgery.`,
        highlights: [
          "Naturally facilitates stone passage & eases vascular engorgement",
          "Restores healthy gut motility & microbiome balance",
          "Provides rapid pain relief without irritating stomach lining",
          "100% natural, safe, and non-habit forming remedies"
        ],
        outcome: `Rapid pain alleviation, smooth elimination, and active tissue healing.`
      },
      step3: {
        tag: "Step 03 • Permanent Metabolic Health",
        duration: "Month 2+ • Relapse Prevention",
        title: "3. Permanent Natural Recovery",
        desc: `We balance your metabolic biochemistry and digestive enzymes, preventing stone reformation or recurrent anorectal complaints with personalized nutrition and gut wellness plans.`,
        highlights: [
          "Prevents recurrence of stones or vascular engorgement",
          "Restores normal digestion, nutrient absorption & vitality",
          "Customized dietary blueprint & hydration guidance",
          "Long-term relief without invasive surgical interventions"
        ],
        outcome: `Permanent digestive and metabolic comfort with renewed daily energy.`
      }
    };
  }

  // General & Hormonal / Mental / Lifestyle conditions (Default)
  return {
    step1: {
      tag: "Step 01 • Holistic Evaluation",
      duration: "Day 1 • 30–45 Mins",
      title: "1. Deep Consultation",
      desc: `Every individual's health concerns and symptoms are unique. We conduct an exhaustive, compassionate consultation examining your specific triggers, past clinical history, diagnostic reports, and physical & emotional patterns.`,
      highlights: [
        `360° Assessment of ${condLower} symptoms & history`,
        "Detailed review of past medical reports & treatments",
        "Lifestyle, sleep, dietary & stress factor evaluation",
        "Dedicated one-on-one session with Dr. Kapil Singh"
      ],
      outcome: `Accurate root-level diagnosis and customized recovery blueprint designed specifically for you.`
    },
    step2: {
      tag: "Step 02 • Constitutional Precision",
      duration: "Weeks 1–6 • Active Healing",
      title: "2. Root Cause Targeting",
      desc: `Unlike conventional treatments that merely suppress surface symptoms or provide temporary relief, our individualized homeopathic constitutional remedies address the underlying biological imbalances at their origin.`,
      highlights: [
        "100% natural, customized remedies tailored to your constitution",
        `Addresses underlying hormonal, nervous & cellular causes`,
        "Stimulates body's self-healing vital force naturally",
        "Zero chemical toxicity, zero dependence or side effects"
      ],
      outcome: `Noticeable symptom relief and active correction of underlying imbalances.`
    },
    step3: {
      tag: "Step 03 • Lasting Wellness",
      duration: "Month 2+ • Sustainable Health",
      title: "3. Permanent Natural Recovery",
      desc: `Lasting healing means sustained vitality and preventing recurring flare-ups. We restore balanced organ and systemic function, supported by personalized diet and lifestyle coaching.`,
      highlights: [
        "Strengthens natural immune & metabolic resilience",
        "Permanent resolution of chronic symptom cycles",
        "Personalized diet, daily routines & holistic guidance",
        "Sustainable, side-effect-free long-term well-being"
      ],
      outcome: `Permanent freedom from symptoms and renewed confidence in your everyday health.`
    }
  };
}

/**
 * HealingJourneyTimeline - Vertical 3-step timeline component for treatment pages.
 * CRO: 319 Healing Journey Timeline
 * Steps:
 * 1. Deep Consultation
 * 2. Root Cause Targeting
 * 3. Permanent Natural Recovery
 *
 * @param {string} [disease] - Disease slug key (e.g. 'sciatica', 'asthma', 'slip-disc')
 * @param {string} [conditionName] - Name of the medical condition (e.g. "Sciatica", "Slip Disc")
 * @param {string} [title] - Optional override for main heading
 * @param {string} [subtitle] - Optional override for subtitle
 * @param {Array} [customSteps] - Optional array to override default steps
 */
export default function HealingJourneyTimeline({
  disease,
  conditionName,
  title,
  subtitle,
  customSteps
}) {
  const resolvedCondition = 
    conditionName || 
    (disease && treatmentDosAndDontsData[disease]?.condition) || 
    "Health";

  const content = getCategorySpecificContent(disease, resolvedCondition);

  const scrollToForm = (e) => {
    const formElement = document.getElementById('appointment-form');
    if (formElement) {
      e.preventDefault();
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const defaultSteps = [
    {
      stepNumber: "01",
      stepTag: content.step1.tag,
      duration: content.step1.duration,
      title: content.step1.title,
      icon: <FaUserMd className="healing-step-icon" />,
      desc: content.step1.desc,
      highlights: content.step1.highlights,
      outcome: content.step1.outcome
    },
    {
      stepNumber: "02",
      stepTag: content.step2.tag,
      duration: content.step2.duration,
      title: content.step2.title,
      icon: <FaBullseye className="healing-step-icon" />,
      desc: content.step2.desc,
      highlights: content.step2.highlights,
      outcome: content.step2.outcome
    },
    {
      stepNumber: "03",
      stepTag: content.step3.tag,
      duration: content.step3.duration,
      title: content.step3.title,
      icon: <FaHeartbeat className="healing-step-icon" />,
      desc: content.step3.desc,
      highlights: content.step3.highlights,
      outcome: content.step3.outcome
    }
  ];

  const stepsToRender = customSteps || defaultSteps;

  return (
    <section className="healing-journey-section py-5 border-top border-bottom" id="healing-journey">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center mb-5">
          <div className="d-flex justify-content-center mb-2">
            <span className="healing-journey-badge">
              <FaCalendarCheck /> 3-Step Healing Roadmap
            </span>
          </div>

          <h2 className="healing-journey-title display-6 fw-bold mb-3">
            {title || (
              <>
                Your Healing Journey Timeline{" "}
                <span className="text-success">for {resolvedCondition} Relief</span>
              </>
            )}
          </h2>

          <p className="healing-journey-subtitle">
            {subtitle ||
              `A clinically structured, gentle pathway designed to address ${resolvedCondition.toLowerCase()} at its root—without invasive procedures, chemical dependence, or recurring flare-ups.`}
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="healing-timeline-wrapper">
          {stepsToRender.map((step, index) => (
            <div key={index} className="healing-timeline-step">
              
              {/* Circular Step Node */}
              <div className="healing-step-indicator">
                <span className="healing-step-number">{step.stepNumber}</span>
                {step.icon}
              </div>

              {/* Step Detail Card */}
              <div className="healing-step-card">
                <div className="healing-step-header">
                  <span className="healing-step-tag">{step.stepTag}</span>
                  {step.duration && (
                    <span className="healing-step-duration">{step.duration}</span>
                  )}
                </div>

                <h3 className="healing-step-title">{step.title}</h3>
                <p className="healing-step-desc">{step.desc}</p>

                {/* Highlights Checklist */}
                {step.highlights && step.highlights.length > 0 && (
                  <ul className="healing-step-highlights">
                    {step.highlights.map((highlight, hIndex) => (
                      <li key={hIndex} className="healing-highlight-item">
                        <FaCheckCircle className="healing-check-icon" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Outcome Callout */}
                {step.outcome && (
                  <div className="healing-step-outcome">
                    <strong>Goal:</strong> {step.outcome}
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Conversion & Trust Banner */}
        <div className="healing-timeline-cta-box text-center">
          <div className="row align-items-center g-3">
            <div className="col-lg-8 text-lg-start text-center">
              <h4 className="fw-bold mb-1 text-dark">
                Ready to take your first step towards permanent relief?
              </h4>
              <p className="text-muted mb-0 small">
                Consult with Dr. Kapil Singh at Kanishk Homeopathy and get your personalized {resolvedCondition.toLowerCase()} healing roadmap.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end text-center">
              <Link
                to="/"
                state={{ scrollTo: "appointment-form" }}
                onClick={scrollToForm}
                className="healing-cta-btn"
              >
                <span>Book Deep Consultation</span>
                <FaArrowRight className="ms-1" />
              </Link>
            </div>
          </div>

          <hr className="my-3 opacity-25" />

          {/* Trust Highlights */}
          <div className="healing-trust-badges">
            <div className="healing-trust-item">
              <FaShieldAlt className="text-success" />
              <span>100% Safe &amp; Natural</span>
            </div>
            <div className="healing-trust-item">
              <FaAward className="text-success" />
              <span>15+ Years Clinical Expertise</span>
            </div>
            <div className="healing-trust-item">
              <FaCheckCircle className="text-success" />
              <span>5,000+ Relieved Patients</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
