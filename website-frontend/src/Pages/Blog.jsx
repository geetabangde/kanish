import React, { useState } from "react";
import { BlogCard } from "../Component/blogCart.jsx";
import SEO from "../Component/SEO.jsx";

// Blog images - proper imports for production build
import imgMigraine from "../assets/img/blog/details/migraine_blog.webp";
import imgAnxiety from "../assets/img/blog/Managing-Stress.webp";
import imgKidney from "../assets/img/blog/Kidney_Stones.webp";
import imgSciatica3 from "../assets/img/blog/scitica3.webp";
import imgCommonDiseases from "../assets/img/blog/understaing_common_diseases.webp";
import imgSkinDiseases from "../assets/img/blog/Skin-diseases.webp";
import imgFistula from "../assets/img/blog/Fistula-in-Ano.webp";
import imgAsthma from "../assets/img/blog/astma.webp";
import imgSinusitis2 from "../assets/img/blog/Sinusitis2.webp";
import imgTrigeminal from "../assets/img/blog/Trigeminal-Neuralgia.webp";
import imgLumbar from "../assets/img/blog/Lumbar-Spondylosis.webp";
import imgSctica2 from "../assets/img/blog/sctica2.webp";
import imgSciatica from "../assets/img/blog/Sciatica.webp";
import imgVertigo2 from "../assets/img/blog/Vertigo2.webp";
import imgTarsal from "../assets/img/blog/Tarsal_Tumour.webp";
import imgPCOD from "../assets/img/blog/PCOD_Blog.webp";
import imgVertigo from "../assets/img/blog/vertigo.webp";
import imgAllergicBronchitis from "../assets/img/blog/Allergic_Bronchitis.webp";
import imgAllergicRhinitis from "../assets/img/blog/Allergic_Rhinitis.webp";
import imgGluten from "../assets/img/blog/Gluten_Intolerance2.webp";
import imgIBS from "../assets/img/blog/IrritableBowelSyndrome.webp";
import imgPsoriasis from "../assets/img/blog/psoriasis_remedies.webp";
import imgDiabetes from "../assets/img/blog/diabetes_management.webp";
import imgCervical from "../assets/img/blog/cervical_spondylosis_exercises.webp";
import imgSciaticaBlog from "../assets/img/blog/sciatica-homeopathic-treatment.webp";
import imgEczemaHero from "../assets/img/blog/eczema_hero.webp";
import imgHairFallHero from "../assets/img/blog/hairfall_hero.webp";
import imgGastritisHero from "../assets/img/blog/gastritis_hero.webp";
import imgLeucorrhoeaHero from "../assets/img/blog/leucorrhoea_blog.jpg";
import imgSciaticaPiriformis from "../assets/img/blog/sciatica_piriformis_relief.jpg";
import imgSciaticaFlareUps from "../assets/img/blog/sciatica_flareup_prevention.jpg";
import imgHomeopathySep27 from "../assets/img/blog/homeopathy_care_27_sep.jpg";
import imgVitiligo from "../assets/img/blog/vitiligo_treatment_blog.jpg";
import imgInsomnia from "../assets/img/blog/insomnia_sleep_disorders_blog.jpg";
import imgAutismAdhd from "../assets/img/blog/autism_adhd_children_blog.jpg";
import imgGallbladderStones from "../assets/img/blog/gallbladder_vs_kidney_stones.jpg";
import imgWinterJointPain from "../assets/img/blog/Lumbar-Spondylosis.webp";
import imgUrticaria from "../assets/img/blog/Skin-diseases.webp";
import imgSlipDisc from "../assets/img/slip_disc_recovery.webp";
import imgWeightManagement from "../assets/img/blog/diabetes_management.webp";
import imgHomeopathycare27sepHero from "../assets/img/blog/homeopathy_care_27_sep.jpg";
import imgNaturalblog2Hero from "../assets/img/blog/details/naturalblog2.webp";
import imgYongladyHero from "../assets/img/blog/details/yonglady.webp";
import imgHeroblog2Hero from "../assets/img/blog/details/heroblog2.webp";
import imgNaturalblogHero from "../assets/img/blog/details/naturalblog.webp";
import imgBolghero1Hero from "../assets/img/blog/details/bolghero1.webp";

