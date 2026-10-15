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
  FaStar,
} from "react-icons/fa";
import qrCodeImg from "../assets/images/WhatsApp Image 2026-09-21 at 1.29.09 PM.jpeg";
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
          <div className="col-lg-3 col-md-4 col-sm-6">
            <div className="footer__widget">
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

          <div className="col-lg-5 col-md-5 col-sm-12">
            <div className="footer__address">
              <h5>Our Locations</h5>
              <ul className="list-unstyled">
                <li style={{ marginBottom: "25px" }}>
                  <div className="d-flex align-items-start">
                    <FaMapMarkerAlt
                      className="me-2 mt-1 flex-shrink-0"
                      style={{ color: "#258D78", fontSize: "18px" }}
                    />
                    <div>
                      <div style={{ color: "#c4c4c4", fontSize: "14px", lineHeight: "1.6" }}>
                        Shop no. FF-20, Galleria Market, Gaur City 2, Greater Noida, Ghaziabad, Uttar Pradesh 201009
                      </div>
                      <a
                        href="https://www.google.com/maps/place/KANISHK+HOMEOPATHY/@28.619122,77.4234468,21z/data=!4m9!1m2!2m1!1sShop+no.+FF-20,+Galleria+Market,+Gaur+City+2,+Greater+Noida,+Ghaziabad,+Uttar+Pradesh+201009!3m5!1s0x390cefd1d4fd849b:0x5fc787beb79b5299!8m2!3d28.6191355!4d77.4236895!16s%2Fg%2F11f8nr0hk1?entry=ttu&g_ep=EgoyMDI2MDkxNi4wIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm text-white mt-2 d-inline-flex align-items-center gap-2"
                        style={{
                          backgroundColor: "#258D78",
                          borderColor: "#258D78",
                          fontSize: "13px",
                          fontWeight: "500",
                          padding: "6px 14px",
                          borderRadius: "4px",
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1b6d5c")}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#258D78")}
                      >
                        <FaMapMarkerAlt /> Open Location
                      </a>
                    </div>
                  </div>
                </li>
                <li style={{ marginBottom: "0" }}>
                  <div className="d-flex align-items-start">
                    <FaMapMarkerAlt
                      className="me-2 mt-1 flex-shrink-0"
                      style={{ color: "#258D78", fontSize: "18px" }}
                    />
                    <div>
                      <div style={{ color: "#c4c4c4", fontSize: "14px", lineHeight: "1.6" }}>
                        Shop 37, 1st Floor, Palm Street Shopping Complex, Greater Noida West, U.P - 201009
                      </div>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Shop+37,+1st+Floor,+Palm+Street+Shopping+Complex,+Greater+Noida+West,+Uttar+Pradesh+201009"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm text-white mt-2 d-inline-flex align-items-center gap-2"
                        style={{
                          backgroundColor: "#258D78",
                          borderColor: "#258D78",
                          fontSize: "13px",
                          fontWeight: "500",
                          padding: "6px 14px",
                          borderRadius: "4px",
                          transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1b6d5c")}
                        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#258D78")}
                      >
                        <FaMapMarkerAlt /> Open Location
                      </a>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-4 col-md-3 col-sm-6">
            <div className="footer__address">
              <h5>Contact Us</h5>
              <ul className="list-unstyled">
                <li style={{ marginBottom: "22px" }}>
                  <a
                    href="tel:+919548489614"
                    className="text-decoration-none d-inline-flex align-items-center"
                    style={{ color: "#c4c4c4" }}
                  >
                    <FaPhone className="me-2" style={{ color: "#258D78", fontSize: "16px" }} />
                    +91 9548489614
                  </a>
                </li>
                <li style={{ marginBottom: "0" }}>
                  <a
                    href="mailto:Dr.kapilsingh@yahoo.in"
                    className="text-decoration-none d-inline-flex align-items-center"
                    style={{ color: "#c4c4c4" }}
                  >
                    <FaEnvelope className="me-2" style={{ color: "#258D78", fontSize: "16px" }} />
                    Dr.kapilsingh@yahoo.in
                  </a>
                </li>
              </ul>

              {/* Rate Us / Google Review QR Code */}
              <div className="mt-4 pt-1">
                <h5 style={{ marginBottom: "12px", fontSize: "18px" }}>Rate Us</h5>
                <div
                  className="p-2 d-inline-block"
                  style={{
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    borderRadius: "10px",
                  }}
                >
                  <div
                    className="bg-white rounded-3 p-2 d-inline-block shadow-sm"
                    style={{ lineHeight: 0 }}
                  >
                    <img
                      src={qrCodeImg}
                      alt="Rate Us on Google - QR Code"
                      width="165"
                      height="165"
                      style={{
                        width: "165px",
                        height: "165px",
                        objectFit: "contain",
                        borderRadius: "8px",
                        display: "block",
                      }}
                      loading="lazy"
                    />
                  </div>
                  <div className="d-flex align-items-center justify-content-between mt-2 px-1">
                    {/* <span style={{ fontSize: "13px", color: "#e2e8f0", fontWeight: "500" }}>
                      Google Review
                    </span> */}
                    {/* <div
                      className="d-flex align-items-center ms-2"
                      style={{ color: "#FBBC05", fontSize: "12px", gap: "2px" }}
                    >
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                    </div> */}
                  </div>
                </div>
              </div>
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
