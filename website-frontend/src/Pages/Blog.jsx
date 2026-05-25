import React, { useState } from "react";
import { BlogCard } from "../Component/blogCart.jsx";
import SEO from "../Component/SEO.jsx";

const BLOGS = [
  {
    id: 26,
    title: "Migraine: Causes, Symptoms & Homeopathic Treatment",
    image: "/src/assets/img/blog/details/migraine_blog.webp",
    slug: "/news/migraine-homeopathic-treatment",
    author: "Dr. Kapil Singh",
    date: "May 28, 2026",
  },
  {
    id: 19,
    title: "Homeopathy for Anxiety: Managing Stress Naturally",
    image: "/src/assets/img/blog/Managing-Stress.webp",
    slug: "/news/homeopathy-for-anxiety-stress-relief",
    author: "Dr. Kapil Singh",
    date: "May 15, 2026",
  },
  {
    id: 18,
    title: "Natural Ways to Dissolve Kidney Stones without Surgery",
    image: "/src/assets/img/blog/Kidney_Stones.webp",
    slug: "/news/natural-ways-to-dissolve-kidney-stones",
    author: "Dr. Kapil Singh",
    date: "May 10, 2026",
  },
  {
    id: 17,
    title: "5 Benefits of Homeopathy for Sciatica Pain",
    image: "/src/assets/img/blog/scitica3.webp",
    slug: "/news/sciatica-homeopathy-benefits",
    author: "Dr. Kapil Singh",
    date: "May 05, 2026",
  },
  {
    id: 16,
    title: "Understanding Common Diseases in Homeopathy",
    image: "/src/assets/img/blog/understaing_common_diseases.webp",
    slug: "/news/common-diseases-homeopathy",
    author: "Dr. Kapil Singh",
    date: "Apr 15, 2026",
  },
  {
    id: 15,
    title: "Role of Homeopathy in Managing Skin Diseases",
    image: "/src/assets/img/blog/Skin-diseases.webp",
    slug: "/news/skin-diseases",
    author: "Dr. Kapil Singh",
    date: "Apr 10, 2026",
  },
  {
    id: 14,
    title: "Fistula-in-Ano: Natural & Non-Surgical Care",
    image: "/src/assets/img/blog/Fistula-in-Ano.webp",
    slug: "/news/fistula-in-ano",
    author: "Dr. Kapil Singh",
    date: "Apr 02, 2026",
  },
  {
    id: 13,
    title: "Asthma Symptoms Causes and Homeopathic Treatment",
    image: "/src/assets/img/blog/astma.webp",
    slug: "/news/asthma",
    author: "Dr. Kapil Singh",
    date: "Mar 26, 2026",
  },
  {
    id: 11,
    title: "Sinusitis Symptoms Causes and Treatment",
    image: "/src/assets/img/blog/Sinusitis2.webp",
    slug: "/news/sinu-sitis",
    author: "Dr. Kapil Singh",
    date: "Mar 15, 2026",
  },
  {
    id: 10,
    title: "Trigeminal Neuralgia Pain Explained",
    image: "/src/assets/img/blog/Trigeminal-Neuralgia.webp",
    slug: "/news/trigeminalNeuralgia",
    author: "Dr. Kapil Singh",
    date: "Mar 8, 2026",
  },
  {
    id: 9,
    title: "Lumbar Spondylosis Causes and Relief",
    image: "/src/assets/img/blog/Lumbar-Spondylosis.webp",
    slug: "/news/lumbarSpondylosis",
    author: "Dr. Kapil Singh",
    date: "Mar 03, 2026",
  },
  {
    id: 8,
    title: "Daily Habits That Worsen Sciatica Pain",
    image: "/src/assets/img/blog/sctica2.webp",
    slug: "/news/sciatica-young-adults",
    author: "Dr. Kapil Singh",
    date: "Feb 15, 2026",
  },
  {
    id: 7,
    title: "Increasing Sciatica Problems in Young Adults",
    image: "/src/assets/img/blog/scitica3.webp",
    slug: "/news/sciatica-young-adults",
    author: "Dr. Kapil Singh",
    date: "Feb 10, 2026",
  },
  {
    id: 6,
    title: "Sciatica: Causes, Symptoms & Natural Relief",
    image: "/src/assets/img/blog/Sciatica.webp",
    slug: "/news/sciatica-treatment",
    author: "Dr. Kapil Singh",
    date: "Feb 05, 2026",
  },
  {
    id: 5,
    title: "Vertigo: Causes & Natural Treatment",
    image: "/src/assets/img/blog/Vertigo2.webp",
    slug: "/news/Vertigo-treatment",
    author: "Dr. Kapil Singh",
    date: "Jan 26, 2026",
  },
  {
    id: 4,
    title: "Homeopathic Treatment for Tarsal Tumour",
    image: "/src/assets/img/blog/Tarsal_Tumour.webp",
    slug: "/news/tarsal-tumour",
    author: "Dr. Kapil Singh",
    date: "Jan 15, 2026",
  },
  {
    id: 3,
    title: "Polycystic Ovarian Disease: Causes & Natural Treatment",
    image: "/src/assets/img/blog/PCOD_Blog.webp",
    slug: "/news/pcod",
    author: "Dr. Kapil Singh",
    date: "Jan 05, 2025",
  },
  {
    id: 2,
    title: "Understanding and Managing Vertigo Naturally",
    image: "/src/assets/img/blog/vertigo.webp",
    slug: "/news/vertigo",
    author: "Dr. Kapil Singh",
    date: "Dec 26, 2025",
  },
  {
    id: 1,
    title: "Allergic Bronchitis: Causes, Symptoms & Natural Care",
    image: "/src/assets/img/blog/Allergic_Bronchitis.webp",
    slug: "/news/allergic-bronchitis",
    author: "Dr. Kapil Singh",
    date: "Dec 12, 2025",
  },
  {
    id: 20,
    title: "Natural Relief Tips for Allergic Rhinitis",
    image: "/src/assets/img/blog/Allergic_Rhinitis.webp",
    slug: "/news/allergic-rhinitis",
    author: "Dr. Kapil Singh",
    date: "Nov 08, 2025",
  },
  {
    id: 21,
    title: "Healthy Ways to Manage Gluten Intolerance Naturally",
    image: "/src/assets/img/blog/Gluten_Intolerance2.webp",
    slug: "/news/gluten-intolerance",
    author: "Dr. Kapil Singh",
    date: "Oct 30, 2025",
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
        "url": `https://kanishkhomeopathy.com${blog.slug}`
      }))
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
          <div className="row">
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