const BLOGS = [
  {
    id: 53,
    title: "Daily Habits That Worsen Sciatica Pain & How to Fix Them",
    image: imgSciatica,
    slug: "/news/sciatica-daily-habits",
    author: "Dr. Kapil Singh",
    date: "Dec 25, 2026",
  },
  {
    id: 52,
    title: "Enlarged Adenoids in Children: Symptoms, When to See an ENT Doctor and Homeopathic Support",
    image: "/images/adenoid_hypertrophy.webp",
    slug: "/news/adenoid-enlargement-children-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Dec 25, 2026",
  },
  {
    id: 65,
    title: "Enlarged Prostate (BPH): Urinary Symptoms in Men, Tests and Treatment Options",
    image: "/images/fistula_in_ano.webp",
    slug: "/news/enlarged-prostate-bph-urinary-symptoms",
    author: "Dr. Kapil Singh",
    date: "Dec 22, 2026",
  },
  {
    id: 51,
    title: "Thyroid Disorders: Hypothyroidism & Hyperthyroidism Symptoms, Tests and Homeopathic Support",
    image: imgHomeopathySep27,
    slug: "/news/thyroid-disorders-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Dec 18, 2026",
  },
  {
    id: 64,
    title: "Dry Skin and Itching in Winter: Causes, Care and When It Is Eczema",
    image: imgNaturalblog2Hero,
    slug: "/news/winter-dry-skin-itching-care",
    author: "Dr. Kapil Singh",
    date: "Dec 14, 2026",
  },
  {
    id: 50,
    title: "Winter & Festive Weight Gain: A Sustainable Approach to Weight Management with Homeopathic Support",
    image: imgWeightManagement,
    slug: "/news/weight-management-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Dec 10, 2026",
  },
  {
    id: 63,
    title: "High Uric Acid and Gout: Symptoms, Triggers, Diet and Treatment",
    image: imgBolghero1Hero,
    slug: "/news/high-uric-acid-gout-care",
    author: "Dr. Kapil Singh",
    date: "Dec 06, 2026",
  },
  {
    id: 49,
    title: "Winter Blues & Low Mood: When It's More Than Just the Season and How Homeopathy Can Support You",
    image: "/images/stress_anxiety.webp",
    slug: "/news/winter-blues-depression-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Dec 03, 2026",
  },
  {
    id: 48,
    title: "Slip Disc (Herniated Disc): Symptoms, Recovery Without Surgery & Homeopathic Support",
    image: imgSlipDisc,
    slug: "/news/slip-disc-without-surgery-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Nov 26, 2026",
  },
  {
    id: 62,
    title: "Erectile Dysfunction: Causes, When It Signals Heart or Diabetes Problems, and Treatment Options",
    image: imgNaturalblogHero,
    slug: "/news/erectile-dysfunction-causes-treatment",
    author: "Dr. Kapil Singh",
    date: "Nov 22, 2026",
  },
  {
    id: 47,
    title: "Chronic Hives (Urticaria): Why Itchy Welts Flare Up and How Homeopathy Can Help",
    image: imgUrticaria,
    slug: "/news/chronic-urticaria-hives-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Nov 19, 2026",
  },
  {
    id: 61,
    title: "Recurrent Urinary Tract Infection (UTI): Causes, Warning Signs and Prevention",
    image: imgNaturalblog2Hero,
    slug: "/news/recurrent-uti-urinary-infection-care",
    author: "Dr. Kapil Singh",
    date: "Nov 15, 2026",
  },
  {
    id: 46,
    title: "Recurrent Cold, Cough & Tonsillitis in Children: Winter Care with Homeopathy",
    image: "/images/child_healthcare.webp",
    slug: "/news/childrens-winter-cold-cough-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Nov 12, 2026",
  },
  {
    id: 60,
    title: "Vitamin D Deficiency: Symptoms, Sunlight, Testing and Safe Supplements",
    image: imgHeroblog2Hero,
    slug: "/news/vitamin-d-deficiency-symptoms-sunlight",
    author: "Dr. Kapil Singh",
    date: "Nov 08, 2026",
  },
  {
    id: 45,
    title: "Why Joint Pain Gets Worse in Winter: Arthritis, Stiffness & Homeopathic Care",
    image: imgWinterJointPain,
    slug: "/news/winter-joint-pain-arthritis-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Nov 05, 2026",
  },
  {
    id: 59,
    title: "Fatty Liver (NAFLD): Silent Symptoms, Tests and the Lifestyle Steps That Matter",
    image: imgYongladyHero,
    slug: "/news/fatty-liver-nafld-lifestyle-care",
    author: "Dr. Kapil Singh",
    date: "Oct 29, 2026",
  },
  {
    id: 44,
    title: "Gallbladder Stones vs. Kidney Stones: Can Homeopathy Dissolve Gallstones?",
    image: imgGallbladderStones,
    slug: "/news/gallbladder-stones-vs-kidney-stones",
    author: "Dr. Kapil Singh",
    date: "Oct 22, 2026",
  },
  {
    id: 58,
    title: "High Blood Pressure (Hypertension): Silent Signs, Home Monitoring and Lifestyle Care",
    image: imgNaturalblogHero,
    slug: "/news/high-blood-pressure-hypertension-care",
    author: "Dr. Kapil Singh",
    date: "Oct 19, 2026",
  },
  {
    id: 43,
    title: "Autism & ADHD in Children: Gentle, Supportive & Natural Homeopathic Care",
    image: imgAutismAdhd,
    slug: "/news/autism-adhd-children-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Oct 15, 2026",
  },
  {
    id: 57,
    title: "Delhi-NCR Pollution Season: How to Protect Your Lungs, Eyes and Skin",
    image: imgHeroblog2Hero,
    slug: "/news/delhi-ncr-air-pollution-lung-care",
    author: "Dr. Kapil Singh",
    date: "Oct 12, 2026",
  },
  {
    id: 42,
    title: "Insomnia & Sleep Disorders: Restoring Healthy Sleep Naturally with Homeopathy",
    image: imgInsomnia,
    slug: "/news/insomnia-sleep-disorders-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Oct 08, 2026",
  },
  {
    id: 41,
    title: "Vitiligo & Leucoderma: Causes, Repigmentation & Natural Homeopathic Care",
    image: imgVitiligo,
    slug: "/news/vitiligo-leucoderma-homeopathic-care",
    author: "Dr. Kapil Singh",
    date: "Oct 02, 2026",
  },
  {
    id: 40,
    title: "Holistic Healing: Natural Homeopathic Care",
    image: imgHomeopathySep27,
    slug: "/news/holistic-healing-homeopathic-care",
    author: "Dr. Kapil Singh",
    date: "Sep 27, 2026",
  },
  {
    id: 56,
    title: "Piles (Haemorrhoids): Symptoms, Causes, Diet and When Surgery Is Needed",
    image: imgYongladyHero,
    slug: "/news/piles-haemorrhoids-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Sep 23, 2026",
  },
  {
    id: 55,
    title: "Acne and Rosacea: Common Triggers, Skin Care Basics and Homeopathic Support",
    image: imgNaturalblog2Hero,
    slug: "/news/acne-rosacea-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Sep 19, 2026",
  },
  {
    id: 39,
    title: "Sciatica Flare-Ups: Prevention, Sleeping Postures & Homeopathic Care",
    image: imgSciaticaFlareUps,
    slug: "/news/sciatica-flare-ups-prevention",
    author: "Dr. Kapil Singh",
    date: "Sep 15, 2026",
  },
  {
    id: 54,
    title: "Post-Monsoon Fever: Dengue, Typhoid and Viral Fever Warning Signs and Supportive Care",
    image: imgHomeopathycare27sepHero,
    slug: "/news/post-monsoon-fever-dengue-warning-signs",
    author: "Dr. Kapil Singh",
    date: "Sep 11, 2026",
  },
  {
    id: 38,
    title: "Sciatica vs Piriformis Syndrome: Key Differences & Natural Relief",
    image: imgSciaticaPiriformis,
    slug: "/news/sciatica-vs-piriformis-syndrome",
    author: "Dr. Kapil Singh",
    date: "Sep 08, 2026",
  },
  {
    id: 37,
    title: "Leucorrhoea: Causes, Symptoms & Natural Management",
    image: imgLeucorrhoeaHero,
    slug: "/news/leucorrhoea-treatment",
    author: "Dr. Kapil Singh",
    date: "Sep 04, 2026",
  },
  {
    id: 36,
    title: "Gastritis: Finding Natural Relief with Homeopathy",
    image: imgGastritisHero,
    slug: "/news/gastritis-treatment",
    author: "Dr. Kapil Singh",
    date: "Aug 15, 2026",
  },
  {
    id: 35,
    title: "Hair Fall: Causes & Natural Homeopathic Care",
    image: imgHairFallHero,
    slug: "/news/hair-fall-treatment",
    author: "Dr. Kapil Singh",
    date: "Aug 10, 2026",
  },
  {
    id: 34,
    title: "Eczema: Causes, Symptoms & Natural Management",
    image: imgEczemaHero,
    slug: "/news/eczema-treatment",
    author: "Dr. Kapil Singh",
    date: "Aug 03, 2026",
  },
  {
    id: 33,
    title: "Sciatica: Causes, Symptoms & Homeopathic Treatment",
    image: imgSciaticaBlog,
    slug: "/news/sciatica-homeopathic-treatment",
    author: "Dr. Kapil Singh",
    date: "Jul 27, 2026",
  },
  {
    id: 32,
    title: "Cervical Spondylosis: Combining Exercises and Homeopathy for Relief",
    image: imgCervical,
    slug: "/news/cervical-spondylosis-exercises-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Jul 17, 2026",
  },
  {
    id: 31,
    title: "Can Homeopathy Help Manage Diabetes Naturally?",
    image: imgDiabetes,
    slug: "/news/diabetes-management-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Jul 08, 2026",
  },
  {
    id: 30,
    title: "Homeopathic Remedies for Psoriasis Flares",
    image: imgPsoriasis,
    slug: "/news/homeopathic-remedies-for-psoriasis-flares",
    author: "Dr. Kapil Singh",
    date: "Jul 02, 2026",
  },
  {
    id: 29,
    title: "Homeopathy vs Allopathy for Kidney Stones",
    image: imgKidney,
    slug: "/news/homeopathy-vs-allopathy-kidneystone",
    author: "Dr. Kapil Singh",
    date: "Jun 25, 2026",
  },
  {
    id: 28,
    title: "Women's Health: PCOD, Leucorrhoea, Menstrual Disorders & Fibroids",
    image: imgPCOD,
    slug: "/blog/womens-health-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Jun 15, 2026",
  },
  {
    id: 27,
    title: "Homeopathy for Respiratory Diseases: Asthma, Sinusitis, Rhinitis & Adenoids",
    image: imgAsthma,
    slug: "/blog/respiratory-diseases-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Jun 09, 2026",
  },
  {
    id: 23,
    title: "Homeopathy for Digestive Health: IBS, Constipation, Acidity, Piles & Liver Care",
    image: imgIBS,
    slug: "/blog/homeopathy-for-digestive-health/",
    author: "Dr. Kapil Singh",
    date: "Jun 04, 2026",
  },
  {
    id: 26,
    title: "Migraine: Causes, Symptoms & Homeopathic Treatment",
    image: imgMigraine,
    slug: "/news/migraine-homeopathic-treatment",
    author: "Dr. Kapil Singh",
    date: "May 28, 2026",
  },
  {
    id: 19,
    title: "Homeopathy for Anxiety: Managing Stress Naturally",
    image: imgAnxiety,
    slug: "/news/homeopathy-for-anxiety-stress-relief",
    author: "Dr. Kapil Singh",
    date: "May 15, 2026",
  },
  {
    id: 18,
    title: "Natural Ways to Dissolve Kidney Stones without Surgery",
    image: imgKidney,
    slug: "/news/natural-ways-to-dissolve-kidney-stones",
    author: "Dr. Kapil Singh",
    date: "May 10, 2026",
  },
  {
    id: 17,
    title: "5 Benefits of Homeopathy for Sciatica Pain",
    image: imgSciatica3,
    slug: "/news/sciatica-homeopathy-benefits",
    author: "Dr. Kapil Singh",
    date: "May 05, 2026",
  },
  {
    id: 16,
    title: "Understanding Common Diseases in Homeopathy",
    image: imgCommonDiseases,
    slug: "/news/common-diseases-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Apr 15, 2026",
  },
  {
    id: 15,
    title: "Role of Homeopathy in Managing Skin Diseases",
    image: imgSkinDiseases,
    slug: "/news/skin-diseases",
    author: "Dr. Kapil Singh",
    date: "Apr 10, 2026",
  },
  {
    id: 14,
    title: "Fistula-in-Ano: Natural & Non-Surgical Care",
    image: imgFistula,
    slug: "/news/fistula-in-ano",
    author: "Dr. Kapil Singh",
    date: "Apr 02, 2026",
  },
  {
    id: 13,
    title: "Asthma Symptoms Causes and Homeopathic Treatment",
    image: imgAsthma,
    slug: "/news/asthma",
    author: "Dr. Kapil Singh",
    date: "Mar 26, 2026",
  },
  {
    id: 11,
    title: "Sinusitis Symptoms Causes and Treatment",
    image: imgSinusitis2,
    slug: "/news/sinu-sitis",
    author: "Dr. Kapil Singh",
    date: "Mar 15, 2026",
  },
  {
    id: 10,
    title: "Trigeminal Neuralgia Pain Explained",
    image: imgTrigeminal,
    slug: "/news/trigeminalNeuralgia",
    author: "Dr. Kapil Singh",
    date: "Mar 8, 2026",
  },
  {
    id: 9,
    title: "Lumbar Spondylosis Causes and Relief",
    image: imgLumbar,
    slug: "/news/lumbarSpondylosis",
    author: "Dr. Kapil Singh",
    date: "Mar 03, 2026",
  },
  {
    id: 8,
    title: "Daily Habits That Worsen Sciatica Pain",
    image: imgSctica2,
    slug: "/news/sciatica-young-adults",
    author: "Dr. Kapil Singh",
    date: "Feb 15, 2026",
  },
  {
    id: 7,
    title: "Increasing Sciatica Problems in Young Adults",
    image: imgSciatica3,
    slug: "/news/sciatica-young-adults",
    author: "Dr. Kapil Singh",
    date: "Feb 10, 2026",
  },
  {
    id: 6,
    title: "Sciatica: Causes, Symptoms & Natural Relief",
    image: imgSciatica,
    slug: "/news/sciatica-treatment",
    author: "Dr. Kapil Singh",
    date: "Feb 05, 2026",
  },
  {
    id: 5,
    title: "Vertigo: Causes & Natural Treatment",
    image: imgVertigo2,
    slug: "/news/Vertigo-treatment",
    author: "Dr. Kapil Singh",
    date: "Jan 26, 2026",
  },
  {
    id: 4,
    title: "Homeopathic Treatment for Tarsal Tumour",
    image: imgTarsal,
    slug: "/news/tarsal-tumour",
    author: "Dr. Kapil Singh",
    date: "Jan 15, 2026",
  },
  {
    id: 3,
    title: "Polycystic Ovarian Disease: Causes & Natural Treatment",
    image: imgPCOD,
    slug: "/news/pcod",
    author: "Dr. Kapil Singh",
    date: "Jan 05, 2025",
  },
  {
    id: 2,
    title: "Understanding and Managing Vertigo Naturally",
    image: imgVertigo,
    slug: "/news/vertigo",
    author: "Dr. Kapil Singh",
    date: "Dec 26, 2025",
  },
  {
    id: 1,
    title: "Allergic Bronchitis: Causes, Symptoms & Natural Care",
    image: imgAllergicBronchitis,
    slug: "/news/allergic-bronchitis",
    author: "Dr. Kapil Singh",
    date: "Dec 12, 2025",
  },
  {
    id: 20,
    title: "Natural Relief Tips for Allergic Rhinitis",
    image: imgAllergicRhinitis,
    slug: "/news/allergic-rhinitis",
    author: "Dr. Kapil Singh",
    date: "Nov 08, 2025",
  },
  {
    id: 21,
    title: "Healthy Ways to Manage Gluten Intolerance Naturally",
    image: imgGluten,
    slug: "/news/gluten-intolerance",
    author: "Dr. Kapil Singh",
    date: "Oct 30, 2025",
  },
  {
    id: 22,
    title: "Managing Irritable Bowel Syndrome Naturally with Homeopathy",
    image: imgIBS,
    slug: "/natural-ibs-treatment",
    author: "Dr. Kapil Singh",
    date: "Jul 29, 2025",
  },

];

