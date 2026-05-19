import React from "react";
import { BlogCard } from "../Component/blogCart.jsx";

import blogimg1 from "../assets/img/blog/IBSblog.webp";
import blogimg2 from "../assets/img/blog/blognature2.webp";
import blogimg3 from "../assets/img/blog/Gluten_intolerance.webp";
import blogimg4 from "../assets/img/blog/Sciatica.webp";
import blogimg5 from "../assets/img/blog/Intestinal-obstruction.webp";
import blogimg6 from "../assets/img/blog/Vocal_polyp .webp";
import blogimg7 from "../assets/img/blog/Sinusitis.webp";
import blogimg8 from "../assets/img/blog/Gluten_Intolerance2.webp";
import blogimg9 from "../assets/img/blog/Allergic_Rhinitis.webp";
import blogimg10 from "../assets/img/blog/Allergic_Bronchitis.webp";
import blogimg11 from "../assets/img/blog/vertigo.webp";
import blogimg12 from "../assets/img/blog/PCOD_Blog.webp";
import blogimg13 from "../assets/img/blog/Tarsal_Tumour.webp";
import blogimg14 from "../assets/img/blog/Vertigo2.webp";
import blogimg15 from "../assets/img/blog/sctica2.webp";
import blogimg16 from "../assets/img/blog/scitica3.webp";
import blogimg17 from "../assets/img/blog/Lumbar-Spondylosis.webp";
import blogimg18 from "../assets/img/blog/Trigeminal-Neuralgia.webp";
import blogimg19 from "../assets/img/blog/Sinusitis2.webp";
import blogimg20 from "../assets/img/blog/astma.webp";
import blogimg21 from "../assets/img/blog/Fistula-in-Ano.webp"
import blogimg22 from "../assets/img/blog/Skin-diseases.webp"
import blogimg23 from "../assets/img/blog/understaing_common_diseases.webp"
import blogimg24 from "../assets/img/blog/Kidney_Stones.webp"
import blogimg25 from "../assets/img/blog/Managing-Stress.webp"




// import blogimg8 from '../assets/img/blog/blog-8.webp'
// import blogimg9 from '../assets/img/blog/blog-9.webp'
// import author from '../assets/img/blog/blog-author.webp'
import blogsection from "../assets/img/breadcrumb-bg.webp";

import { Link } from "react-router-dom";
import SEO from "../Component/SEO.jsx";

