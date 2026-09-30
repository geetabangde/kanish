import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";

export function ObesityWeightManagementPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.kanishkhomeopathy.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Treatments",
        "item": "https://www.kanishkhomeopathy.com/treatment/"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Obesity & Weight Management",
        "item": "https://www.kanishkhomeopathy.com/treatment/obesity-weight-management/"
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How does homeopathy help in weight loss and obesity management?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy treats obesity by targeting the underlying root cause rather than acting as a temporary appetite suppressant. It stimulates sluggish metabolism, corrects hormonal imbalances such as thyroid disorders or PCOS, improves digestion and nutrient assimilation, and helps curb emotional food cravings for healthy, sustainable weight control."
        }
      },
      {
        "@type": "Question",
        "name": "What is BMI and what are the healthy ranges for adults?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Body Mass Index (BMI) is a clinical metric calculated from height and weight (kg/m²). For Asian populations, a BMI between 18.5 and 22.9 is considered normal, 23 to 24.9 is classified as overweight, and 25 or above indicates obesity. BMI helps identify metabolic health risks and guide personalized lifestyle and treatment plans."
        }
      },
      {
        "@type": "Question",
        "name": "Can homeopathy help if weight gain is caused by PCOS or Thyroid problems?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Conditions like hypothyroidism and Polycystic Ovary Syndrome (PCOS) slow basal metabolism and cause fluid retention. Homeopathic constitutional treatment works by restoring endocrine balance and improving insulin sensitivity, allowing the body to burn fat more effectively."
        }
      },
      {
        "@type": "Question",
        "name": "Are homeopathic medicines for weight loss safe without side effects?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathic remedies are natural, gentle, and non-addictive. They do not contain stimulants, caffeine, or harsh laxatives, ensuring there are no palpitations, digestive distress, or rebound weight gain."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need to follow a strict starvation diet while taking homeopathy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Homeopathy discourages crash dieting, which damages muscle mass and slows down metabolism. Instead, constitutional remedies are combined with balanced nutrition, hydration, regular physical activity, and adequate sleep for gradual, lasting results."
        }
      },
      {
        "@type": "Question",
        "name": "How long does homeopathic weight management treatment take?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Because homeopathy addresses deep-seated metabolic, hormonal, and digestive factors, progress is steady and sustainable. Patients typically notice improved energy, better digestion, reduced bloating, and gradual inch loss within 6 to 8 weeks, with lasting transformation over several months."
        }
      }
    ]
  };

  const patientFaqs = [
    {
      q: "How does homeopathy help in weight loss and obesity management?",
      a: "Homeopathy treats obesity by targeting the underlying root cause rather than acting as a temporary appetite suppressant. It stimulates sluggish metabolism, corrects hormonal imbalances such as thyroid disorders or PCOS, improves digestion and nutrient assimilation, and helps curb emotional food cravings for healthy, sustainable weight control."
    },
    {
      q: "What is BMI and what are the healthy ranges for adults?",
      a: "Body Mass Index (BMI) is a clinical metric calculated from height and weight (kg/m²). For Asian populations, a BMI between 18.5 and 22.9 is considered normal, 23 to 24.9 is classified as overweight, and 25 or above indicates obesity. BMI helps identify metabolic health risks and guide personalized lifestyle and treatment plans."
    },
    {
      q: "Can homeopathy help if weight gain is caused by PCOS or Thyroid problems?",
      a: "Yes. Conditions like hypothyroidism and Polycystic Ovary Syndrome (PCOS) slow basal metabolism and cause fluid retention. Homeopathic constitutional treatment works by restoring endocrine balance and improving insulin sensitivity, allowing the body to burn fat more effectively."
    },
    {
      q: "Are homeopathic medicines for weight loss safe without side effects?",
      a: "Homeopathic remedies are natural, gentle, and non-addictive. They do not contain stimulants, caffeine, or harsh laxatives, ensuring there are no palpitations, digestive distress, or rebound weight gain."
    },
    {
      q: "Do I need to follow a strict starvation diet while taking homeopathy?",
      a: "No. Homeopathy discourages crash dieting, which damages muscle mass and slows down metabolism. Instead, constitutional remedies are combined with balanced nutrition, hydration, regular physical activity, and adequate sleep for gradual, lasting results."
    },
    {
      q: "How long does homeopathic weight management treatment take?",
      a: "Because homeopathy addresses deep-seated metabolic, hormonal, and digestive factors, progress is steady and sustainable. Patients typically notice improved energy, better digestion, reduced bloating, and gradual inch loss within 6 to 8 weeks, with lasting transformation over several months."
    }
  ];

  return (
    <>
      <SEO
        title="Homeopathy for Weight Loss | Obesity & Weight Management Greater Noida"
        description="Treat the root cause of obesity with personalized homeopathy in Greater Noida West. Safe, natural weight management addressing sluggish metabolism, thyroid, and PCOS with BMI evaluation."
        keywords="Obesity and Weight Management, Homeopathy for Weight Loss, Natural Weight Loss Greater Noida, Treat Root Cause of Obesity, BMI Weight Loss Clinic, Homeopathic Medicine for Obesity"
        canonical="https://www.kanishkhomeopathy.com/treatment/obesity-weight-management/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">
        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">
              Homeopathy for Weight Loss: Treat the Root Cause of Obesity
            </h1>
            <p className="fs-5 text-muted">
              Learn about obesity, BMI categories, causes, diagnosis, and effective natural homeopathic
              treatment options to restore metabolism and achieve long-term weight management.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Obesity & Weight Management?</h2>
            <p className="fs-5 text-muted">
              Obesity is a chronic metabolic condition marked by an excessive accumulation of body fat that
              increases the risk of serious health complications, including diabetes, hypertension, joint pain,
              and cardiovascular disorders. It is not merely a cosmetic concern or simply a consequence of
              overeating; obesity develops when cellular energy balance, hormonal signaling, emotional health,
              and metabolic rate become misaligned.
            </p>
            <p className="fs-5 text-muted">
              In clinical evaluation, <strong>Body Mass Index (BMI)</strong> is used as an essential baseline metric,
              calculated as body weight in kilograms divided by the square of height in meters (kg/m²). According
              to World Health Organization criteria for Asian populations, a BMI under 18.5 indicates underweight,
              18.5 to 22.9 represents a healthy weight, 23.0 to 24.9 indicates overweight, and 25.0 or above signifies
              obesity (Class I from 25.0 to 29.9, and Class II severe obesity at 30.0 and above). In addition to BMI,
              abdominal visceral fat and waist circumference provide critical indicators of cardiovascular risk.
            </p>
            <p className="fs-5 text-muted">
              Many people struggle with repeated cycles of weight loss followed by rebound gain because conventional
              crash diets starve the body, leading to muscle loss and further slowing down the basal metabolic rate.
              At Kanishk Homeopathy, as part of our holistic care for{" "}
              <Link to="/treatment/lifestyle-disorders-diabetes-hypertension/">Lifestyle Disorders</Link>, we focus on
              identifying the root causes—such as thyroid sluggishness, hormonal imbalances, poor digestion, or chronic
              stress—so that weight management becomes natural, healthy, and permanent. You can learn more about our
              clinical philosophy on our <Link to="/about">About Us</Link> page.
            </p>
          </div>
        </section>

        {/* COMMON SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Excess abdominal and body fat",
                "Persistent fatigue and low stamina",
                "Shortness of breath on mild exertion",
                "Joint and lower back stiffness",
                "Frequent cravings for sweets or carbs",
                "Digestive bloating and slow bowel movements",
                "Heavy snoring and disturbed sleep",
                "Excessive sweating and heat sensitivity"
              ].map((symptom, index) => (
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

        {/* CAUSES SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Causes of Obesity & Weight Gain</h2>
            <p className="fs-5 text-muted">
              Obesity develops over time due to an interplay of hormonal, metabolic, genetic, and lifestyle factors, including:
            </p>

            <ul className="fs-5 text-muted">
              <li>Sluggish basal metabolic rate (slow calorie burning)</li>
              <li>Hormonal imbalances such as <Link to="/treatment/thyroid-disorder-homeopathy/">Hypothyroidism</Link> or <Link to="/treatment/pcos-treatment-homeopathy/">PCOS/PCOD</Link></li>
              <li>Insulin resistance and fluctuating blood sugar levels</li>
              <li>Chronic stress, high cortisol, and emotional eating</li>
              <li>Sedentary routine and lack of physical activity</li>
              <li>Unhealthy diet high in refined sugars and ultra-processed foods</li>
              <li>Lack of restorative sleep disrupting hunger hormones (ghrelin and leptin)</li>
              <li>Genetic predisposition and familial metabolic tendencies</li>
            </ul>
            <p className="fs-5 text-muted">
              When weight gain persists despite reduced eating, the primary obstacle is often an underlying hormonal or
              metabolic disturbance. For example, low thyroid activity reduces cellular energy burning, while PCOS drives
              insulin resistance that stores glucose as fat around the abdomen. Addressing these internal triggers is
              essential to break the cycle of weight resistance.
            </p>
            <p className="fs-5 text-muted">
              Excess body weight also places chronic mechanical strain on the skeleton, frequently contributing to
              conditions like <Link to="/treatment/joint-pain-arthritis-homeopathy/">Joint Pain & Arthritis</Link> and{" "}
              <Link to="/treatment/sciatica-pain-relief-greater-noida">Sciatica Nerve Pain</Link>. Treating obesity early
              protects joint longevity and enhances overall mobility.
            </p>
          </div>
        </section>

        {/* HOW IS IT DIAGNOSED */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>

            <div className="row g-4">
              {[
                {
                  title: "BMI & Body Composition",
                  desc: "Calculating Body Mass Index and assessing waist circumference and body fat distribution."
                },
                {
                  title: "Medical & Case History",
                  desc: "Reviewing weight history, dietary patterns, sleep quality, stress levels, and family health."
                },
                {
                  title: "Hormonal & Blood Profile",
                  desc: "Checking thyroid hormones (TSH, T3, T4), fasting blood glucose, HbA1c, and lipid panels."
                },
                {
                  title: "Metabolic Assessment",
                  desc: "Evaluating digestive efficiency, sluggish liver indicators, water retention, and thermal responses."
                }
              ].map((item, index) => (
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

        {/* MANAGEMENT & TREATMENT */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>

            <ul className="fs-5 text-muted">
              <li>Adopting a nutritious diet centered on whole foods, fiber, and adequate protein.</li>
              <li>Daily physical movement such as brisk walking and gentle strength training.</li>
              <li>Proper hydration to support metabolic waste clearance.</li>
              <li>Managing emotional stress and prioritizing 7 to 8 hours of restorative sleep.</li>
              <li>Avoiding crash diets, meal skipping, and synthetic appetite pills.</li>
              <li>Individualized homeopathic treatment to stimulate sluggish metabolism naturally.</li>
              <li>Regular monitoring of weight, inch loss, and metabolic blood markers.</li>
            </ul>

            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Obesity & Weight Management</h3>
            <p className="fs-5 text-muted">
              Homeopathy approaches weight management holistically by addressing the individual rather than simply prescribing
              generic fat burners. During case analysis, the doctor examines your thermal tolerance, digestive habits,
              emotional stressors, cravings, and hormonal background to select a constitutional remedy that matches your unique
              constitution.
            </p>
            <p className="fs-5 text-muted">
              Well-established constitutional remedies—such as <em>Calcarea Carbonica</em> (for sluggish metabolism and excess
              abdominal fat), <em>Lycopodium</em> (for digestive bloating and slow liver function), <em>Natrum Muriaticum</em> (for
              stress-induced fluid retention), and <em>Phytolacca Berry</em> (for assisting natural fat metabolism)—work to gently
              rekindle the body's internal vitality. This enables the body to process nutrients efficiently, curb abnormal cravings,
              and maintain sustainable weight loss without chemical side effects.
            </p>
            <p className="fs-5 text-muted">
              Patient FAQs frequently center on whether weight loss with homeopathy is permanent and whether special diets are
              required. Because homeopathy corrects the underlying metabolic balance, the results are sustainable when paired with
              mindful daily nutrition and active routines.
            </p>
          </div>
        </section>

        <RelatedTreatmentsWidget currentId="obesity-weight-management" />

        <Appoinmentform />

        {/* PATIENT FAQS */}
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

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Struggling with Stubborn Weight Gain?</h2>
            <p className="fs-5 mb-3">
              Take control of your health with personalized and natural homeopathic weight management.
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

export default ObesityWeightManagementPage;
