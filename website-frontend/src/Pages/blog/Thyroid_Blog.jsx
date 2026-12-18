import React from "react";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO";
import bloghero from "../../assets/img/blog/homeopathy_care_27_sep.jpg";
import BlogMidArticleCTA from "../../Component/BlogMidArticleCTA";

const linkStyle = { color: "#258D78", fontWeight: 600 };

export const Thyroid_Blog = () => {
  const articleSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Thyroid Disorders: Hypothyroidism & Hyperthyroidism Symptoms, Tests and Homeopathic Support",
      "image": [`https://kanishkhomeopathy.com${bloghero}`],
      "datePublished": "2026-12-18T08:00:00+05:30",
      "dateModified": "2026-12-18T08:00:00+05:30",
      "author": {
        "@type": "Person",
        "name": "Dr. Kapil Singh",
        "jobTitle": "Homeopathic Doctor"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Kanishk Homeopathy",
        "logo": {
          "@type": "ImageObject",
          "url": "https://kanishkhomeopathy.com/favicon.png"
        }
      },
      "description": "Tired, gaining weight and feeling cold all the time? Learn the symptoms of hypothyroidism and hyperthyroidism, which tests to ask for, how conventional treatment works, and where homeopathy can offer supportive care."
    }
  ];

  return (
    <>
      <SEO
        title="Thyroid Disorders: Hypothyroidism & Hyperthyroidism Symptoms and Homeopathic Support | Kanishk Homeopathy"
        description="Fatigue, weight change, hair fall or mood swings? Understand thyroid symptoms, the right tests, conventional treatment and how homeopathy can support your care."
        keywords="thyroid symptoms, hypothyroidism homeopathy, hyperthyroidism symptoms, thyroid homeopathic treatment, TSH high causes, thyroid treatment Greater Noida"
        canonical="https://kanishkhomeopathy.com/news/thyroid-disorders-homeopathy"
        jsonLd={articleSchema}
      />

      <section className="blog-details spad">
        <div className="container">
          <div
            className="blog__details__hero set-bg"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url(${bloghero})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="row d-flex justify-content-center">
              <div className="col-lg-8 text-center">
                <div className="blog__hero__text">
                  <h1>Thyroid Disorders: Hypothyroidism & Hyperthyroidism Symptoms, Tests and Homeopathic Support</h1>
                  <ul>
                    <li>Dr. Kapil Singh</li>
                    <li>Dec 18, 2026</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="row d-flex justify-content-center">
            <div className="col-lg-8">
              <div className="blog__details__text">
                <div className="blog__details__text__item">
                  <p>
                    Constant tiredness, weight that will not budge, hair on the pillow, feeling cold when everyone else is comfortable — these everyday complaints are often brushed off as "stress" or "age." Sometimes, however, the cause is a small butterfly-shaped gland at the base of the neck: the thyroid.
                  </p>
                  <p>
                    Thyroid disorders are common in India, particularly among women, and they are easy to miss because the symptoms creep up slowly. This guide explains what the thyroid does, the warning signs of an underactive and an overactive gland, the tests that matter, how conventional treatment works, and where homeopathy can play a supportive role.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>What Does the Thyroid Do?</h2>
                  <p>
                    The thyroid produces hormones (T3 and T4) that set the pace of your metabolism — how fast you burn energy, how warm you feel, how quickly your heart beats and how your digestion, skin, hair, periods and mood function. The pituitary gland controls the thyroid through <b>TSH (thyroid-stimulating hormone)</b>. When thyroid hormones fall, TSH rises; when they run high, TSH falls.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Underactive Thyroid (Hypothyroidism): Signs to Notice</h2>
                  <p>
                    • Persistent tiredness and sluggishness, even after a full night's sleep.<br />
                    • Weight gain or difficulty losing weight.<br />
                    • Feeling cold, especially hands and feet.<br />
                    • Constipation, dry skin, brittle nails and hair fall. See our guide on <Link to="/news/hair-fall-treatment" style={linkStyle}>hair fall</Link>.<br />
                    • Puffy face, hoarse voice, muscle aches or joint stiffness.<br />
                    • Low mood, poor concentration and "brain fog".<br />
                    • Heavy or irregular periods and difficulty conceiving.
                  </p>
                  <p>
                    The most common cause is an autoimmune condition called <b>Hashimoto's thyroiditis</b>, in which the immune system gradually damages the gland. Iodine deficiency, previous thyroid surgery or radioiodine treatment, and certain medicines are other causes.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Overactive Thyroid (Hyperthyroidism): Signs to Notice</h2>
                  <p>
                    • Unexplained weight loss despite a good appetite.<br />
                    • Fast or irregular heartbeat and palpitations.<br />
                    • Feeling hot, sweating, and heat intolerance.<br />
                    • Anxiety, irritability, trembling hands and trouble sleeping.<br />
                    • Frequent bowel movements and muscle weakness.<br />
                    • Eye changes such as bulging or irritation in Graves' disease.
                  </p>
                </div>

                <BlogMidArticleCTA topic="Thyroid Disorders" />

                <div className="blog__details__text__item">
                  <h2>When to See a Doctor Urgently</h2>
                  <p>
                    Seek prompt medical attention for a rapidly growing or hard neck lump, difficulty swallowing or breathing, persistent hoarseness, or a very fast heartbeat. <b>Go to a hospital immediately</b> if an overactive thyroid is accompanied by high fever, chest pain, severe palpitations, confusion or fainting.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Tests That Matter</h2>
                  <p>
                    • <b>TSH:</b> The main screening test.<br />
                    • <b>Free T4 and Free T3:</b> Confirm and grade the problem.<br />
                    • <b>Anti-TPO antibodies:</b> Help identify autoimmune thyroid disease.<br />
                    • <b>Neck ultrasound:</b> Advised for a lump, enlarged gland (goitre) or nodules.
                  </p>
                  <p>
                    <i>Good to know:</i> Biotin (vitamin B7, common in hair and skin supplements) can distort thyroid blood-test results. Tell your doctor and lab if you take it, and follow their advice about pausing it before testing. Some studies also suggest TSH may run a little higher in colder months, so do not skip scheduled follow-ups in winter.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Conventional Treatment</h2>
                  <p>
                    • <b>Hypothyroidism:</b> Treated with levothyroxine, a replacement thyroid hormone, usually taken on an empty stomach 30–60 minutes before breakfast. The dose is adjusted by your doctor based on TSH, often rechecked six to twelve weeks after any change, and many people need it long term.<br />
                    • <b>Hyperthyroidism:</b> Managed with anti-thyroid medicines, beta-blockers for symptom control, radioactive iodine or surgery, depending on the cause and severity.
                  </p>
                  <p>
                    Calcium, iron supplements and antacids can interfere with levothyroxine absorption; keep a gap of about four hours between them unless your doctor advises otherwise.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Where Homeopathy Fits In — An Honest View</h2>
                  <p>
                    Homeopathic consultation looks at the whole person: energy, weight, temperature sensitivity, digestion, sleep, skin, hair, menstrual health and emotional state. Many patients seek homeopathy for relief of ongoing complaints such as fatigue, hair fall, low mood or irregular periods, and for overall wellbeing.
                  </p>
                  <p>
                    <b>It is important to be clear:</b> there is no reliable scientific evidence that homeopathic medicines can restore a damaged thyroid or replace thyroid hormone. <b>Please never stop levothyroxine or anti-thyroid medicines on your own</b>; doing so can cause serious harm. Homeopathy is best seen as supportive care alongside regular monitoring by your physician or endocrinologist.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Remedies Traditionally Considered</h2>
                  <p>
                    • <b>Calcarea Carbonica:</b> Tiredness, weight gain and chilliness, with easy sweating on exertion.<br />
                    • <b>Graphites:</b> Sluggish metabolism with dry, rough skin, constipation and weight gain.<br />
                    • <b>Sepia:</b> Fatigue and emotional flatness with hormonal and menstrual disturbances in women.<br />
                    • <b>Spongia Tosta:</b> Traditionally considered when the gland feels enlarged (goitre) with a tight throat sensation.<br />
                    • <b>Iodum:</b> Considered in people with a ravenous appetite yet weight loss, restlessness and heat intolerance — features of an overactive thyroid that need medical evaluation first.
                  </p>
                  <p>
                    <i>Clinical notice:</i> These remedies are named for education only. Selection and potency depend on a complete case assessment and your latest thyroid reports.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Everyday Habits That Support Thyroid Health</h2>
                  <p>
                    • <b>Get tested, not guessed:</b> If you have symptoms, a family history or are planning pregnancy, ask your doctor about a TSH test.<br />
                    • <b>Use iodised salt in moderation:</b> Iodine is essential, but more is not better; do not take iodine or kelp supplements without medical advice.<br />
                    • <b>Eat balanced meals:</b> Include protein, vegetables, fruit, eggs, fish or nuts and seeds. Selenium- and zinc-rich foods support normal thyroid function.<br />
                    • <b>Be consistent with medicines:</b> Take levothyroxine at the same time daily.<br />
                    • <b>Move daily and sleep well:</b> Regular activity helps energy, weight and mood; see our guide on <Link to="/news/weight-management-homeopathy" style={linkStyle}>sustainable weight management</Link>.<br />
                    • <b>Mind your mood:</b> Persistent low mood needs attention; read about <Link to="/news/winter-blues-depression-homeopathy" style={linkStyle}>winter blues and low mood</Link>.<br />
                    • <b>Women with irregular periods or weight gain:</b> Thyroid and <Link to="/news/pcod" style={linkStyle}>PCOD</Link> can coexist and need separate evaluation.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Frequently Asked Questions (FAQs)</h2>
                  <p>
                    <b>Is hypothyroidism curable?</b><br />
                    A: In most people, especially with autoimmune causes, hypothyroidism is a long-term condition that is controlled rather than cured. Some temporary forms, such as thyroiditis after pregnancy, may settle on their own.
                  </p>
                  <p>
                    <b>Can I stop my thyroid tablet if I feel better?</b><br />
                    A: No. Feeling well usually means the dose is working. Changes should be made only by your doctor based on blood tests.
                  </p>
                  <p>
                    <b>My TSH is slightly high but I have no symptoms. Do I need treatment?</b><br />
                    A: This is called subclinical hypothyroidism. Whether to treat depends on the TSH level, antibodies, symptoms, age and pregnancy plans, so it needs individual medical advice and repeat testing.
                  </p>
                  <p>
                    <b>Can thyroid problems affect pregnancy?</b><br />
                    A: Yes. Untreated thyroid disease can affect fertility and pregnancy. Women planning pregnancy or already pregnant should have thyroid levels checked and managed by their doctor.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Support for Your Thyroid Journey</h2>
                  <p>
                    If you live with a thyroid condition, steady medical monitoring combined with healthy habits and supportive care can make a real difference to how you feel day to day. Learn more about our <Link to="/treatment/thyroid-disorder-homeopathy/" style={linkStyle}>Thyroid Disorder Care</Link> or book a consultation with <b>Dr. Kapil Singh</b> at Kanishk Homeopathy, Greater Noida West — please bring your latest TSH, T3, T4 and antibody reports.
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
