import React, { useEffect, useState } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import { AiOutlineArrowRight } from "react-icons/ai";
import { HomeopathyFAQ } from "../HomeopathyFAQ.jsx";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaDribbble,
  FaSpa,
  FaUserMd,
} from "react-icons/fa";
import { MdFaceRetouchingNatural } from "react-icons/md";
import { GiHumanPyramid } from "react-icons/gi";
import "../../App.css";
import aboutImage from "../../assets/img/aboutpic.webp";
import InstaReelSection from "../InstaReelSection";
import servicesbg from "../../assets/img/services-bg.webp";
import { Link } from "react-router-dom";
import {
  FaSearchPlus,
  FaPlay,
  FaCheckCircle,
  FaQuoteLeft,
  FaStar,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import SEO from "../SEO.jsx";

import gallery1 from "../../assets/img/gallery/IMG-20250729-WA0067.webp";
import gallery2 from "../../assets/img/gallery/IMG-20250729-WA0068.webp";
import gallery3 from "../../assets/img/gallery/IMG-20250729-WA0069.webp";
import gallery4 from "../../assets/img/gallery/IMG-20250729-WA0070.webp";
import gallery5 from "../../assets/img/gallery/IMG-20250729-WA0062.webp";
import gallery6 from "../../assets/img/gallery/IMG-20250729-WA0064.webp";
import gallery7 from "../../assets/img/gallery/IMG-20250729-WA0065.webp";
import gallery8 from "../../assets/img/gallery/IMG-20250729-WA0058.webp";

import google from "../../assets/img/googlerating.webp";

// services section images
import services1 from "../../assets/images/ALLERGIC_RHINITIS.webp";
import services2 from "../../assets/images/childhathcare.webp";
import services3 from "../../assets/images/Lumber_Spondylosis.webp";
import services4 from "../../assets/images/life_style_disorders.webp";
import services5 from "../../assets/images/TRIGEMINAL_NEURALGIA.webp";
import services6 from "../../assets/images/jointPains.webp";
import services7 from "../../assets/images/SINUSITIS.webp";
import services8 from "../../assets/images/Adenoid_Hypertrophy.webp";
import services9 from "../../assets/images/Cervical_Spondylosis.webp";
import services10 from "../../assets/images/Slip_Disc.webp";
import services11 from "../../assets/images/Kidney_Stone.webp";
import services12 from "../../assets/images/Gall_Stone.webp";
import services13 from "../../assets/images/Skin_Complaints.webp";
import services14 from "../../assets/images/Asthama.webp";
import services15 from "../../assets/images/ibs.webp";

const images = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
];

