import React from "react";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO";
import bloghero from "../../assets/img/blog/details/heroblog2.webp";
import BlogMidArticleCTA from "../../Component/BlogMidArticleCTA";

const linkStyle = { color: "#258D78", fontWeight: 600 };

export const DelhiNcrPollution_Blog = () => {
  const articleSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "Delhi-NCR Pollution Season: How to Protect Your Lungs, Eyes and Skin",
      "image": [`https://kanishkhomeopathy.com${bloghero}`],
      "datePublished": "2026-10-12T09:00:00+05:30",
      "dateModified": "2026-12-30T10:00:00+05:30",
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
      "description": "Smog every October and November? Learn the symptoms to watch for, how to protect your lungs, eyes and skin, and when to see a doctor."
    }
  ];

  return (
    <>
      <SEO
        title="Delhi-NCR Pollution Season: Protect Your Lungs, Eyes and Skin | Kanishk Homeopathy"
        description="Smog every October and November? Learn the symptoms to watch for, how to protect your lungs, eyes and skin, and when to see a doctor."
        keywords="Delhi NCR pollution, air quality lungs, smog cough, asthma pollution season, AQI protection, chest doctor Greater Noida"
        canonical="https://kanishkhomeopathy.com/news/delhi-ncr-air-pollution-lung-care"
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
                  <h1>Delhi-NCR Pollution Season: How to Protect Your Lungs, Eyes and Skin</h1>
                  <ul>
                    <li>Dr. Kapil Singh</li>
                    <li>Oct 12, 2026</li>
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
                    Every October and November, the air over Delhi-NCR turns heavy. Cooler, still air traps smoke and dust, and crop burning and festival fireworks add to it. Many families in Greater Noida West notice more coughs, sore eyes and breathing trouble at this time.
                  </p>
                  <p>
                    This guide explains what poor air does to the body, the signs to watch, how to protect yourself and your children, when to see a doctor, and where homeopathy can support you.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>What Poor Air Quality Does to the Body</h2>
                  <p>
                    Fine particles known as PM2.5 are small enough to travel deep into the lungs. They irritate the eyes, nose and throat, and can trigger asthma, <Link to="/news/allergic-bronchitis" style={linkStyle}>allergic bronchitis</Link> and sinus flare-ups. Children, older adults, pregnant women and people with heart or lung disease are affected most.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Symptoms to Watch For</h2>
                  <p>
                    • Burning, watery or red eyes, and a scratchy, sore throat.<br />
                    • Dry cough, wheezing, chest tightness or breathlessness.<br />
                    • Sneezing, a blocked or runny nose and headaches.<br />
                    • Unusual tiredness, and dry, itchy skin.
                  </p>
                </div>

                <BlogMidArticleCTA topic="Pollution and Lung Health" />

                <div className="blog__details__text__item">
                  <h2>Check the Air Quality Before You Plan the Day</h2>
                  <p>
                    Use the official CPCB air quality website or app, or any trusted AQI app. An AQI of 0 to 100 is good or satisfactory, 101 to 200 is moderate, 201 to 300 is poor, 301 to 400 is very poor, and above 400 is severe. On poor days, plan outdoor time later or skip it, especially for children, older adults and people with asthma.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>How to Protect Yourself and Your Family</h2>
                  <p>
                    • <b>Wear a well-fitted N95 or FFP2 mask</b> when you must go out. Cloth and surgical masks filter very little PM2.5.<br />
                    • Limit outdoor exercise and school sports on poor and very poor days. Walk or exercise indoors instead.<br />
                    • Keep windows closed when the air outside is at its worst, and air the house when it is better.<br />
                    • If you can, use an air purifier with a HEPA filter in the room where you sleep. Keep doors and windows shut for it to work.<br />
                    • Do not burn waste, incense or mosquito coils indoors. Mop with a damp cloth instead of dry sweeping.<br />
                    • After coming home, wash your face and rinse your nose with saline. Rinse irritated eyes with clean water.<br />
                    • Drink enough water, eat fresh fruit and vegetables, and keep your rest and sleep regular.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Children, Older Adults and People With Asthma</h2>
                  <p>
                    If you or your child has asthma, follow your doctor's written action plan, keep the reliever inhaler within reach, and <b>do not stop controller inhalers</b> because symptoms look better. Tell the school if outdoor activity needs to be limited. Older adults with heart disease should also avoid heavy exertion on smoggy days.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>When to Get Medical Help</h2>
                  <p>
                    <b>Go to a hospital immediately</b> for severe breathlessness, wheeze that the reliever inhaler does not ease, chest pain, bluish lips, confusion, or coughing up blood. See a doctor soon for a cough lasting more than two to three weeks, fever with cough, or symptoms that keep returning every season.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Where Homeopathy Fits In: An Honest View</h2>
                  <p>
                    Homeopathic consultation looks at your pattern of cough, sneezing, sinus trouble and sensitivity to weather, and is used by many families as supportive care in this season. <b>There is no evidence that homeopathic medicines protect the lungs from pollution, and they do not replace inhalers or other prescribed treatment.</b> Masks, clean indoor air and avoiding the worst hours matter far more.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Frequently Asked Questions (FAQs)</h2>
                  <p>
                    <b>Do indoor plants clean the air?</b><br />
                    A: Not enough to make a real difference in a normal room. A sealed room with a properly sized HEPA purifier does more.
                  </p>
                  <p>
                    <b>Is steam inhalation helpful?</b><br />
                    A: It may soothe a blocked nose for a while, but it does not clear pollution from the lungs. Hot steam can burn children, so avoid it for them.
                  </p>
                  <p>
                    <b>Do masks really help?</b><br />
                    A: Yes, but only a well-fitted N95 or FFP2 mask. It must cover the nose and mouth with no gaps.
                  </p>
                  <p>
                    <b>Is it safe to exercise outside in the morning?</b><br />
                    A: Morning air in this season is often the worst. Check the AQI first and exercise indoors when it is poor.
                  </p>
                </div>

                <div className="blog__details__text__item">
                  <h2>Support Through the Smog Season</h2>
                  <p>
                    If your cough, sneezing or wheeze returns every year, read about <Link to="/news/asthma" style={linkStyle}>asthma</Link> and <Link to="/news/allergic-rhinitis" style={linkStyle}>allergic rhinitis</Link>, or learn about our <Link to="/treatment/asthma-management-homeopathy" style={linkStyle}>asthma care</Link>. You can also book a consultation with <b>Dr. Kapil Singh</b> at Kanishk Homeopathy, Greater Noida West.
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