export const Blog = () => {
  const [visibleCount, setVisibleCount] = useState(12);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 12);
  };

  const blogListJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanishkhomeopathy.com/" },
        { "@type": "ListItem", "position": 2, "name": "Health Blog", "item": "https://kanishkhomeopathy.com/news" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Kanishk Homeopathy Blog Posts",
      "itemListElement": BLOGS.map((blog, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `https://kanishkhomeopathy.com${blog.slug}`,
        "dateModified": blog.date
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "Event",
      "name": "Free Homeopathy Health Consultation Camp",
      "description": "Kanishk Homeopathy organises free health consultation camps for patients suffering from chronic conditions like sciatica, sinusitis, allergic rhinitis, kidney stones, and digestive disorders. Get expert advice from Dr. Kapil Singh at no cost.",
      "startDate": "2026-07-15T10:00:00+05:30",
      "endDate": "2026-07-15T14:00:00+05:30",
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
      "location": {
        "@type": "Place",
        "name": "Kanishk Homeopathy Clinic",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "FF-20, Galleria Market, Gaur City 2",
          "addressLocality": "Greater Noida West",
          "addressRegion": "Uttar Pradesh",
          "postalCode": "201009",
          "addressCountry": "IN"
        }
      },
      "organizer": {
        "@type": "Organization",
        "name": "Kanishk Homeopathy",
        "url": "https://kanishkhomeopathy.com/"
      },
      "url": "https://kanishkhomeopathy.com/news",
      "isAccessibleForFree": true,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR",
        "availability": "https://schema.org/InStock",
        "url": "https://kanishkhomeopathy.com/news"
      }
    }
  ];

  return (
    <>
      <SEO
        title="Health Blog | Kanishk Homeopathy | Natural Treatment Articles"
        description="Read expert articles on homeopathic treatments, natural remedies, and health tips from Dr. Kapil Singh at Kanishk Homeopathy."
        keywords="homeopathy blog, natural treatment articles, homeopathic remedies, health blog, Kanishk Homeopathy blog"
        canonical="https://kanishkhomeopathy.com/news"
        jsonLd={blogListJsonLd}
      />
      <section className="blog mt-5">
        <div className="container">

          <div className="row mb-4">
            {BLOGS.slice(0, visibleCount).map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}

            {visibleCount < BLOGS.length && (
              <div className="col-lg-12 text-center mt-5 mb-5">
                <div className="load__more">
                  <button
                    onClick={handleLoadMore}
                    className="primary-btn"
                    style={{ background: "transparent", cursor: "pointer", color: "#111111", borderColor: "#258D78" }}
                    onMouseEnter={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#111111"; e.currentTarget.style.borderColor = "#258D78"; }}
                    onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#111111"; e.currentTarget.style.borderColor = "#258D78"; }}
                  >
                    Load More
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
