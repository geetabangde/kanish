import React from "react";
import { Link } from "react-router-dom";

import bd1 from "../../assets/img/blog/details/naturalblog.webp";
import bd2 from "../../assets/img/blog/details/naturalblog2.webp";
import author from "../../assets/img/blog/blog-author.webp";
import bloghero from "../../assets/img/blog/details/heroblog2.webp";
import SEO from "../../Component/SEO";
import BlogMidArticleCTA from "../../Component/BlogMidArticleCTA";

export const BlogDetails = () => {
  const sections = [
    {
      title: "1. Natural Healing for Everyday Health",
      body: (
        <>
          From seasonal sneezes to stubborn skin problems, we treat it all — gently.
          Conditions like{" "}
          <Link to="/news/allergic-rhinitis">Allergic Rhinitis</Link>,{" "}
          <Link to="/news/sinusitis">Sinusitis</Link>, joint pain, or skin complaints
          are addressed by treating the root cause. No side effects — just lasting
          relief, naturally.
        </>
      ),
    },
    {
      title: "2. Care That Grows With You",
      body: (
        <>
          Kids with frequent colds, adults with back pain, and seniors with lifestyle
          disorders all need different care. From child healthcare to spine conditions
          like{" "}
          <Link to="/news/sciatica">Sciatica</Link>, our gentle remedies keep you healthy
          at every age — safely and naturally.
        </>
      ),
    },
    {
      title: "3. Pain-Free Living, the Natural Way",
      body: (
        <>
          Neck pain, slipped discs, kidney stones, or joint stiffness — pain shouldn’t
          control your life. Our homeopathic treatments focus on long-term relief and
          improved mobility without dependency.
        </>
      ),
    },
    {
      title: "4. Breathe Better. Digest Better. Live Better.",
      body: (
        <>
          Conditions such as asthma,{" "}
          <Link to="/news/sinusitis">chronic sinusitis</Link>, and{" "}
          <Link to="/news/gluten-intolerance">gluten intolerance</Link> affect daily
          comfort. We focus on strengthening immunity, calming digestion, and improving
          respiratory health.
        </>
      ),
    },
    {
      title: "5. Wellness That Fits Your Life",
      body: (
        <>
          Stress, fatigue, stones, or recurring skin flare-ups — modern life brings
          challenges. Our remedies work gently in the background, restoring balance,
          energy, and overall wellness.
        </>
      ),
    },
    {
      title: "6. Your Health, Our Promise",
      body: (
        <>
          From allergies to chronic spine and gut problems, we’re here for you.
          Whether it’s a sneeze, persistent cough, or long-standing pain, our goal
          remains the same — heal naturally and live fully.
        </>
      ),
    },
  ];

  return (
    <>

      <SEO
        title="Natural Healing for Everyday Health | Kanishk Homeopathy Blog"
        description="Explore holistic and natural homeopathic treatments for everyday health issues including allergies, joint pain, skin problems, and digestive or respiratory concerns."
        keywords="Natural Healing, Homeopathy Blog, Allergic Rhinitis, Sinusitis, Sciatica, Gluten Intolerance, Joint Pain, Homeopathic Wellness, Holistic Health Tips"
        canonical="https://www.kanishkhomeopathy.com/blog/natural-healing"
      />


      <section className="blog-details spad">
        <div className="container">

          {/* Hero */}
          <div
            className="blog__details__hero set-bg"
            style={{ backgroundImage: `url(${bloghero})` }}
          >
            <div className="row d-flex justify-content-center">
              <div className="col-lg-7 text-center">
                <div className="blog__hero__text">
                  <h1>Natural Healing for Everyday Health</h1>
                  <ul>
                    <li>Dr. Kapil Singh</li>
                    <li>Aug 14, 2025</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="row d-flex justify-content-center">
            <div className="col-lg-8">
              <div className="blog__details__text">
                {sections.slice(0, 2).map((sec, i) => (
                  <div className="blog__details__text__item" key={i}>
                    <h2>{sec.title}</h2>
                    <p>{sec.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Images */}
            <div className="col-lg-12">
              <div className="blog__details__pic">
                <div className="row">
                  <div className="col-sm-6">
                    <img src={bd1} alt="Natural Care"  loading="lazy"/>
                  </div>
                  <div className="col-sm-6">
                    <img src={bd2} alt="Immunity & Wellness"  loading="lazy"/>
                  </div>
                </div>
              </div>
            </div>

            {/* More content */}
            <div className="col-lg-8">
              <div className="blog__details__desc__more">
                <p>
                  Your daily routine matters. That’s why our treatment plans fit
                  seamlessly into your lifestyle — combining practical guidance,
                  mindful nutrition, and stress balance for lasting results.
                </p>
              </div>

              <div className="blog__details__text">
                <BlogMidArticleCTA topic="Everyday Health & Wellness" />

                {sections.slice(2).map((sec, i) => (
                  <div className="blog__details__text__item" key={i}>
                    <h2>{sec.title}</h2>
                    <p>{sec.body}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetails;
