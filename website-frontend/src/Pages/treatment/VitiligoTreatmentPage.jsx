import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";
import TreatmentStickyBar from "../../Component/TreatmentStickyBar.jsx";

export function VitiligoTreatmentPage() {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.kanishkhomeopathy.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Treatments",
        "item": "https://www.kanishkhomeopathy.com/treatment/"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Vitiligo & Leucoderma Treatment",
        "item": "https://www.kanishkhomeopathy.com/treatment/vitiligo-leucoderma-homeopathy/"
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can vitiligo (safed daag) be cured permanently with homeopathy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, homeopathy offers safe, natural, and long-term results for vitiligo (leucoderma). By addressing the autoimmune malfunction at its root, constitutional homeopathic treatment stops the progressive destruction of melanocytes (pigment-producing cells) and stimulates natural repigmentation without steroids or UV burns."
        }
      },
      {
        "@type": "Question",
        "name": "How does homeopathy stimulate repigmentation in white patches?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathic medicines work deep within the immune and endocrine systems. They correct cellular autoimmunity, reduce oxidative stress in skin tissues, and stimulate dormant melanocyte stem cells around hair follicles and patch margins to resume melanin synthesis naturally."
        }
      },
      {
        "@type": "Question",
        "name": "Are there any side effects or risks of skin thinning with homeopathic treatment?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Unlike conventional topical corticosteroids or immunosuppressive tacrolimus creams that cause skin atrophy, dryness, burning, and hormonal absorption, homeopathic remedies are completely non-toxic, non-steroidal, and have zero adverse side effects."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to see re-pigmentation in vitiligo patches?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The initial objective is halting the spread of active white patches, which typically occurs within 6 to 10 weeks. Progressive repigmentation—appearing as small brownish freckles (perifollicular pigmentation) within the patches—is usually visible between 3 to 6 months, depending on the patch age, location, and individual immune health."
        }
      },
      {
        "@type": "Question",
        "name": "Is vitiligo contagious or related to leprosy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Vitiligo is strictly an autoimmune, non-infectious pigmentary condition. It cannot spread through touch, saliva, sharing food, or intimacy, and it has absolutely no connection to leprosy or bacterial diseases."
        }
      },
      {
        "@type": "Question",
        "name": "What dietary precautions should a vitiligo patient follow?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Patients are encouraged to consume foods rich in antioxidants, zinc, folic acid, and vitamin B12. Excessive consumption of artificial sour agents, excessive citrus fruits, and heavy chemical preservatives may aggravate oxidative stress in sensitive individuals and should be moderated."
        }
      }
    ]
  };

  const patientFaqs = [
    {
      q: "Can vitiligo (safed daag) be cured permanently with homeopathy?",
      a: "Yes, homeopathy offers safe, natural, and long-term results for vitiligo (leucoderma). By addressing the autoimmune malfunction at its root, constitutional homeopathic treatment stops the progressive destruction of melanocytes (pigment-producing cells) and stimulates natural repigmentation without steroids or UV burns."
    },
    {
      q: "How does homeopathy stimulate repigmentation in white patches?",
      a: "Homeopathic medicines work deep within the immune and endocrine systems. They correct cellular autoimmunity, reduce oxidative stress in skin tissues, and stimulate dormant melanocyte stem cells around hair follicles and patch margins to resume melanin synthesis naturally."
    },
    {
      q: "Are there any side effects or risks of skin thinning with homeopathic treatment?",
      a: "Unlike conventional topical corticosteroids or immunosuppressive tacrolimus creams that cause skin atrophy, dryness, burning, and hormonal absorption, homeopathic remedies are completely non-toxic, non-steroidal, and have zero adverse side effects."
    },
    {
      q: "How long does it take to see re-pigmentation in vitiligo patches?",
      a: "The initial objective is halting the spread of active white patches, which typically occurs within 6 to 10 weeks. Progressive repigmentation—appearing as small brownish freckles (perifollicular pigmentation) within the patches—is usually visible between 3 to 6 months, depending on the patch age, location, and individual immune health."
    },
    {
      q: "Is vitiligo contagious or related to leprosy?",
      a: "No. Vitiligo is strictly an autoimmune, non-infectious pigmentary condition. It cannot spread through touch, saliva, sharing food, or intimacy, and it has absolutely no connection to leprosy or bacterial diseases."
    },
    {
      q: "What dietary precautions should a vitiligo patient follow?",
      a: "Patients are encouraged to consume foods rich in antioxidants, zinc, folic acid, and vitamin B12. Excessive consumption of artificial sour agents, excessive citrus fruits, and heavy chemical preservatives may aggravate oxidative stress in sensitive individuals and should be moderated."
    }
  ];

  return (
    <>
      <SEO
        title="Vitiligo & Leucoderma Treatment in Greater Noida West | Kanishk Homeopathy"
        description="Safe, natural, and permanent homeopathic treatment for vitiligo and leucoderma (white patches). Halt patch progression and stimulate natural melanocyte repigmentation with Dr. Kapil Singh."
        keywords="Vitiligo treatment homeopathy, Leucoderma treatment Greater Noida West, safed daag homeopathy doctor, white patches natural cure, best homeopathy clinic for vitiligo"
        canonical="https://www.kanishkhomeopathy.com/treatment/vitiligo-leucoderma-homeopathy/"
        jsonLd={[faqSchema, breadcrumb]}
      />
      <TreatmentStickyBar treatmentName="Vitiligo & Leucoderma Treatment" />

      <div className="bg-light text-dark">
        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">
              Natural Vitiligo & Leucoderma Treatment with Lasting Repigmentation
            </h1>
            <p className="fs-5 text-muted max-w-700 mx-auto">
              Restore your natural skin pigmentation, halt progressive white patches, and regulate your immune system through personalized constitutional homeopathy at Kanishk Homeopathy, Greater Noida West.
            </p>
            <div className="mt-3">
              <span className="badge bg-success-subtle text-success border border-success px-3 py-2 me-2 fs-6">
                100% Steroid-Free Care
              </span>
              <span className="badge bg-primary-subtle text-primary border border-primary px-3 py-2 me-2 fs-6">
                Halts Patch Progression
              </span>
              <span className="badge bg-info-subtle text-info-emphasis border border-info px-3 py-2 fs-6">
                Stimulates Natural Melanin
              </span>
            </div>
          </div>
        </section>

        {/* WHAT IS VITILIGO SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Understanding Vitiligo: An Autoimmune Pigment Disorder</h2>
            <p className="fs-5 text-muted">
              Vitiligo (commonly known in Hindi as <em>Safed Daag</em> or Leucoderma) is a chronic autoimmune condition characterized by the loss of skin color in blotches. It occurs when <strong>melanocytes</strong>—the specialized cells responsible for producing melanin pigment in the skin, hair, and mucous membranes—are mistakenly attacked and destroyed by the body's own immune system.
            </p>
            <p className="fs-5 text-muted">
              Vitiligo can develop on any area of the body, most commonly starting around the lips, hands, wrists, elbows, feet, eyes, and genital regions. While it is completely harmless to internal organs and non-infectious, the visible contrast often triggers severe emotional distress, self-consciousness, and social anxiety. At Kanishk Homeopathy, our clinical approach focuses on re-educating the immune system, halting the destructive autoimmune cascade, and reactivating dormant pigment cells at the roots of hair follicles.
            </p>
            <p className="fs-5 text-muted">
              Vitiligo is frequently linked with other autoimmune or systemic conditions such as{" "}
              <Link to="/treatment/thyroid-disorder-homeopathy/" style={{ color: "#258D78", fontWeight: 600 }}>
                Thyroid Disorders (Hashimoto's / Hypothyroidism)
              </Link>
              , chronic{" "}
              <Link to="/treatment/skin-diseases-psoriasis-eczema/" style={{ color: "#258D78", fontWeight: 600 }}>
                Skin Allergies & Eczema
              </Link>
              , and high systemic stress or{" "}
              <Link to="/treatment/anxiety-depression-homeopathy/" style={{ color: "#258D78", fontWeight: 600 }}>
                Chronic Anxiety
              </Link>
              . Homeopathy treats the whole individual rather than merely masking the skin surface.
            </p>
          </div>
        </section>

        {/* TYPES AND SYMPTOMS SECTION */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Key Signs & Presentation Patterns of Vitiligo</h2>
            <div className="row g-4">
              {[
                {
                  title: "Chalky White Patches",
                  desc: "Smooth, depigmented milky-white macules with clearly defined borders, occasionally surrounded by an inflammatory red or hyperpigmented margin."
                },
                {
                  title: "Poliosis (Premature Graying)",
                  desc: "Premature whitening or silvering of hair on the scalp, eyelashes, eyebrows, or beard within the affected skin patches."
                },
                {
                  title: "Acrofacial Pattern",
                  desc: "Depigmentation localized primarily on distal extremities (fingertips, toes) and around facial openings (mouth, lips, nose, eyelids)."
                },
                {
                  title: "Segmental (Unilateral) Vitiligo",
                  desc: "Patches restricted to one side of the body or along a dermatomal nerve segment, often presenting in younger children or teens."
                },
                {
                  title: "Generalized / Vulgaris Pattern",
                  desc: "Symmetrical patches appearing across both sides of the body on elbows, knees, trunk, and hands."
                },
                {
                  title: "Mucosal Depigmentation",
                  desc: "Loss of natural pink color on the inner mucosal lining of lips, gums, tongue, or genital surfaces."
                },
                {
                  title: "Koebner Phenomenon",
                  desc: "Development of new white patches at sites of physical skin trauma, cuts, chemical exposure, burns, or tight friction from clothing."
                },
                {
                  title: "Sun Sensitivity & Redness",
                  desc: "Depigmented areas lack natural UV protection from melanin, leading to rapid sunburn, mild burning sensation, and redness upon sun exposure."
                }
              ].map((symptom, index) => (
                <div key={index} className="col-md-4 col-sm-6">
                  <div className="p-3 rounded shadow-sm bg-white h-100 border d-flex align-items-center">
                    <FaCheckCircle className="text-success me-3 fs-4 flex-shrink-0" />
                    <h6 className="fw-bold mb-0 text-dark">{symptom.title}</h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CAUSES AND TRIGGERS */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Underlying Triggers Behind Melanocyte Destruction</h2>
            <p className="fs-5 text-muted">
              Vitiligo arises from a complex convergence of immunological, genetic, and environmental factors:
            </p>
            <ul className="fs-5 text-muted">
              <li>
                <b>Cellular Autoimmunity:</b> Cytotoxic T-lymphocytes erroneously recognize melanocytes as foreign pathogens and release destructive cytokines that kill pigment-producing cells.
              </li>
              <li>
                <b>Oxidative Stress & Free Radicals:</b> High concentrations of hydrogen peroxide (H₂O₂) and impaired antioxidant defense enzymes (catalase) within the epidermis damage melanocytes.
              </li>
              <li>
                <b>Severe Emotional Stress & Grief:</b> Acute psychological trauma, loss of a loved one, or intense workplace burnout frequently triggers the onset or rapid flaring of vitiligo patches.
              </li>
              <li>
                <b>Chemical & Industrial Irritants:</b> Contact with phenolic chemicals, rubber dyes, hair colors containing paraphenylenediamine (PPD), or harsh adhesives can trigger occupational vitiligo.
              </li>
              <li>
                <b>Genetic & Familial Predisposition:</b> Approximately 20–30% of vitiligo patients report a family history of white patches, alopecia areata, or autoimmune thyroid disorders.
              </li>
            </ul>
          </div>
        </section>

        {/* LIMITATIONS OF CONVENTIONAL MEDICINE */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-3">Drawbacks of Conventional Steroids & Phototherapy</h2>
            <p className="fs-5 text-muted">
              Conventional allopathic management often relies heavily on topical corticosteroids, immunosuppressants, and PUVA / Narrowband UVB phototherapy. While these may offer short-term cosmetic improvements, they carry major drawbacks:
            </p>
            <div className="row g-4 mt-1">
              {[
                {
                  title: "Steroid Skin Thinning (Atrophy)",
                  desc: "Prolonged use of strong corticosteroid creams thins the dermal layer, leading to visible capillaries (telangiectasia), skin tearing, and stretch marks."
                },
                {
                  title: "High Rate of Relapse",
                  desc: "Because conventional therapies do not correct the internal autoimmune dysregulation, patches frequently re-emerge rapidly once immunosuppressant ointments are stopped."
                },
                {
                  title: "Risk of UV Burns & Hyperpigmentation",
                  desc: "Phototherapy and laser treatments can trigger painful redness, severe blistering, and unsightly dark haloing around healthy skin borders."
                },
                {
                  title: "Inability to Halt Disease Progression",
                  desc: "Local creams only target individual surface spots while systemic auto-antibodies continue destroying melanocytes in other parts of the body."
                }
              ].map((item, idx) => (
                <div key={idx} className="col-md-6">
                  <div className="p-4 border rounded bg-light h-100">
                    <h5 className="fw-bold text-danger mb-2">{item.title}</h5>
                    <p className="text-muted mb-0">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW HOMEOPATHY HEALS */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">How Homeopathy Cures Vitiligo from Within</h2>
            <p className="fs-5 text-muted">
              Homeopathic treatment takes a holistic, biological approach. Instead of forcefully suppressing the skin surface, constitutional medicines rebalance the hyperactive immune response and awaken dormant melanocytes within hair follicles:
            </p>
            <div className="row g-4 mt-2">
              {[
                {
                  remedy: "Arsenicum Sulfuratum Flavum",
                  desc: "Considered the gold standard constitutional remedy in homeopathy for halting active vitiligo spread, stabilizing margins, and stimulating deep melanin regeneration."
                },
                {
                  remedy: "Hydrocotyle Asiatica",
                  desc: "Celebrated for its therapeutic action on epidermal cellular layers. It stimulates connective tissue repair, activates pigmentation, and resolves cutaneous scaling."
                },
                {
                  remedy: "Psoralea Corylifolia (Bavchi)",
                  desc: "Natural photo-stimulating agent that enhances the skin's biological capacity to synthesize melanin under natural early morning sunlight."
                },
                {
                  remedy: "Silicea Terra",
                  desc: "Indicated for sensitive, chilly individuals prone to poor wound healing and recurrent infections where vitiligo developed following skin injury or vaccination."
                },
                {
                  remedy: "Natrum Muriaticum",
                  desc: "Suited for patients whose white patches appeared after deep emotional shocks, grief, or prolonged stress, especially around the lips, hairline, and hands."
                },
                {
                  remedy: "Sepia Officinalis",
                  desc: "Highly effective for women experiencing vitiligo patches triggered by hormonal fluctuations during puberty, pregnancy, postpartum, or menopause."
                }
              ].map((item, idx) => (
                <div key={idx} className="col-md-4">
                  <div className="p-4 rounded border bg-white h-100 shadow-sm">
                    <h5 className="fw-bold" style={{ color: "#258D78" }}>{item.remedy}</h5>
                    <p className="text-muted small mb-0">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* COMPARISON TABLE */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Treatment Comparison: Homeopathy vs Conventional Care</h2>
            <div className="table-responsive">
              <table className="table table-bordered table-hover text-center align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Feature</th>
                    <th>Constitutional Homeopathy</th>
                    <th>Allopathic Corticosteroids / PUVA</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="fw-bold text-start ps-3">Core Mode of Action</td>
                    <td className="text-success fw-bold">Re-educates immune system & reactivates melanocytes</td>
                    <td className="text-danger">Suppresses local immune cells chemically</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-start ps-3">Risk of Skin Thinning / Atrophy</td>
                    <td className="text-success fw-bold">Zero risk (No steroids used)</td>
                    <td className="text-danger">High risk with long-term topical steroids</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-start ps-3">Relapse Rate After Stopping</td>
                    <td className="text-success fw-bold">Low; provides lasting constitutional stability</td>
                    <td className="text-danger">Frequent and rapid rebound flaring</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-start ps-3">Safety in Children & Delicate Areas</td>
                    <td className="text-success fw-bold">100% safe for kids, face, lips, and eyelids</td>
                    <td className="text-danger">Strong steroids contraindicated on face/genitals</td>
                  </tr>
                  <tr>
                    <td className="fw-bold text-start ps-3">Repigmentation Pattern</td>
                    <td>Natural, uniform, freckled repigmentation</td>
                    <td>Often uneven with dark border halos</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Frequently Asked Questions</h2>
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <div className="accordion" id="vitiligoFaqAccordion">
                  {patientFaqs.map((faq, index) => (
                    <div className="accordion-item mb-3 border rounded shadow-sm" key={index}>
                      <h2 className="accordion-header" id={`vitiligoHeading${index}`}>
                        <button
                          className="accordion-button collapsed fw-bold"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target={`#vitiligoCollapse${index}`}
                          aria-expanded="false"
                          aria-controls={`vitiligoCollapse${index}`}
                        >
                          {faq.q}
                        </button>
                      </h2>
                      <div
                        id={`vitiligoCollapse${index}`}
                        className="accordion-collapse collapse"
                        aria-labelledby={`vitiligoHeading${index}`}
                        data-bs-parent="#vitiligoFaqAccordion"
                      >
                        <div className="accordion-body text-muted">
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <RelatedTreatmentsWidget currentId="vitiligo-leucoderma" />

        <Appoinmentform />

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Reclaim Your Natural Skin Color & Confidence</h2>
            <p className="fs-5 mb-3">
              Consult Dr. Kapil Singh for personalized, steroid-free homeopathic vitiligo treatment.
            </p>
            <Link
              className="btn btn-dark btn-lg px-4"
              to="/"
              state={{ scrollTo: "appointment-form" }}
            >
              Book Your Confidential Consultation
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

export default VitiligoTreatmentPage;
