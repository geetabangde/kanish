import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import SEO from "../Component/SEO.jsx";
import { treatmentCategories } from "../Component/HeaderTreatmentDropdown.jsx";

const SITE_URL = "https://kanishkhomeopathy.com";

// Same list the header menu uses, with repeated links removed
const seen = new Set();
const categories = treatmentCategories
  .map((category) => ({
    title: category.title,
    items: category.items.filter((item) => {
      if (seen.has(item.path)) return false;
      seen.add(item.path);
      return true;
    }),
  }))
  .filter((category) => category.items.length > 0);

const allItems = categories.flatMap((category) => category.items);

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Treatments", item: `${SITE_URL}/treatment/` },
  ],
};

const itemList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Homeopathy treatments at Kanishk Homeopathy",
  itemListElement: allItems.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    url: `${SITE_URL}${item.path}`,
  })),
};

export default function Treatments() {
  return (
    <>
      <SEO
        title="Homeopathy Treatments in Greater Noida West | Kanishk Homeopathy"
        description="All homeopathy treatment pages at Kanishk Homeopathy, Greater Noida West: spine and joint, skin and hair, respiratory, mind, digestive, women's and men's health."
        canonical={`${SITE_URL}/treatment/`}
        jsonLd={[breadcrumb, itemList]}
      />

      <section className="py-5 mt-5">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                Treatments
              </li>
            </ol>
          </nav>

          <h1 className="mb-3">Homeopathy Treatments</h1>
          <p className="mb-5" style={{ maxWidth: "820px" }}>
            Dr. Kapil Singh and the team at Kanishk Homeopathy see patients at the clinics in Gaur City 2
            and Palm Street, Greater Noida West. Pick a condition below to read how it is assessed and
            treated, then book an appointment to discuss your own case.
          </p>

          {categories.map((category) => (
            <div className="mb-5" key={category.title}>
              <h2 className="h4 mb-3">{category.title}</h2>
              <div className="row">
                {category.items.map((item) => (
                  <div className="col-lg-3 col-md-4 col-sm-6 mb-3" key={item.path}>
                    <Link
                      to={item.path}
                      className="d-block h-100 border rounded p-3 text-decoration-none"
                    >
                      {item.name}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="text-center mt-5">
            <p className="mb-3">
              Treatment is planned after a personal consultation. The pages here are general information
              and do not replace a doctor's advice.
            </p>
            <Link to="/contact" className="primary-btn">
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
