import React, { useState } from "react";
import logo from "../assets/brand/kanishkhlogofinal.webp";
import { HeaderTreatmentDropdown } from "./HeaderTreatmentDropdown";
import { diseases } from "./treatmentMenuData";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import {
  FaFacebook,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";

const Header = () => {
  const location = useLocation();
  const { pathname } = location;

  const isActive = (path) => pathname === path;

  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };
  const handleLinkClick = () => {
    setMobileMenuOpen(false); // Close menu on link click
  };

  return (
    <div className="container-fluid p-0 sticky-header">
      <div className="header__top">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <ul className="header__top__left">
                {/* <li> <FiPhone /> 1-677-124-44227</li> */}

                <li>
                  {" "}
                  <FiMapPin /> Shop no. FF-20, Galleria Market, Gaur City 2,
                  Greater Noida, Ghaziabad, Uttar Pradesh 201009
                </li>

                {/* <li><FiClock/>   Mon to Sat 9:00am to 18:00pm</li> */}
              </ul>
            </div>
            <div className="col-lg-4">
              <div className="header__top__right">
                <Link
                  to="https://www.facebook.com/share/1KJyVYm5iv/"
                  target="blank"
                  aria-label="Kanishk Homeopathy on Facebook"
                >
                  <FaFacebook />
                </Link>
                {/* <Link to="/">
            <FaTwitter />
          </Link> */}
                <Link
                  to="https://www.instagram.com/kanishk_homeopathy/"
                  target="blank"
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

                {/* <Link to="/">
            <FaDribbble />
          </Link> */}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="header-main-row d-flex justify-content-between align-items-center px-3 py-2">
          {/* Logo (Left) */}
          <div className="header__logo">
            <Link to="/">
              <img src={logo} alt="Kanishk Homeopathy logo" className="heder_logo1" width="180" height="72" />
            </Link>
          </div>

          <div className="col-6 col-lg-10 d-flex justify-content-end align-items-center">
            <div className={`header__menu__option d-none d-lg-block`}>
              <nav className="header__menu">
                <ul>
                  <li className={isActive("/") ? "active" : ""}>
                    <Link to="/">Home</Link>
                  </li>
                  <li className={isActive("/about") ? "active" : ""}>
                    <Link to="/about">About</Link>
                  </li>
                  <li className={isActive("/contact") ? "active" : ""}>
                    <Link to="/contact">Get in touch</Link>
                  </li>
                  <li className={isActive("/news") ? "active" : ""}>
                    <Link to="/news">Health Blog</Link>
                  </li>
                  <HeaderTreatmentDropdown />
                  {/* <li className={isActive('/kanishqterms-codition') ? 'active' : ''}><Link to="/kanishqterms-codition">T&C</Link></li>
      <li className={isActive('/privacy-policy') ? 'active' : ''}><Link to="/privacy-policy">Privacy Policy</Link></li> */}

                  {/* <li className={isActive('/services') ? 'active' : ''}><Link to="/services">Services</Link></li> */}
                  {/* <li className={pathname.includes('/pricing') || pathname.includes('/doctor') || pathname.includes('/blog-details') ? 'active' : ''}>
        <Link to="#">Pages</Link>
        <ul className="dropdown">
          <li className={isActive('/pricing') ? 'active' : ''}><Link to="/pricing">Pricing</Link></li>
          <li className={isActive('/doctor') ? 'active' : ''}><Link to="/doctor">Doctor</Link></li>
          <li className={isActive('/blog-details') ? 'active' : ''}><Link to="/blog-details">Blog Details</Link></li>
        </ul>
      </li> */}
                  {/* <li className={isActive('/blog') ? 'active' : ''}><Link to="/blog">News</Link></li> */}
                </ul>
              </nav>
              <Link
                to="/"
                state={{ scrollTo: "appointment-form" }}
                className="primary-btn"
              >
                Appointment
              </Link>
            </div>

            {/* Mobile menu toggle button */}
            {/* <div className="canvas__open d-lg-none" onClick={toggleMobileMenu}>
      <FaBars/>
      </div> */}
          </div>

          {/* Mobile Menu Icon (Right) */}
          <button
            type="button"
            className="canvas__open d-lg-none"
            onClick={toggleMobileMenu}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <div className="close-icon-center">
                <FaTimes
                  size={24}
                  className="close-btn"
                  onClick={toggleMobileMenu}
                />
              </div>
            ) : (
              <FaBars />
            )}
          </button>
        </div>
      </div>
      {/* Mobile side panel */}
      {/* Show mobile menu when open */}

      {isMobileMenuOpen && (
        <div className="mobile__menu">
          <div
            className="close-icon-center"
            style={{ display: "flex", float: "right" }}
          >
            <FaTimes
              size={24}
              className="close-btn"
              onClick={toggleMobileMenu}
              role="button"
              aria-label="Close menu"
            />
          </div>
          <div className="header__logo" style={{ marginBottom: "20px", marginTop: "10px" }}>
            <Link to="/">
              <img
                src={logo}
                alt="logo"
                width="140"
                height="56"
                style={{ height: "auto", maxWidth: "140px" }}
              />
            </Link>
          </div>

          <ul style={{ margin: "0", padding: "0" }}>
            <li>
              <Link to="/" onClick={handleLinkClick}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={handleLinkClick}>
                About
              </Link>
            </li>
            {/* <li><Link to="/services" onClick={handleLinkClick}>Services</Link></li>
            <li><Link to="/pricing" onClick={handleLinkClick}>Pricing</Link></li>
            <li><Link to="/doctor" onClick={handleLinkClick}>Doctor</Link></li>
            <li><Link to="/blog-details" onClick={handleLinkClick}>Blog Details</Link></li>
            <li><Link to="/blog" onClick={handleLinkClick}>News</Link></li> */}
            <li>
              <Link to="/contact" onClick={handleLinkClick}>
                Get in touch
              </Link>
            </li>
            <li>
              <Link to="/news" onClick={handleLinkClick}>
                Health Blog
              </Link>
            </li>
            <li>
              <div 
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", padding: "10px 20px 10px 0" }}
                role="button"
                tabIndex={0}
                aria-expanded={isMobileTreatmentsOpen}
                onClick={() => setMobileTreatmentsOpen(!isMobileTreatmentsOpen)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setMobileTreatmentsOpen(!isMobileTreatmentsOpen);
                  }
                }}
              >
                <span>Treatments</span>
                <span style={{ fontSize: "12px", color: "#00796b" }}>{isMobileTreatmentsOpen ? "▲" : "▼"}</span>
              </div>
              {isMobileTreatmentsOpen && (
                <ul style={{ paddingLeft: "15px", marginTop: "5px", marginBottom: "15px" }}>
                  {diseases.map((item, index) => (
                    <li key={index} style={{ marginBottom: "10px", listStyle: "none" }}>
                      <Link 
                        to={item.path} 
                        onClick={handleLinkClick} 
                        style={{ color: "#444", fontSize: "14px", display: "flex", alignItems: "center", textDecoration: "none" }}
                      >
                        <span style={{ marginRight: "8px", color: "#00796b", fontSize: "12px" }}>➤</span>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
          <Link
            to="/"
            state={{ scrollTo: "appointment-form" }}
            className="primary-btn button-appointment"
            onClick={handleLinkClick}
          >
            Appointment
          </Link>

          <div className="mobile__info">
            {/* <p><FiPhone /> 1-677-124-44227</p> */}
            <p>
              {" "}
              <FiMapPin /> Shop no. FF-20, Galleria Market, Gaur City 2, Greater
              Noida, Ghaziabad, Uttar Pradesh 201009
            </p>
            <p>
              <FiMapPin /> Shop 37, 1st Floor, Palm Street Shopping Complex,
              Greater Noida West, U.P - 201009
            </p>
          </div>

          <div className="mobile__socials">
            <Link
              to="https://www.facebook.com/share/1KJyVYm5iv/"
              target="blank"
              aria-label="Kanishk Homeopathy on Facebook"
            >
              <FaFacebook />
            </Link>

            {/* <Link to="/"><FaTwitter /></Link> */}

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

            {/* <Link to="/"><FaDribbble /></Link> */}
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
