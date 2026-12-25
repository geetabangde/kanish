import React from "react";
import { Link } from "react-router-dom";
import SEO from "../Component/SEO.jsx";
import { PHONE_DISPLAY } from "../config/site";

const ThankYou = () => {
    return (
        <>
            <SEO
                title="Thank You | Kanishk Homeopathy"
                description="Thank you for contacting Kanishk Homeopathy. Dr. Kapil Singh will get back to you shortly."
                canonical="https://kanishkhomeopathy.com/thank-you"
                noindex={true}
            />

            <section className="spad" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
                <div className="container">
                    <div className="row justify-content-center text-center">
                        <div className="col-lg-6 col-md-8">

                            <div style={{ marginBottom: "20px" }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#258D78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10" />
                                    <polyline points="9 12 11 14 15 10" />
                                </svg>
                            </div>

                            <h1 style={{ color: "#258D78", marginBottom: "15px" }}>Thank You!</h1>
                            <p style={{ fontSize: "17px", color: "#555", marginBottom: "10px" }}>
                                We have received your message.
                            </p>
                            <p style={{ fontSize: "16px", color: "#777", marginBottom: "30px" }}>
                                Dr. Kapil Singh will contact you shortly. For urgent queries, call us at <strong>{PHONE_DISPLAY}</strong>.
                            </p>

                            <Link to="/" className="primary-btn">
                                Back to Home
                            </Link>

                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ThankYou;
