import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";

export function LumbarSpondylosisPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.kanishkhomeopathy.com/" },
      { "@type": "ListItem", "position": 2, "name": "Treatments", "item": "https://www.kanishkhomeopathy.com/treatment/" },
      { "@type": "ListItem", "position": 3, "name": "Lumbar Spondylosis Treatment", "item": "https://www.kanishkhomeopathy.com/treatment/lumbar-spondylosis" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "What is lumbar spondylosis?", "acceptedAnswer": { "@type": "Answer", "text": "Lumbar spondylosis is a degenerative condition of the lower spine caused by wear and tear in the vertebrae and discs. It can lead to pain, stiffness, and reduced flexibility." } },
      { "@type": "Question", "name": "What are the main causes of lumbar spondylosis?", "acceptedAnswer": { "@type": "Answer", "text": "Common causes include age-related degeneration, poor posture, obesity, lack of exercise, previous injury, and repetitive strain from daily work or lifting." } },
      { "@type": "Question", "name": "Can homeopathy help with chronic back pain?", "acceptedAnswer": { "@type": "Answer", "text": "Homeopathic treatment is often used to support pain relief, stiffness, and overall well-being by matching the remedy to the person's symptom pattern and constitution." } },
      { "@type": "Question", "name": "When should back pain be checked urgently?", "acceptedAnswer": { "@type": "Answer", "text": "Urgent evaluation is needed if back pain comes with numbness, weakness, bladder or bowel problems, fever, or severe pain after an injury." } },
      { "@type": "Question", "name": "Does exercise help lumbar spondylosis?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Gentle stretching, posture correction, and strengthening exercises often help reduce stiffness and support spinal movement when done correctly." } }
    ]
  };

  const patientFaqs = [
    {
      q: "Why does lumbar spondylosis pain become worse with sitting?",
      a: "Long sitting can increase pressure on the lower spine and tighten supporting muscles, which makes pain and stiffness feel worse."
    },
    {
      q: "Why does homeopathy work for lumbar spondylosis?",
      a: "Homeopathy is used to match the person's pain pattern, stiffness, nerve symptoms, and overall constitution. The aim is to support longer-term comfort and reduce repeated flare-ups."
    },
    {
      q: "Can posture changes really help?",
      a: "Yes. Better posture, frequent movement breaks, and core strengthening can reduce strain on the lower back and support treatment."
    },
    {
      q: "When should I consider further testing?",
      a: "If pain keeps spreading, numbness appears, or daily activity becomes difficult, a doctor may advise imaging or other tests to assess the spine more closely."
    }
  ];

  return (
    <>
      <SEO
        title="Lumbar Spondylosis Causes, Symptoms & Natural Treatment | Kanishk Homeopathy"
        description="Natural lumbar spondylosis treatment for lower back pain, stiffness, posture strain, and recurring discomfort with personalized homeopathic care."
        keywords="Lumbar Spondylosis Treatment, Lower Back Pain, Spine Degeneration, Spondylosis Homeopathy, Chronic Back Pain, Natural Spine Care"
        canonical="https://www.kanishkhomeopathy.com/treatment/lumbar-spondylosis"
        jsonLd={breadcrumb}
      />

      <div className="bg-light text-dark">
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">Lumbar Spondylosis</h1>
            <p className="fs-5 text-muted">Understand Lumbar Spondylosis, its symptoms, causes, diagnosis, and effective natural treatment options for chronic lower back pain and stiffness.</p>
          </div>
        </section>

        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Lumbar Spondylosis?</h2>
            <p className="fs-5 text-muted">
              Lumbar Spondylosis is a degenerative condition of the lower spine caused by age-related wear and tear of the vertebrae and intervertebral discs. It commonly leads to chronic lower back pain, stiffness, and restricted movement. In advanced cases, it may compress spinal nerves, causing pain to radiate to the legs.
            </p>
            <p className="fs-5 text-muted">
              The condition often develops slowly. Many people first notice stiffness after waking up, pain after long sitting, or discomfort while bending. Because it may continue for months or years, the goal of treatment is to reduce pain, improve mobility, and help the person stay active safely.
            </p>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>
            <div className="row g-4">
              {["Chronic lower back pain", "Morning stiffness in the back", "Pain radiating to hips or legs", "Difficulty bending or twisting", "Muscle spasms in lower back", "Numbness or tingling in legs", "Reduced spinal flexibility", "Pain worsens with prolonged standing or sitting"].map((symptom, index) => (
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
            <h2 className="fw-bold mb-3">Causes of Lumbar Spondylosis</h2>
            <p className="fs-5 text-muted">Lumbar Spondylosis develops due to multiple contributing factors, including:</p>
            <ul className="fs-5 text-muted">
              <li>Age-related degeneration of spinal discs</li>
              <li>Poor posture or prolonged sitting</li>
              <li>Obesity or excess body weight</li>
              <li>Lack of physical activity</li>
              <li>Previous spinal injury</li>
              <li>Repetitive strain or heavy lifting</li>
              <li>Genetic predisposition</li>
            </ul>
            <p className="fs-5 text-muted">
              Many people develop back pain because daily habits slowly overload the lower spine. Sitting for long hours, weak core muscles, heavy lifting, and excess body weight can all make the discs and joints work harder. If the irritation continues, stiffness and nerve pain may become more frequent.
            </p>
          </div>
        </section>

        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Diagnosed?</h2>
            <div className="row g-4">
              {[{ title: "Physical Examination", desc: "Assessment of spinal mobility, pain points, and nerve involvement." }, { title: "Medical History Review", desc: "Understanding lifestyle, posture habits, and pain duration." }, { title: "X-ray Imaging", desc: "Detects disc space narrowing and bone spurs." }, { title: "MRI or CT Scan", desc: "Evaluates nerve compression and disc degeneration." }].map((item, index) => (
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
              <li>Maintaining correct posture while sitting and standing.</li>
              <li>Regular stretching and strengthening exercises.</li>
              <li>Weight management to reduce spinal load.</li>
              <li>Heat therapy to relieve stiffness and pain.</li>
              <li>Homeopathic treatment for long-term pain relief.</li>
              <li>Stress management and adequate rest.</li>
              <li>Avoiding heavy lifting and sudden movements.</li>
            </ul>
            <p className="fs-5 text-muted">
              Why homeopathy works in lumbar spondylosis is that it considers the person's pain pattern, stiffness, and associated symptoms as a whole. It can be useful when the aim is to manage recurring discomfort and support daily functioning alongside posture care and exercise.
            </p>
          </div>
        </section>

        <RelatedTreatmentsWidget currentId="lumbar-spondylosis" />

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
            <h2 className="fw-bold mb-2">Suffering from Chronic Back Pain?</h2>
            <p className="fs-5 mb-3">Get personalized, gentle, and effective treatment for Lumbar Spondylosis.</p>
            <Link className="btn btn-dark btn-lg px-4" to="/" state={{ scrollTo: "appointment-form" }}>
              Book a Consultation
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
