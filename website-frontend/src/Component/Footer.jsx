import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/brand/kanishkhlogofinal-removebg-preview.webp";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaDribbble,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FiClock } from "react-icons/fi";

const Footer = () => {
  const navigate = useNavigate();

  const [pushToBottom, setPushToBottom] = useState(false);

  const checkContentHeight = () => {
    const bodyHeight = document.body.scrollHeight;
    const viewportHeight = window.innerHeight;
    setPushToBottom(bodyHeight <= viewportHeight);
  };

  useEffect(() => {
    checkContentHeight(); // Initial check

    // Listen to DOM changes
    const observer = new MutationObserver(() => {
      checkContentHeight();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    });

    // Also listen for window resizes

    window.addEventListener("resize", checkContentHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", checkContentHeight);
    };
  }, []);

  const scrollToForm = () => {
    const formSection = document.getElementById("appointment-form");
    if (formSection) {
      formSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer class="footer">
      <div class="footer__top">
        <div class="container-fluid">
          <div class="row" style={{ marginTop: "" }}>
            <div class="col-lg-7 col-md-4">
              <div class="footer__logo">
                <Link to="/">
                  <img
                    src={logo}
                    alt="Kanishk Homeopathy logo"
                    width="180"
                    height="120"
                    style={{
                      height: "17vh",
                      filter: "brightness(1.5) contrast(0.85) saturate(1.5)",
                    }}
                    loading="lazy"
                  />
                </Link>
              </div>
            </div>
            <div
              class="col-lg-5 col-md-8"
              style={{ float: "right", marginTop: "-5%" }}
            >
              <div class="footer__newslatter mb-5">
                <form action="#">
                  <label className="visually-hidden" htmlFor="footer-email">
                    Email address
                  </label>
                  <input id="footer-email" type="email" placeholder="Email" />
                  <button type="submit" class="site-btn">
                    Subscribe
                  </button>
                </form>
              </div>

              {/* <div class="col-lg-4 col-md-12"> */}
              <div class="footer__social">
                <Link
                  to="https://www.facebook.com/share/1KJyVYm5iv/"
                  target="_blank"
                  aria-label="Kanishk Homeopathy on Facebook"
                >
                  <FaFacebook />
                </Link>
                {/* <Link to="/">
            <FaTwitter />
          </Link> */}
                <Link
                  to="https://www.instagram.com/kanishk_homeopathy/"
                  target="_blank"
                  aria-label="Kanishk Homeopathy on Instagram"
                >
                  <FaInstagram />
                </Link>
                <Link
                  to="https://wa.me/9548489614?text=Hello,%20I%20would%20like%20to%20request%20a%20consultation%20at%20Kanishk%20Homeopathy.%20Could%20you%20please%20share%20the%20available%20slots?"
                  target="_blank"
                  aria-label="Chat with Kanishk Homeopathy on WhatsApp"
                >
                  <FaWhatsapp />
                </Link>
                <Link
                  to="https://www.youtube.com/@KanishkHomeopathy"
                  target="_blank"
                  aria-label="Kanishk Homeopathy on YouTube"
                >
                  <FaYoutube />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="container-fluid ps-lg-5">
        <div class="row ps-lg-5">
          <div class="col-lg-3 col-md-3 col-sm-6 ">
            <div class="footer__widget">
              <h5>Links</h5>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>

                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <Link to="/gallery">Gallery</Link>
                </li>

                <li>
                  <Link to="/contact">Contact</Link>
                </li>
                <li>
                  <Link to="/kanishqterms-codition">T&C</Link>
                </li>
                <li>
                  <Link to="/privacy-policy">Privacy Policy</Link>
                </li>
                <li>
                  <Link
                    to="/"
                    state={{ scrollTo: "appointment-form" }}
                    className="text-white text-decoration-none"
                  >
                    Book Appointment
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          {/* <div class="col-lg-2 col-md-3 col-sm-6"> */}
          {/* <div class="footer__widget">
                 <h5>Quick links</h5>
                 <ul>
                 <li><Link to="/">Book Appointment</Link></li>
  <li><Link to="/">Online Consultation</Link></li>
  <li><Link to="/">Homeopathy Treatments</Link></li>
  <li><Link to="/">Face & Neck</Link></li>
  <li><Link to="/">Fat Reduction</Link></li>

                 </ul>
             </div> */}
          {/* </div> */}
          <div class="col-lg-4 col-md-6 col-sm-6">
            <div class="footer__address">
              <h5>Contact Us</h5>

              <ul className="list-unstyled">
                <li>
                  <FaMapMarkerAlt className="me-2" />
                  Shop no. FF-20, Galleria Market, Gaur City 2, Greater Noida, Ghaziabad, Uttar Pradesh 201009
                </li>
                <li>
                  <FaMapMarkerAlt className="me-2" />
                  Shop 37, 1st Floor, Palm Street Shopping Complex, Greater
                  Noida West, U.P - 201009
                </li>
                <li>
                  <FaPhone className="me-2" />
                  +91 9548489614
                </li>
                <li>
                  <FaEnvelope className="me-2" />
                  Dr.kapilsingh@yahoo.in
                </li>
              </ul>
            </div>
          </div>
          <div class="col-lg-4 col-md-12 col-sm-6">
            <div className="footer__map">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14012.25096404627!2d77.4235!3d28.6074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ceffc2e7b8b7d%3A0x1ad8718ad37a42f0!2sGaur%20City%20Galleria%2C%20Gaur%20City%202%2C%20Sector%204%2C%20Greater%20Noida%2C%20Uttar%20Pradesh%20201009!5e0!3m2!1sen!2sin!4v1727102170000!5m2!1sen!2sin"
                height="190"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Gaur City Galleria Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
      <div class="footer__copyright">
        <div class="container-fluid">
          <div class="row">
            <div class="col-lg-12 text-center ">
              <div class="footer__copyright__text w-100">
                <p>
                  Copyright &copy;{" "}
                  <script>document.write(new Date().getFullYear());</script>{" "}
                  Kanishk Homeopathy. All rights reserved.
                </p>
              </div>
            </div>
            {/* <div class="col-lg-12">
                 <ul>
                     <li>All Rights Reserved</li>
                     <li>Terms & Use</li>
                     <li>Privacy Policy</li>
                 </ul>
             </div> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