const testimonials = [
  {
    name: "Rohan Mehta",
    role: "IT Professional",
    text: "I struggled with allergies for years. Kanishk  Homeopathy offered real relief without harsh side effects. I’m breathing easier and living better now, thanks to their holistic care.",
  },
  {
    name: "Anita Desai",
    role: "Teacher",
    text: "My frequent migraines have reduced dramatically. The doctors listen patiently and personalize every treatment. I finally feel in control of my health and recommend them wholeheartedly.",
  },
  {
    name: "Mohammed Irfan",
    role: "Entrepreneur",
    text: "Stress and anxiety used to impact my work. Their remedies and guidance brought peace and clarity. I’ve regained mental strength and emotional balance through their compassionate care.",
  },
  // {
  //   name: 'Priya Kapoor',
  //   role: 'Marketing Executive',
  //   text: 'Acne affected my confidence for years. Kanishk  Homeopathy’s approach cleared my skin naturally. I’m so happy with the transformation, both inside and out. Truly grateful for them.',
  // },
  {
    name: "David Raj",
    role: "Chartered Accountant",
    text: "I suffered from insomnia for months. Their personalized treatment plan worked wonders. Now I sleep peacefully and wake up refreshed every day. Their natural healing approach truly works.",
  },
  {
    name: "Catanis Greimar",
    role: "Businesswoman",
    text: "Kanishk  Homeopathy helped restore my energy and balance. Their natural treatments are gentle yet effective. I feel healthier, calmer, and more focused in my daily routine.",
  },
];
const Testimonials = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ patients: "0", years: 0, natural: 0 });
  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    let rafId;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const animatedLakh = (progress * 4.5).toFixed(1);
      setStats({
        patients: progress < 1 ? `${animatedLakh} Lakh` : "4-5 Lakh",
        years: Math.floor(18 * progress),
        natural: Math.floor(99 * progress),
      });
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);
  const scrollToForm = () => {
    const formSection = document.getElementById("appointment-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    centerPadding: "10%",
    slidesToShow: 2.65, // You can change this for responsiveness
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2.65,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  const servicesData = [
    { image: services1, title: "Diabetes Care" },
    { image: services2, title: "Cardiac Care" },
    { image: services3, title: "Stomach Care" },
    { image: services4, title: "Pain Relief" },
    { image: services5, title: "Liver Care" },
    { image: services6, title: "Oral Care" },
    { image: services7, title: "Respiratory" },
    { image: services8, title: "Sexual Health" },
    { image: services9, title: "Elderly Care" },
    { image: services10, title: "Cold & Immunity" },
    { image: services11, title: "Skin Care" },
    { image: services12, title: "Joint Care" },
    { image: services13, title: "Neurology" },
    { image: services14, title: "Digestive Health" },
    { image: services15, title: "Asthma Care" },
  ];

  return (
    <>
      <SEO
        title="Kanishk Homeopathy Clinic | Best Homeopathic Doctor in Greater Noida West | sciatica pain,sciatica treatment"
        description="Kanishk Homeopathy is a trusted homeopathy clinic in Greater Noida West offering safe, natural, and personalized treatment for sinusitis, allergic rhinitis,sciatica pain,sciatica treatment, vertigo, and chronic conditions."
        keywords="Kanishk Homeopathy, government homeo hospital near me,homeopathic medicine near me,homeo doctor,allergic rhinitis and fever,sinus problems,allergic rhinitis,sinusitis treatment,Sciatica treatment,sinusitis,Sciatica pain,homeopathy,vertigo,Sciatica,homeopathic medicine,homeo medicine"
        canonical="https://kanishkhomeopathy.com/"
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Kanishk Homeopathy",
            "url": "https://kanishkhomeopathy.com/",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "FF-20, City Galleria Market, Gaur City 2",
              "addressLocality": "Greater Noida West",
              "addressRegion": "Uttar Pradesh",
              "postalCode": "201009",
              "addressCountry": "IN"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "52"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "09:00",
                "closes": "20:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Sunday",
                "opens": "10:00",
                "closes": "14:00"
              }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "VideoObject",
            "name": "Kanishk Homeopathy Introduction",
            "description": "Welcome to Kanishk Homeopathy clinic.",
            "thumbnailUrl": "https://kanishkhomeopathy.com/video-thumbnail.jpg",
            "uploadDate": "2023-08-01T08:00:00+08:00",
            "duration": "PT2M",
            "contentUrl": "https://kanishkhomeopathy.com/intro-video.mp4"
          },
          {
            "@context": "https://schema.org",
            "@type": "Physician",
            "name": "Dr. Kapil Singh",
            "jobTitle": "Homeopathic Doctor",
            "worksFor": {
              "@type": "MedicalClinic",
              "name": "Kanishk Homeopathy"
            },
            "medicalSpecialty": "Homeopathic",
            "url": "https://kanishkhomeopathy.com/",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "FF-20, City Galleria Market, Gaur City 2",
              "addressLocality": "Greater Noida West",
              "addressRegion": "Uttar Pradesh",
              "postalCode": "201009",
              "addressCountry": "IN"
            },
            "availableService": [
              { "@type": "MedicalTherapy", "name": "Allergic Rhinitis Treatment" },
              { "@type": "MedicalTherapy", "name": "Sciatica Treatment" },
              { "@type": "MedicalTherapy", "name": "Sinusitis Treatment" },
              { "@type": "MedicalTherapy", "name": "Vertigo Treatment" },
              { "@type": "MedicalTherapy", "name": "IBS Treatment" },
              { "@type": "MedicalTherapy", "name": "Asthma Treatment" },
              { "@type": "MedicalTherapy", "name": "Kidney Stone Treatment" },
              { "@type": "MedicalTherapy", "name": "Skin Complaints Treatment" },
              { "@type": "MedicalTherapy", "name": "Joint Pains Treatment" },
              {
                "@type": "MedicalTherapy",
                "name": "Cervical Spondylosis Treatment"
              },
              { "@type": "MedicalTherapy", "name": "Lumbar Spondylosis Treatment" },
              {
                "@type": "MedicalTherapy",
                "name": "Trigeminal Neuralgia Treatment"
              },
              { "@type": "MedicalTherapy", "name": "Slip Disc Treatment" },
              { "@type": "MedicalTherapy", "name": "Gall Stone Treatment" },
              { "@type": "MedicalTherapy", "name": "Fistula-in-Ano Treatment" }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "SiteLinksSearchBox",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": "https://kanishkhomeopathy.com/?q={search_term_string}"
            },
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://kanishkhomeopathy.com/?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": "Site Navigation",
            "itemListElement": [
              {
                "@type": "SiteNavigationElement",
                "position": 1,
                "name": "Home",
                "url": "https://kanishkhomeopathy.com/"
              },
              {
                "@type": "SiteNavigationElement",
                "position": 2,
                "name": "About",
                "url": "https://kanishkhomeopathy.com/about"
              },
              {
                "@type": "SiteNavigationElement",
                "position": 3,
                "name": "Get in Touch",
                "url": "https://kanishkhomeopathy.com/contact"
              },
              {
                "@type": "SiteNavigationElement",
                "position": 4,
                "name": "Health Blog",
                "url": "https://kanishkhomeopathy.com/news"
              },
              {
                "@type": "SiteNavigationElement",
                "position": 5,
                "name": "Sciatica Treatment",
                "url": "https://kanishkhomeopathy.com/treatment/sciatica-pain-relief-greater-noida"
              },
              {
                "@type": "SiteNavigationElement",
                "position": 6,
                "name": "Kidney Stone Treatment",
                "url": "https://kanishkhomeopathy.com/treatment/homeopathy-kidney-stone-removal/"
              },
              {
                "@type": "SiteNavigationElement",
                "position": 7,
                "name": "Sinusitis Treatment",
                "url": "https://kanishkhomeopathy.com/treatment/chronic-sinusitis-relief-homeopathy/"
              },
              {
                "@type": "SiteNavigationElement",
                "position": 8,
                "name": "Allergic Rhinitis Treatment",
                "url": "https://kanishkhomeopathy.com/treatment/allergic-rhinitis-dust-allergy/"
              },
              {
                "@type": "SiteNavigationElement",
                "position": 9,
                "name": "Vertigo Treatment",
                "url": "https://kanishkhomeopathy.com/treatment/vertigo"
              },
              {
                "@type": "SiteNavigationElement",
                "position": 10,
                "name": "IBS Treatment",
                "url": "https://kanishkhomeopathy.com/treatment/ibs-irritable-bowel-syndrome-cure/"
              },
              {
                "@type": "SiteNavigationElement",
                "position": 11,
                "name": "Book Appointment",
                "url": "https://kanishkhomeopathy.com/"
              }
            ]
          }
        ]}
      />

      <section className="home-stats-section py-4">
        <div className="container-fluid">
          <div className="row g-3 text-center justify-content-center">
            <div className="col-md-4">
              <div className="home-stats-card h-100">
                <div className="home-stats-value">{stats.patients}+</div>
                <div className="home-stats-label">Patients Treated</div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="home-stats-card h-100">
                <div className="home-stats-value">{stats.years}+</div>
                <div className="home-stats-label">Years Experience</div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="home-stats-card h-100">
                <div className="home-stats-value">{stats.natural}%</div>
                <div className="home-stats-label">Natural Care Focus</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section Begin */}

      <section
        class="services spad set-bg mt-5"
        id="treatments"
        style={{
          backgroundImage: `url(${servicesbg})`,
        }}
      >
        <div class="container">
          <div class="row">
            <div class="col-lg-8 col-md-8 col-sm-6">
              <div class="section-title">
                {/* <span>Our services</span> */}
                <h2>Our services</h2>
              </div>
            </div>
            <div class="col-lg-4 col-md-4 col-sm-6">
              <div class="services__btn">
                <a
                  href="#"
                  class="primary-btn"
                  onClick={() => {
                    navigate("/contact");
                  }}
                >
                  Contact us
                </a>
              </div>
            </div>
          </div>

          <div className="services-grid">
            <Link to="/treatment/allergic-rhinitis-dust-allergy/">
              <div className="services-card ">
                <img
                  src={services1}
                  alt="Allergic rhinitis and dust allergy relief homeopathy"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Allergic Rhinitis</h3>

                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={16} />
                </div>
              </div>
            </Link>
            <Link to="/treatment/pediatric-homeopathy-child-healthcare/">
              <div className="services-card">
                <img
                  src={services2}
                  alt="Safe pediatric homeopathy for children's immunity"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Child Healthcare Problems</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>
            <Link to="/treatment/lumbar-spondylosis">
              <div className="services-card">
                <img src={services3} alt="Lumber Spondylosis" loading="lazy" width="360" height="240" />
                <h3 className="service-title">Lumber Spondylosis</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>
            <Link to="/treatment/lifestyle-disorders-diabetes-hypertension/">
              <div className="services-card">
                <img
                  src={services4}
                  alt="Homeopathic management for diabetes and hypertension"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Life style Disorders</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>

            <Link to="/treatment/trigeminal-neuralgia-nerve-pain/">
              <div className="services-card">
                <img
                  src={services5}
                  alt="Trigeminal neuralgia nerve pain relief homeopathy"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Trigeminal Neuralgia</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>

            <Link to="/treatment/joint-pain-arthritis-homeopathy/">
              <div className="services-card">
                <img
                  src={services6}
                  alt="Homeopathic treatment for joint and knee pain"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Joint Pains</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>
            <Link to="/treatment/chronic-sinusitis-relief-homeopathy/">
              <div className="services-card">
                <img
                  src={services7}
                  alt="Sinusitis relief without surgery homeopathy"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Sinusitis</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>
            <Link to="/treatment/adenoid-hypertrophy-children-homeopathy/">
              <div className="services-card">
                <img
                  src={services8}
                  alt="Adenoid hypertrophy treatment for kids without surgery"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Adenoid Hypertrophy</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>
            <Link to="/treatment/cervical-spondylosis-neck-pain/">
              <div className="services-card">
                <img
                  src={services9}
                  alt="Cervical Spondylosis neck pain relief homeopathy"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Cervical Spondylosis</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>
            <Link to="/treatment/slip-disc-recovery-without-surgery/">
              <div className="services-card">
                <img
                  src={services10}
                  alt="Slip disc recovery without surgery homeopathy"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Slip Disc</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>
            <Link to="/treatment/homeopathy-kidney-stone-removal/">
              <div className="services-card">
                <img
                  src={services11}
                  alt="Kidney stone removal homeopathy"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Kidney Stone</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>

            <Link to="/treatment/gallbladder-stone-homeopathy/">
              <div className="services-card">
                <img
                  src={services12}
                  alt="Gallstone relief without surgery"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Gall Stone</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>
            <Link to="/treatment/ibs-irritable-bowel-syndrome-cure/">
              <div className="services-card">
                <img src={services15} alt="IBS" loading="lazy" width="360" height="240" />
                <h3 className="service-title">
                  IBS (Irritable Bowel Syndrome)
                </h3>
                <div className="next-btn2">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>

            <Link to="/treatment/asthma-management-homeopathy/">
              <div className="services-card">
                <img
                  src={services14}
                  alt="Homeopathic asthma management for children"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Asthama</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>
            <Link to="/treatment/skin-diseases-psoriasis-eczema/">
              <div className="services-card">
                <img
                  src={services13}
                  alt="Homeopathic treatment for Psoriasis and Acne"
                  loading="lazy"
                  width="360"
                  height="240"
                />
                <h3 className="service-title">Skin Complaints</h3>
                <div className="next-btn">
                  {/* <span>Next</span> */}
                  <AiOutlineArrowRight size={20} />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section End  */}

      {/* about us section */}
      <section
        className="py-5 bg-light bg-custom-importan "
        id="about"
        style={{ backgroundColor: "#e7ecf5 !important" }}
      >
        <div className="container-fluid">
          {/* <div className="text-center mt-1">
          <h2 className="fw-bold text-primary mb-5">About Us</h2>
          </div> */}
          <div className="row align-items-center g-3">
            {/* Image Column */}
            <div className="col-lg-6 responsive-about-img-col">
              <img
                src={aboutImage}
                style={{
                  height: "80vh",
                  boxShadow: "none",
                  objectFit: "contain",
                  objectPosition: "center",
                }}
                alt="About Kanishq Hospital"
                className="img-fluid rounded-4  w-100 responsive-about-img"
                loading="lazy"
                width="720"
                height="900"
              />
            </div>

            {/* Content Column */}
            <div className="col-lg-6 px-3 px-lg-5">
              <hr
                className=" border-2 opacity-100 mb-3"
                style={{ width: "60px", borderColor: "#258D78" }}
              />

              <h2 className="fw-bold text-dark mb-3 abouth1">
                About Kanishk Homeopathy
              </h2>
              <p className="text-muted mb-4">
                Kanishk Homeopathy is committed to delivering high-quality,
                compassionate healthcare. Our team of highly skilled medical
                professionals and patient-first approach make us a trusted name
                in medical care.
              </p>
              <p className="text-muted mb-4">
                From routine we provide a full spectrum of care in a comfortable
                and modern environment. Your health is our priority, and we
                strive every day to exceed your expectations.
              </p>
              {/* <a
    onClick={() => navigate('/about')}  
    style={{color:"white"}}
        className="btn btn-primary px-4 py-2 rounded-pill shadow-sm"
      >
        Learn More
      </a> */}
              <div className="d-flex align-items-center mb-3">
                <button
                  className="primary-btn normal-btn rounded-pill shadow-sm"
                  onClick={() => navigate("/about")}
                >
                  Learn More
                </button>

                <img
                  src={google}
                  alt="Google Reviews"
                  className="ms-3"
                  width="180"
                  height="72"
                  style={{
                    height: "10vh",
                    width: "auto",
                    objectFit: "contain",
                  }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Homeopathy vs Allopathy Section */}

      <section className="comparison-section py-5">
        <div className="container-fluid">
          <div className="text-center mb-5">
            <span className="comparison-tagline">Treatment Comparison</span>
            <h2 className="comparison-title">
              Homeopathy <span className="text-vs">vs</span> Allopathy
            </h2>
            <p className="comparison-subtitle">
              Choose the treatment approach that suits your health needs
            </p>
          </div>

          <div className="row g-4 justify-content-center position-relative">
            <div className="vs-badge-wrapper d-none d-lg-flex">
              <div className="vs-badge">VS</div>
            </div>

            <div className="col-lg-5">
              <div className="premium-comparison-card card-homeo h-100">
                <div className="card-header-icon">
                  <FaSpa />
                </div>
                <h3 className="card-title">Homeopathy</h3>
                <p className="card-desc">
                  The gentle, natural path to permanent healing and root cause
                  treatment.
                </p>
                <ul className="comparison-list">
                  <li>
                    <FaCheckCircle className="check-icon" /> Natural & holistic
                    treatment
                  </li>
                  <li>
                    <FaCheckCircle className="check-icon" /> Treats the root
                    cause
                  </li>
                  <li>
                    <FaCheckCircle className="check-icon" /> No harmful side
                    effects
                  </li>
                  <li>
                    <FaCheckCircle className="check-icon" /> Personalized
                    medicines
                  </li>
                  <li>
                    <FaCheckCircle className="check-icon" /> Safe for children &
                    elderly
                  </li>
                  <li>
                    <FaCheckCircle className="check-icon" /> Long-term healing
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="premium-comparison-card card-allo h-100">
                <div className="card-header-icon">
                  <FaUserMd />
                </div>
                <h3 className="card-title">Allopathy</h3>
                <p className="card-desc">
                  Conventional medicine focused on quick symptom relief and
                  emergency care.
                </p>
                <ul className="comparison-list list-allo">
                  <li>
                    <FaCheckCircle className="info-icon" /> Quick symptom relief
                  </li>
                  <li>
                    <FaCheckCircle className="info-icon" /> Strong chemical
                    medicines
                  </li>
                  <li>
                    <FaCheckCircle className="info-icon" /> Possible side
                    effects
                  </li>
                  <li>
                    <FaCheckCircle className="info-icon" /> Focuses on symptoms
                  </li>
                  <li>
                    <FaCheckCircle className="info-icon" /> Not personalized
                  </li>
                  <li>
                    <FaCheckCircle className="info-icon" /> Best for emergencies
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works-section py-5">
        <div className="container-fluid">
          <div className="text-center mb-5">
            <span className="how-it-works-tag">Simple Process</span>
            <h2 className="how-it-works-title">How It Works</h2>
            <p className="how-it-works-subtitle">
              A clear 3-step journey from first visit to personalized care.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            <div className="col-md-4">
              <div className="how-it-works-card h-100">
                <div className="how-step-badge">01</div>
                <div className="how-step-icon">
                  <FaUserMd />
                </div>
                <h3>Consultation</h3>
                <p>
                  We understand your symptoms, history, lifestyle, and current
                  concerns in detail.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="how-it-works-card h-100">
                <div className="how-step-badge">02</div>
                <div className="how-step-icon">
                  <MdFaceRetouchingNatural />
                </div>
                <h3>Personalized Treatment</h3>
                <p>
                  The doctor suggests a treatment plan based on your condition
                  and body response.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="how-it-works-card h-100">
                <div className="how-step-badge">03</div>
                <div className="how-step-icon">
                  <GiHumanPyramid />
                </div>
                <h3>Follow-up & Recovery</h3>
                <p>
                  We track progress, adjust care when needed, and support you
                  until recovery moves forward.
                </p>
              </div>
            </div>
          </div>

          <div className="how-it-works-footer mt-4">
            <FaCheckCircle className="me-2" />
            <span>Safe, structured, and focused on long-term healing.</span>
          </div>
        </div>
      </section>

      {/* Patient Results Section */}
      <section className="patient-results-section py-5 bg-white">
        <div className="container-fluid">
          <div className="text-center mb-5">
            <span className="patient-results-tag">Real Results</span>
            <h2 className="patient-results-title">Patient Success Stories</h2>
            <p className="patient-results-subtitle">
              Genuine recovery journeys from our patients treated with homeopathy
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            <div className="col-lg-4 col-md-6">
              <div className="patient-result-card h-100">
                <div className="result-header">
                  <div className="patient-initials">R.K.</div>
                  <div className="result-badge">
                    <FaCheckCircle className="me-1" />
                    Verified
                  </div>
                </div>
                <h3 className="condition-name">Sciatica Pain</h3>
                <div className="result-stats">
                  <div className="stat-item">
                    <span className="stat-label">Treatment Duration</span>
                    <span className="stat-value">3 Months</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Pain Relief</span>
                    <span className="stat-value success">90%</span>
                  </div>
                </div>
                <p className="result-description">
                  Chronic lower back and leg pain significantly reduced. Now able to walk and work without discomfort.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="patient-result-card h-100">
                <div className="result-header">
                  <div className="patient-initials">M.S.</div>
                  <div className="result-badge">
                    <FaCheckCircle className="me-1" />
                    Verified
                  </div>
                </div>
                <h3 className="condition-name">Kidney Stone</h3>
                <div className="result-stats">
                  <div className="stat-item">
                    <span className="stat-label">Treatment Duration</span>
                    <span className="stat-value">4 Months</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Stone Dissolved</span>
                    <span className="stat-value success">100%</span>
                  </div>
                </div>
                <p className="result-description">
                  7mm kidney stone dissolved naturally without surgery. No pain or recurrence in follow-up scans.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="patient-result-card h-100">
                <div className="result-header">
                  <div className="patient-initials">P.G.</div>
                  <div className="result-badge">
                    <FaCheckCircle className="me-1" />
                    Verified
                  </div>
                </div>
                <h3 className="condition-name">Chronic Sinusitis</h3>
                <div className="result-stats">
                  <div className="stat-item">
                    <span className="stat-label">Treatment Duration</span>
                    <span className="stat-value">5 Months</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Symptom Relief</span>
                    <span className="stat-value success">85%</span>
                  </div>
                </div>
                <p className="result-description">
                  Frequent sinus infections stopped. Breathing improved significantly with no antibiotic dependency.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="patient-result-card h-100">
                <div className="result-header">
                  <div className="patient-initials">A.V.</div>
                  <div className="result-badge">
                    <FaCheckCircle className="me-1" />
                    Verified
                  </div>
                </div>
                <h3 className="condition-name">Allergic Rhinitis</h3>
                <div className="result-stats">
                  <div className="stat-item">
                    <span className="stat-label">Treatment Duration</span>
                    <span className="stat-value">6 Months</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Allergy Control</span>
                    <span className="stat-value success">95%</span>
                  </div>
                </div>
                <p className="result-description">
                  Constant sneezing and nasal blockage resolved. No more seasonal allergy triggers or medications needed.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="patient-result-card h-100">
                <div className="result-header">
                  <div className="patient-initials">S.T.</div>
                  <div className="result-badge">
                    <FaCheckCircle className="me-1" />
                    Verified
                  </div>
                </div>
                <h3 className="condition-name">IBS (Irritable Bowel Syndrome)</h3>
                <div className="result-stats">
                  <div className="stat-item">
                    <span className="stat-label">Treatment Duration</span>
                    <span className="stat-value">4 Months</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Digestive Relief</span>
                    <span className="stat-value success">88%</span>
                  </div>
                </div>
                <p className="result-description">
                  Chronic bloating and abdominal discomfort greatly reduced. Digestion normalized with better quality of life.
                </p>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="patient-result-card h-100">
                <div className="result-header">
                  <div className="patient-initials">N.K.</div>
                  <div className="result-badge">
                    <FaCheckCircle className="me-1" />
                    Verified
                  </div>
                </div>
                <h3 className="condition-name">Cervical Spondylosis</h3>
                <div className="result-stats">
                  <div className="stat-item">
                    <span className="stat-label">Treatment Duration</span>
                    <span className="stat-value">5 Months</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Neck Pain Relief</span>
                    <span className="stat-value success">92%</span>
                  </div>
                </div>
                <p className="result-description">
                  Severe neck stiffness and shoulder pain relieved. Improved mobility and no need for painkillers anymore.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center mt-5">
            <p className="text-muted mb-3">
              <FaCheckCircle className="text-success me-2" />
              All results are based on actual patient outcomes with proper homeopathic treatment
            </p>
            <Link
              className="btn btn-primary btn-lg px-5"
              to="/"
              state={{ scrollTo: "appointment-form" }}
              style={{background: "#258D78"}}
            >
              Start Your Recovery Journey
            </Link>
          </div>
        </div>
      </section>

      {/* Team Section Begin  */}
      {/* <section class="team spad">
        <div class="container">
            <div class="row">
                <div class="col-lg-12 text-center">
                    <div class="section-title">
                        <span>Our Team</span>
                        <h2>Our Expert Doctors</h2>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-lg-4 col-md-6 col-sm-6">
                    <div class="team__item">
                        <img src={team1} alt="" loading="lazy" width="360" height="420"/>
                        <h5>Caroline Grant</h5>
                        <span>Plastic surgeon</span>
                        <div class="team__item__social">
                        <Link to="/">

                        <FaFacebook />
                      </Link>
                      <Link to="/">
                        <FaTwitter />
                      </Link>
                      <Link to="/">
                        <FaInstagram />
                      </Link>
                      <Link to="/">
                        <FaDribbble />
                      </Link>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6 col-sm-6">
                    <div class="team__item">
                        <img src={team2} alt="" loading="lazy" width="360" height="420"/>
                        <h5>Dr. Maria Angel</h5>
                        <span>Plastic surgeon</span>
                        <div class="team__item__social">
                        <Link to="/">
                            <FaFacebook />
                          </Link>
                          <Link to="/">
                            <FaTwitter />
                          </Link>
                          <Link to="/">
                            <FaInstagram />
                          </Link>
                          <Link to="/">
                            <FaDribbble />
                          </Link>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6 col-sm-6">
                    <div class="team__item">
                        <img src={team3} alt="" loading="lazy" width="360" height="420"/>
                        <h5>Nathan Mullins</h5>
                        <span>Plastic surgeon</span>
                        <div class="team__item__social">
                            <Link to="/">
                            <FaFacebook />
                          </Link>
                          <Link to="/">
                            <FaTwitter />
                          </Link>
                          <Link to="/">
                            <FaInstagram />
                          </Link>
                          <Link to="/">
                            <FaDribbble />
                          </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section> */}
      {/* Team Section End */}

      {/* testomonial section start*/}

      <section className="testimonials spad py-5 bg-light mb-3">
        <div className="container-fluid testomonial-section">
          <div className="section-title text-center mb-5">
            <span className="text-uppercase text-muted">Testimonials</span>
            <h2 className="fw-bold">Happy clients</h2>
          </div>

          <Slider {...settings}>
            {testimonials.map((t, i) => (
              <div key={i}>
                <div className="row justify-content-center">
                  <div className="col-md-10 col-lg-12">
                    <div
                      className="p-3"
                      style={{ padding: "40px 40px 30px 40px" }}
                    >
                      <div
                        className="bg-white rounded shadow p-4 h-100"
                        style={{ borderRadius: "12px", width: "100%" }}
                      >
                        <div className="d-flex align-items-center justify-content-between mb-3">
                          <div className="d-flex align-items-center mt-3">
                            <div
                              className="bg-info text-white d-flex align-items-center justify-content-center me-3"
                              style={{
                                width: "60px",
                                height: "60px",
                                borderRadius: "50%",
                                fontSize: "20px",
                              }}
                            >
                              <FaQuoteLeft />
                            </div>
                            <div>
                              <h3 className="mb-0 fw-bold fs-5">{t.name}</h3>
                              <small className="text-muted">{t.role}</small>
                            </div>
                          </div>
                          <div className="text-warning d-flex">
                            {[...Array(5)].map((_, i) => (
                              <FaStar key={i} />
                            ))}
                          </div>
                        </div>
                        <hr />
                        <p className="text-secondary mb-3">{t.text}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>
      {/* testomonial sections end  */}

      <div className="homeopathy-quote-section light">
        <div className="homeopathy-quote-card">
          <h2 className="quote-text">
            "The highest ideal of cure is rapid, gentle <br />
            and permanent restoration of health."
          </h2>
          <p className="quote-author">
            Dr. Kapil Singh <br />
            <span>Founder of Homeopathy</span>
          </p>
        </div>
      </div>

      {/* Gallery Begin  */}

      <div class="gallery">
        <div className="section-title text-center mb-4">
          <h2>Our Gallery</h2>
        </div>
        <div className="d-flex justify-content-end mb-2">
          <Link to="gallery" className="btn btn-outline-dark">
            View More →
          </Link>
        </div>
        <div class="gallery__container">
          <div class="grid-sizer"></div>
          <div
            class="gc__item set-bg"
            style={{
              backgroundImage: `url(${gallery1})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "250px",
              position: "relative",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <a
              href={gallery1}
              className="image-popup"
              aria-label="Open gallery image 1"
              style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                color: "#fff",
                fontSize: "24px",
              }}
            >
              <FaSearchPlus />
            </a>
          </div>
          <div
            class="gc__item set-bg"
            style={{
              backgroundImage: `url(${gallery2})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "250px",
              position: "relative",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <a
              href={gallery2}
              className="image-popup"
              aria-label="Open gallery image 2"
              style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                color: "#fff",
                fontSize: "24px",
              }}
            >
              <FaSearchPlus />
            </a>
          </div>
          <div
            class="gc__item set-bg"
            style={{
              backgroundImage: `url(${gallery3})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "250px",
              position: "relative",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <a
              href={gallery3}
              className="image-popup"
              aria-label="Open gallery image 3"
              style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                color: "#fff",
                fontSize: "24px",
              }}
            >
              <FaSearchPlus />
            </a>{" "}
          </div>
          <div
            class="gc__item gc__item__large set-bg"
            style={{
              backgroundImage: `url(${gallery4})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "250px",
              position: "relative",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <a
              href={gallery4}
              className="image-popup"
              aria-label="Open gallery image 4"
              style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                color: "#fff",
                fontSize: "24px",
              }}
            >
              <FaSearchPlus />
            </a>{" "}
          </div>
          <div
            class="gc__item set-bg"
            style={{
              backgroundImage: `url(${gallery5})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "250px",
              position: "relative",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <a
              href={gallery5}
              className="image-popup"
              aria-label="Open gallery image 5"
              style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                color: "#fff",
                fontSize: "24px",
              }}
            >
              <FaSearchPlus />
            </a>{" "}
          </div>
          <div
            class="gc__item set-bg"
            style={{
              backgroundImage: `url(${gallery6})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "250px",
              position: "relative",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <a
              href={gallery6}
              className="image-popup"
              aria-label="Open gallery image 6"
              style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                color: "#fff",
                fontSize: "24px",
              }}
            >
              <FaSearchPlus />
            </a>{" "}
          </div>
          <div
            class="gc__item set-bg"
            style={{
              backgroundImage: `url(${gallery7})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "250px",
              position: "relative",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <a
              href={gallery7}
              className="image-popup"
              aria-label="Open gallery image 7"
              style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                color: "#fff",
                fontSize: "24px",
              }}
            >
              <FaSearchPlus />
            </a>{" "}
          </div>
          <div
            class="gc__item set-bg"
            style={{
              backgroundImage: `url(${gallery8})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "250px",
              position: "relative",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <a
              href={gallery1}
              className="image-popup"
              aria-label="Open gallery image 8"
              style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                color: "#fff",
                fontSize: "24px",
              }}
            >
              <FaSearchPlus />
            </a>{" "}
          </div>
        </div>
      </div>
      {/* Gallery End  */}

      {/* Faq start */}
      <HomeopathyFAQ />

      {/* Faq end */}
    </>
  );
};

export default Testimonials;