const BLOGS = [
  {
    id: 19,
    title: "Homeopathy for Anxiety: Managing Stress Naturally",
    image: blogimg25,
    slug: "/news/homeopathy-for-anxiety-stress-relief",
    author: "Dr. Kapil Singh",
    date: "May 15, 2026",
  },
  {
    id: 18,
    title: "Natural Ways to Dissolve Kidney Stones without Surgery",
    image: blogimg24,
    slug: "/news/natural-ways-to-dissolve-kidney-stones",
    author: "Dr. Kapil Singh",
    date: "May 10, 2026",
  },
  {
    id: 17,
    title: "5 Benefits of Homeopathy for Sciatica Pain",
    image: blogimg16,
    slug: "/news/sciatica-homeopathy-benefits",
    author: "Dr. Kapil Singh",
    date: "May 05, 2026",
  },
{
  id: 16,
  title: "Understanding Common Diseases in Homeopathy",
  image: blogimg23,
  slug: "/news/common-diseases-homeopathy",
  author: "Dr. Kapil Singh",
  date: "Apr 15, 2026",
},
  {
  id: 14,
  title: "Role of Homeopathy in Managing Skin Diseases",
  image: blogimg22,
  slug: "/news/skin-diseases",
  author: "Dr. Kapil Singh",
  date: "Apr 10, 2026",
},
{
  id: 13,
  title: "Fistula-in-Ano: Natural & Non-Surgical Care",
  image: blogimg21,
  slug: "/news/fistula-in-ano",
  author: "Dr. Kapil Singh",
  date: "Apr 02, 2026",
},
  {
  id: 12,
  title: "Asthma Symptoms Causes and Homeopathic Treatment",
  image: blogimg20,
  slug: "/news/asthma",
  author: "Dr. Kapil Singh",
  date: "Mar 26, 2026",
},
  {
    id: 11,
    title: "Sinusitis Symptoms Causes and Treatment",
    image: blogimg19,
    slug: "/news/sinu-sitis",
    author: "Dr. Kapil Singh",
    date: "Mar 15, 2026",
  },
  {
    id: 12,
    title: "Trigeminal Neuralgia Pain Explained",
    image: blogimg18,
    slug: "/news/trigeminalNeuralgia",
    author: "Dr. Kapil Singh",
    date: "Mar 8, 2026",
  },
  {
    id: 13,
    title: "Lumbar Spondylosis Causes and Relief",
    image: blogimg17,
    slug: "/news/lumbarSpondylosis",
    author: "Dr. Kapil Singh",
    date: "Mar 03, 2026",
  },
  {
    id: 1,
    title: "Daily Habits That Worsen Sciatica Pain",
    image: blogimg15,
    slug: "/news/sciatica-young-adults",
    author: "Dr. Kapil Singh",
    date: "Feb 15, 2026",
  },
  {
    id: 2,
    title: "Increasing Sciatica Problems in Young Adults",
    image: blogimg16,
    slug: "/news/sciatica-young-adults",
    author: "Dr. Kapil Singh",
    date: "Feb 10, 2026",
  },
  {
    id: 3,
    title: "Sciatica: Causes, Symptoms & Natural Relief",
    image: blogimg4,
    slug: "/news/sciatica-treatment",
    author: "Dr. Kapil Singh",
    date: "Feb 05, 2026",
  },
  {
    id: 4,
    title: "Vertigo: Causes & Natural Treatment",
    image: blogimg14,
    slug: "/news/Vertigo-treatment",
    author: "Dr. Kapil Singh",
    date: "Jan 26, 2026",
  },
  {
    id: 5,
    title: "Homeopathic Treatment for Tarsal Tumour",
    image: blogimg13,
    slug: "/news/tarsal-tumour",
    author: "Dr. Kapil Singh",
    date: "Jan 15, 2026",
  },
  {
    id: 6,
    title: "Polycystic Ovarian Disease: Causes & Natural Treatment",
    image: blogimg12,
    slug: "/news/pcod",
    author: "Dr. Kapil Singh",
    date: "Jan 05, 2025",
  },
  {
    id: 7,
    title: "Understanding and Managing Vertigo Naturally",
    image: blogimg11,
    slug: "/news/vertigo",
    author: "Dr. Kapil Singh",
    date: "Dec 26, 2025",
  },
  {
    id: 8,
    title: "Allergic Bronchitis: Causes, Symptoms & Natural Care",
    image: blogimg10,
    slug: "/news/allergic-bronchitis",
    author: "Dr. Kapil Singh",
    date: "Dec 12, 2025",
  },
  {
    id: 9,
    title: "Natural Relief Tips for Allergic Rhinitis",
    image: blogimg9,
    slug: "/news/allergic-rhinitis",
    author: "Dr. Kapil Singh",
    date: "Nov 08, 2025",
  },
  {
    id: 10,
    title: "Healthy Ways to Manage Gluten Intolerance Naturally",
    image: blogimg8,
    slug: "/news/gluten-intolerance",
    author: "Dr. Kapil Singh",
    date: "Oct 30, 2025",
  },
];

export const Blog = () => {
  // Build JSON-LD for blog listing
  const blogListJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanishkhomeopathy.com/" },
        { "@type": "ListItem", "position": 2, "name": "News", "item": "https://kanishkhomeopathy.com/news" }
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
    //  Breadcrumb Section Begin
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
            {BLOGS.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}

            <div className="col-lg-12 text-center mt-5 mb-5">
              <div className="load__more">
                <a href="#" className="primary-btn">
                  Load More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
