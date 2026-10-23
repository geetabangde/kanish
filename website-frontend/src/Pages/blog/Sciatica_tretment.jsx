import React from "react";
import { Link } from "react-router-dom";
import bloghero from "../../assets/img/blog/details/heroblog2.webp";
import SEO from "../../Component/SEO";
import BlogMidArticleCTA from '../../Component/BlogMidArticleCTA';

export const Sciatica_Blog_One = () => {
  return (
    <>
      <SEO
        title="Sciatica Pain Causes, Symptoms & Homeopathic Treatment"
        description="Understand sciatica nerve pain, sharp radiating leg cramps, root causes, and safe homeopathic treatment for lasting pain relief with Dr. Kapil Singh."
        keywords="Sciatica Treatment, Sciatica, Sciatica pain, Sciatica treatment, sciatica pain treatment, Sciatica symptoms, Sciatic Nerve Pain, Homeopathy for Sciatica, Back Pain Treatment"
        canonical="https://www.kanishkhomeopathy.com/news/sciatica"
      />

      <section class="blog-details spad">
        <div class="container">

          <div
            class="blog__details__hero set-bg"
            style={{ backgroundImage: `url(${bloghero})` }}
          >
            <div class="row justify-content-center">
              <div class="col-lg-7 text-center">
                <div class="blog__hero__text">
                  <h1>Sciatica: Causes, Symptoms & Natural Relief</h1>
                  <ul>
                    <li>Dr. Kapil Singh</li>
                    <li>Fab 05, 2026</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div class="row justify-content-center">
            <div class="col-lg-8">
              <div class="blog__details__text">

                <div class="blog__details__text__item">
                  <h2>What is Sciatica?</h2>
                  <p>
                    Sciatica is nerve pain caused by irritation or compression of the sciatic nerve,
                    which runs from the lower back through the hips and down each leg.
                    It is often linked with spinal conditions like{" "}
                    <Link to="/treatment/cervical-spondylosis-neck-pain/">Cervical Spondylosis</Link>.
                  </p>
                </div>

                <div class="blog__details__text__item">
                  <h2>Main Causes of Sciatica</h2>
                  <p>
                    Common causes include slipped disc, spinal degeneration,
                    prolonged sitting, poor posture, and muscle tightness.
                    Digestive inflammation such as{" "}
                    <Link to="/treatment/ibs-irritable-bowel-syndrome-cure/">IBS</Link> may indirectly worsen nerve sensitivity.
                  </p>
                </div>

                <div class="blog__details__text__item">
                  <h2>Common Symptoms</h2>
                  <p>
                    Symptoms include sharp or burning pain in the lower back,
                    radiating pain in legs, numbness, tingling sensation,
                    and weakness while walking or standing.
                  </p>
                </div>

                <div class="blog__details__text__item">
                  <h2>Sciatica vs General Back Pain</h2>
                  <p>
                    Unlike normal back pain, sciatica follows a nerve path
                    and usually affects only one side of the body,
                    often extending below the knee.
                  </p>
                </div>

                
                <BlogMidArticleCTA topic="Sciatica Nerve Relief" />

                <div class="blog__details__text__item">
                  <h2>Role of Homeopathy in Sciatica</h2>
                  <p>
                    Homeopathy treats the root cause of nerve inflammation
                    without suppressing symptoms.
                    Remedies are selected based on pain pattern, posture sensitivity,
                    and overall constitution.
                    Learn more on our{" "}
                    <Link to="/treatment/sciatica-pain-relief-greater-noida">Sciatica Treatment</Link> page.
                  </p>
                </div>

                <div class="blog__details__text__item">
                  <h2>Posture & Daily Habits</h2>
                  <p>
                    Avoid prolonged sitting, incorrect sleeping posture,
                    and sudden bending movements.
                    Gentle stretching and ergonomic seating play a major role in recovery.
                  </p>
                </div>

                <div class="blog__details__text__item">
                  <h2>Exercise & Movement</h2>
                  <p>
                    Mild stretching, walking, and guided physiotherapy
                    help reduce nerve compression and improve mobility.
                    Sudden heavy workouts should be avoided.
                  </p>
                </div>

                <div class="blog__details__text__item">
                  <h2>Diet & Nerve Health</h2>
                  <p>
                    Anti-inflammatory foods, adequate hydration,
                    and avoiding processed foods support nerve healing
                    and reduce chronic pain episodes.
                  </p>
                </div>

                <div class="blog__details__text__item">
                  <h2>Long-Term Management</h2>
                  <p>
                    With personalized homeopathic treatment,
                    lifestyle correction, and posture care,
                    sciatica can be managed effectively without long-term painkillers.
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
};
