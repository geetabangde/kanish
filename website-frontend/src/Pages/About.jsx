import React from 'react'
import { FaPlay ,FaCheckCircle ,FaQuoteLeft, FaStar } from 'react-icons/fa';
// import Slider from 'react-slick';
// import team1 from '../assets/img/team/team-1.webp';
// import team2 from '../assets/img/team/team-2.webp';
// import team3 from '../assets/img/team/team-3.webp';
import Aboutbg from '../assets/img/breadcrumb-bg.webp';
import aboutImage from '../assets/img/aboutpic.webp'; 
import AboutSection from "../Component/aboutvideo.jsx"
import SEO from "../Component/SEO.jsx"

import { Link } from 'react-router-dom';

export const About = () => {


    // const testimonials = [
    //     {
    //       name: 'Catanis Greimar',
    //       role: 'Businesswoman',
    //       text: 'Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis ut labore et dolore magna aliqua accumsan lacus vel facilisis.',
    //     },
    //     {
    //       name: 'Catanis Greimar',
    //       role: 'Businesswoman',
    //       text: 'Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis ut labore et dolore magna aliqua accumsan lacus vel facilisis.',
    //     },
    //     {
    //       name: 'Catanis Greimar',
    //       role: 'Businesswoman',
    //       text: 'Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis ut labore et dolore magna aliqua accumsan lacus vel facilisis.',
    //     },
    //     {
    //       name: 'Catanis Greimar',
    //       role: 'Businesswoman',
    //       text: 'Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis ut labore et dolore magna aliqua accumsan lacus vel facilisis.',
    //     },
    //     {
    //       name: 'Catanis Greimar',
    //       role: 'Businesswoman',
    //       text: 'Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis ut labore et dolore magna aliqua accumsan lacus vel facilisis.',
    //     },
    //     {
    //       name: 'Catanis Greimar',
    //       role: 'Businesswoman',
    //       text: 'Quis ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis ut labore et dolore magna aliqua accumsan lacus vel facilisis.',
    //     },
    //   ];
  
    
  // const settings = {
  //   dots: true,
  //   infinite: true,
  //   speed: 500,
  //   centerPadding: "10%",
  //   slidesToShow: 2.65, // You can change this for responsiveness
  //   slidesToScroll: 1,
  //   autoplay: true,
  //   autoplaySpeed: 3000,
  //   responsive: [
  //         {
  //       breakpoint: 1000,
  //       settings: {
  //         slidesToShow: 2
  //       }
  //     },
  //     {
  //       breakpoint: 1200,
  //       settings: {
  //         slidesToShow: 2.65
  //       }
  //     },
  //     {
  //       breakpoint: 768,
  //       settings: {
  //         slidesToShow: 1
  //       }
  //     }
  //   ]
  // };

      


  return (
<>
  <SEO
    title="About Kanishk Homeopathy | Trusted Homeopathy Clinic Since 2005"
    description="Kanishk Homeopathy has been providing gentle, effective and holistic homeopathic care since 2005. Learn about our mission, doctors and healing approach."
    keywords="Kanishk Homeopathy, Homeopathic Doctor Noida, Best Homeopathy Clinic, Natural Treatment , Homeopathy"
    canonical="https://www.kanishkhomeopathy.com/about"
    jsonLd={[
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://kanishkhomeopathy.com/" },
          { "@type": "ListItem", "position": 2, "name": "About", "item": "https://kanishkhomeopathy.com/about" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "Physician",
        "name": "Dr. Kapil Singh",
        "description": "BHMS, MD",
        "medicalSpecialty": "Homeopathic",
        "url": "https://kanishkhomeopathy.com",
        "telephone": "+91-9548489614",
        "email": "Dr.kapilsingh@yahoo.in"
      },
      {
        "@context": "https://schema.org",
        "@type": "MedicalOrganization",
        "name": "Kanishk Homeopathy",
        "medicalSpecialty": "Homeopathic Medicine",
        "url": "https://kanishkhomeopathy.com",
        "hasMap": "https://maps.google.com/?cid=1234567890",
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
          { "@type": "MedicalTherapy", "name": "Cervical Spondylosis Treatment" },
          { "@type": "MedicalTherapy", "name": "Lumbar Spondylosis Treatment" },
          { "@type": "MedicalTherapy", "name": "Trigeminal Neuralgia Treatment" },
          { "@type": "MedicalTherapy", "name": "Slip Disc Treatment" },
          { "@type": "MedicalTherapy", "name": "Gall Stone Treatment" },
          { "@type": "MedicalTherapy", "name": "Fistula-in-Ano Treatment" }
        ]
      }
    ]}
  />
    {/* Breadcrumb Section Begin  */}

    <section class="breadcrumb-option spad set-bg"
     style={{
        backgroundImage: `url(${Aboutbg})`,
      
      }}>
        <div class="container">
            <div class="row">
                <div class="col-lg-12 text-center">
                    <div class="breadcrumb__text">
                        <h2>About Us</h2>
                        <div class="breadcrumb__links">
                            <Link to="/">Home</Link>
                            <span>About</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
     {/* Breadcrumb Section End  */}


      {/* About Section Begin  */}
<AboutSection/>

     {/* About Section End  */}



    {/* about us section */}
    <section className="py-5 bg-light bg-custom-importan " id="about" style={{ backgroundColor: '#e7ecf5 !important' }}>
          <div className="container-fluid">
          {/* <div className="text-center mt-1">
              <h2 className="fw-bold text-primary mb-5">About Us</h2>
              </div> */}
            <div className="row align-items-center g-3">
        {/* Content Column */}
        <div className="col-lg-6 px-3 px-lg-5">
          <hr
            className=" border-2 opacity-100 mb-3"
            style={{ width: '60px',     borderColor: "#258D78",
 }}
          />
          <h2 className="fw-bold text-dark mb-3">About Kanishk  Homeopathy</h2>
          <p className="text-muted mb-4">
            Kanishk  Homeopathy is committed to delivering high-quality, compassionate healthcare.
            Our team of highly skilled medical professionals and
            patient-first approach make us a trusted name in medical care.
          </p>
          <p className="text-muted mb-4">
            From routine we provide a full spectrum
            of care in a comfortable and modern environment. Your health is our priority, and
            we strive every day to exceed your expectations.
          </p>
          {/* <a
        onClick={() => navigate('/about')}  
        style={{color:"white"}}
            className="btn btn-primary px-4 py-2 rounded-pill shadow-sm"
          >
            Learn More
          </a> */}
                <button  class="primary-btn normal-btn rounded-pill shadow-sm" onClick={() => navigate('/about')}>  Learn More</button>
        </div>
              {/* Image Column */}
               <div className="col-lg-6 responsive-about-img-col"> 
                <img src={aboutImage}
                style={{height:"80vh",boxShadow:'none',objectFit:'contain',objectPosition:'center'}}
                  alt="About Kanishq Hospital"
                  className="img-fluid rounded-4  w-100 responsive-about-img"
                 loading="lazy"/>
    
                </div> 
          
    
                </div>
              </div>
        </section>
{/* Team Section Begin  */}
{/* <section class="team spad" style={{marginTop:"-6%"}}>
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
                        <img src={team1} alt="" loading="lazy"/>
                        <h5>Dr. Anjali Verma</h5>
                        <span>Homeopathic Consultant</span>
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
                        <img src={team2} alt="" loading="lazy"/>
                        <h5>Dr. Rajeev Sharma</h5>
                        <span>Chronic Disease Specialist</span>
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
                        <img src={team3} alt="" loading="lazy"/>
                        <h5>Dr. Meera Iyer</h5>
                        <span>Women’s Health Expert</span>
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





    {/* our history section Begin */}


<section className="py-5 bg-light" id="our-history">
  <div className="container">
    <div className="text-center mb-5">
      <h4 className="fw-bold mb-3">OUR HISTORY</h4>
      <p className="text-muted">
        A legacy of healing, trust, and natural wellness through decades of dedicated service.
      </p>
    </div>

    <div className="row g-4">

      <div className="col-lg-6 col-md-6">
        <div className="services__item-about">
          <div className="services__item__text-about">
            <h5>Founded in 1993</h5>
            <p>
              Kanishk Homeopathy was founded in 1993 by my father, <br/>
              <strong> Dr. R. B. Singh</strong>, a renowned homeopathic physician.
              The journey continued when I started my own practice with a new clinic
              on <strong>29 June 2009</strong> in Modinagar, district Ghaziabad, with a
              vision to make people believe that homeopathy is the best mode of treatment
              and to become a trusted homeopathic physician in the city.
            </p>
          </div>
        </div>
      </div>

      <div className="col-lg-6 col-md-6">
        <div className="services__item-about">
          <div className="services__item__text-about">
            <h5>Early Growth & Trust</h5>
            <p>
              The first clinic in Modinagar started during a growing phase of homeopathy,
              and patient numbers were initially modest. Within a year, the practice
              began doing well, and over the next 2–3 years, Kanishk Homeopathy became
              known as the most reliable and trustworthy homeopathic center in the city.
            </p>
          </div>
        </div>
      </div>

      <div className="col-lg-6 col-md-6">
        <div className="services__item-about">
          <div className="services__item__text-about">
            <h5>Expansion Journey</h5>
            <p>
              Expansion began in <strong>2013</strong> with a second center in Muradnagar,
              followed by a clinic in <strong>Noida in 2015</strong> and another in
              <strong> Gaur City 2, Noida Extension in 2017</strong>.
              Today, Kanishk Homeopathy operates <strong>6 branches</strong> —
              2 in Modinagar, 3 in Noida Extension, and 1 in Meerut — driven by
              patient trust and the growing need for gentle and effective treatment.
            </p>
          </div>
        </div>
      </div>

      <div className="col-lg-6 col-md-6">
        <div className="services__item-about">
          <div className="services__item__text-about">
            <h5>Today & Our Mission</h5>
            <p>
              Today, Kanishk Homeopathy continues to grow every day and is actively
              expanding its presence through digital platforms. What sets us apart
              is our specialized treatment for many diseases and our unwavering mission:
              <strong> “To restore the sick to health.”</strong>
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>




    {/* our history secrion end */}

</> 

)
}




  //  <section className="py-5 bg-light" id="our-history">
  //     <div className="container">
  //       <div className="text-center mb-5">
  //         <h4 className="fw-bold mb-3">OUR HISTORY</h4>
  //         {/* <h2 className="fw-bold">Journey of Kanishq Homeopathy</h2> */}
  //         <p className="text-muted">A legacy of healing, trust, and natural wellness through decades of dedicated service.</p>
  //       </div>

  //       <div className="row g-4">
  //         {/* <div className="col-md-6">
  //           <div className="p-4 bg-white shadow rounded h-100">
  //             <h5 className="text-success">Founded in 2005</h5>
  //             <p>Started with a vision to offer holistic healing rooted in classical homeopathy. Our first clinic opened with a mission to restore natural health.</p>
  //           </div>
  //         </div> */}
  //              <div class="col-lg-6 col-md-6">
  //                             <div class="services__item-about">
              
  //                                 <div class="services__item__text-about">
  //                                      <h5 className="">Founded in 2005</h5>
  //             <p>Started with a vision to offer holistic healing rooted in classical homeopathy. Our first clinic opened with a mission to restore natural health.
  //                                     </p>
  //                                 </div>
  //                             </div>
  //                         </div>


  //                            <div class="col-lg-6 col-md-6">
  //                             <div class="services__item-about">
              
  //                                 <div class="services__item__text-about">
  //                                      <h5 className="">2010 – Growing Trust</h5>
  //             <p>Gained community trust by successfully treating chronic conditions with individualized care. Patient stories became the foundation of our growth.</p>
  //                                 </div>
  //                             </div>
  //                         </div>

  //                              <div class="col-lg-6 col-md-6">
  //                             <div class="services__item-about">
              
  //                                 <div class="services__item__text-about">
  //                                      <h5 className="">2016 – Expanded Reach</h5>
  //             <p>Opened additional branches and started offering online consultations, making natural healthcare accessible to a wider audience.</p>
  //                                 </div>
  //                             </div>
  //                         </div>
         
  //         <div class="col-lg-6 col-md-6">
  //                             <div class="services__item-about">
              
  //                                 <div class="services__item__text-about">
  //                                     <h5 className="">Today</h5>
  //             <p>Kanishk Homeopathy stands as a trusted name in natural healthcare, combining tradition with innovation to heal and empower lives across generations.</p>
  //                                 </div>
  //                             </div>
  //     </div>
  //       </div>
  //     </div>
  //   </section>
