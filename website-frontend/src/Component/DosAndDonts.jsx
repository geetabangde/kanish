// src/Component/DosAndDonts.jsx
import React from 'react';
import { FaCheckCircle, FaTimesCircle, FaLeaf, FaLightbulb } from 'react-icons/fa';
import { treatmentDosAndDontsData } from './treatmentDosAndDontsData';

/**
 * DosAndDonts - Reusable component rendering a dedicated "Do's and Don'ts" box
 * at the bottom of each treatment page detailing recommended diet and lifestyle changes.
 *
 * @param {string} disease - Condition key (e.g., 'acne-rosacea', 'asthma', 'vitiligo')
 * @param {string} [title] - Optional override for condition title
 * @param {Array} [customDos] - Optional custom array of Do items [{title, detail}]
 * @param {Array} [customDonts] - Optional custom array of Don't items [{title, detail}]
 * @param {string} [customTip] - Optional custom doctor's tip
 */
export default function DosAndDonts({
  disease,
  title,
  customDos,
  customDonts,
  customTip
}) {
  const fallbackData = {
    condition: title || "Healthy Recovery",
    subtitle: "Recommended diet and lifestyle adjustments to support constitutional homeopathic healing and avoid flare-ups.",
    dos: [
      {
        title: "Maintain Proper Daily Hydration",
        detail: "Drink 2.5 to 3 liters of fresh, clean water daily to flush metabolic toxins and support cellular healing."
      },
      {
        title: "Eat Fresh, Balanced Whole Foods",
        detail: "Incorporate seasonal fruits, green vegetables, whole grains, and lean nutrients into your daily meals."
      },
      {
        title: "Ensure Regular Physical Activity",
        detail: "Engage in 30 minutes of moderate daily exercise or brisk walking to stimulate circulation and metabolism."
      },
      {
        title: "Prioritize 7-8 Hours of Sound Sleep",
        detail: "Maintain regular sleep-wake cycles to support immune regeneration and nervous system restoration."
      }
    ],
    donts: [
      {
        title: "Avoid Excessive Refined Sugars & Junk Foods",
        detail: "Eliminate sugary sodas, deep-fried snacks, and ultra-processed foods that trigger systemic inflammation."
      },
      {
        title: "Avoid Smoking & Heavy Alcohol Intake",
        detail: "Refrain from tobacco and alcohol, which weaken immune responses and impair tissue oxygenation."
      },
      {
        title: "Avoid Chronic Stress & Irregular Routines",
        detail: "Avoid erratic meal timings, prolonged late nights, and unmanaged chronic psychological tension."
      },
      {
        title: "Do Not Self-Medicate with Strong Suppressive Drugs",
        detail: "Avoid unguided over-the-counter painkillers or suppressive ointments without consulting your physician."
      }
    ],
    tip: "Constitutional homeopathy treats the whole individual. Combining prescribed remedies with positive dietary and lifestyle habits accelerates sustainable recovery."
  };

  const data = treatmentDosAndDontsData[disease] || fallbackData;
  const conditionName = title || data.condition;
  const dosList = customDos || data.dos || [];
  const dontsList = customDonts || data.donts || [];
  const tipText = customTip || data.tip || fallbackData.tip;

  return (
    <section className="py-5 bg-white border-top border-bottom" id="dos-and-donts">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-5">
          <span
            className="badge rounded-pill px-3 py-2 fw-semibold mb-2 d-inline-flex align-items-center"
            style={{
              backgroundColor: '#e8f5e9',
              color: '#2e7d32',
              border: '1px solid #c8e6c9',
              fontSize: '0.85rem',
              letterSpacing: '0.5px'
            }}
          >
            <FaLeaf className="me-2" style={{ color: '#2e7d32' }} />
            DIET &amp; LIFESTYLE GUIDELINES
          </span>
          <h2 className="fw-bold text-dark mb-2">
            Do&apos;s and Don&apos;ts for {conditionName}
          </h2>
          <p className="text-muted fs-6 mb-0 col-lg-8 mx-auto">
            {data.subtitle}
          </p>
        </div>

        {/* 2-Column Responsive Comparison Grid */}
        <div className="row g-4 justify-content-center">
          {/* DO'S COLUMN */}
          <div className="col-lg-6">
            <div
              className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden"
              style={{
                border: '1px solid rgba(25, 135, 84, 0.25)',
                boxShadow: '0 4px 18px rgba(25, 135, 84, 0.08)'
              }}
            >
              {/* Header Banner */}
              <div
                className="p-3 px-4 d-flex align-items-center justify-content-between border-bottom"
                style={{
                  backgroundColor: '#f0fdf4',
                  borderColor: 'rgba(25, 135, 84, 0.15)'
                }}
              >
                <div className="d-flex align-items-center">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                    style={{
                      width: '38px',
                      height: '38px',
                      backgroundColor: '#198754',
                      color: '#ffffff'
                    }}
                  >
                    <FaCheckCircle className="fs-5" />
                  </div>
                  <div>
                    <h4 className="fw-bold text-success mb-0 fs-5">
                      Recommended Do&apos;s
                    </h4>
                    <span className="small text-muted">
                      Beneficial Diet &amp; Daily Habits
                    </span>
                  </div>
                </div>
                <span
                  className="badge rounded-pill px-3 py-1"
                  style={{
                    backgroundColor: '#dcfce7',
                    color: '#166534',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}
                >
                  RECOMMENDED
                </span>
              </div>

              {/* Do's List */}
              <div className="card-body p-4">
                <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
                  {dosList.map((item, idx) => (
                    <li
                      key={idx}
                      className="d-flex align-items-start p-2 rounded-3"
                      style={{ backgroundColor: '#fafdfa' }}
                    >
                      <FaCheckCircle
                        className="text-success mt-1 me-3 flex-shrink-0 fs-5"
                      />
                      <div>
                        <strong className="text-dark d-block mb-1 fs-6">
                          {item.title}
                        </strong>
                        <p className="text-muted small mb-0 lh-base">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* DON'TS COLUMN */}
          <div className="col-lg-6">
            <div
              className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden"
              style={{
                border: '1px solid rgba(220, 53, 69, 0.25)',
                boxShadow: '0 4px 18px rgba(220, 53, 69, 0.08)'
              }}
            >
              {/* Header Banner */}
              <div
                className="p-3 px-4 d-flex align-items-center justify-content-between border-bottom"
                style={{
                  backgroundColor: '#fef2f2',
                  borderColor: 'rgba(220, 53, 69, 0.15)'
                }}
              >
                <div className="d-flex align-items-center">
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0"
                    style={{
                      width: '38px',
                      height: '38px',
                      backgroundColor: '#dc3545',
                      color: '#ffffff'
                    }}
                  >
                    <FaTimesCircle className="fs-5" />
                  </div>
                  <div>
                    <h4 className="fw-bold text-danger mb-0 fs-5">
                      Things to Avoid (Don&apos;ts)
                    </h4>
                    <span className="small text-muted">
                      Trigger Foods &amp; Harmful Routines
                    </span>
                  </div>
                </div>
                <span
                  className="badge rounded-pill px-3 py-1"
                  style={{
                    backgroundColor: '#fee2e2',
                    color: '#991b1b',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}
                >
                  AVOID / RESTRICT
                </span>
              </div>

              {/* Don'ts List */}
              <div className="card-body p-4">
                <ul className="list-unstyled mb-0 d-flex flex-column gap-3">
                  {dontsList.map((item, idx) => (
                    <li
                      key={idx}
                      className="d-flex align-items-start p-2 rounded-3"
                      style={{ backgroundColor: '#fffafa' }}
                    >
                      <FaTimesCircle
                        className="text-danger mt-1 me-3 flex-shrink-0 fs-5"
                      />
                      <div>
                        <strong className="text-dark d-block mb-1 fs-6">
                          {item.title}
                        </strong>
                        <p className="text-muted small mb-0 lh-base">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Doctor's Clinical Tip Bar */}
        <div
          className="mt-4 p-3 px-4 rounded-4 d-flex align-items-center border"
          style={{
            backgroundColor: '#f8f9fa',
            borderColor: '#e9ecef'
          }}
        >
          <div
            className="rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0"
            style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#fff3cd',
              color: '#856404'
            }}
          >
            <FaLightbulb className="fs-5 text-warning" />
          </div>
          <div>
            <span className="fw-bold text-dark me-2">Doctor&apos;s Clinical Tip:</span>
            <span className="text-muted small lh-base">
              {tipText}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
