import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBone,
  FaSpa,
  FaLungs,
  FaHeartbeat,
  FaUserMd,
  FaCalendarCheck,
  FaChevronRight,
} from "react-icons/fa";

export const treatmentCategories = [
  {
    title: "Spine, Joint & Nerve",
    icon: FaBone,
    items: [
      { name: "Sciatica Pain Relief", path: "/treatment/sciatica-pain-relief-greater-noida" },
      { name: "Slip Disc Recovery", path: "/treatment/slip-disc-recovery-without-surgery/" },
      { name: "Cervical Spondylosis", path: "/treatment/cervical-spondylosis-neck-pain/" },
      { name: "Lumbar Spondylosis", path: "/treatment/lumbar-spondylosis" },
      { name: "Joint Pain & Arthritis", path: "/treatment/joint-pain-arthritis-homeopathy/" },
      { name: "Trigeminal Neuralgia", path: "/treatment/trigeminal-neuralgia-nerve-pain/" },
      { name: "Migraine & Headache", path: "/treatment/migraine-headache-homeopathy/" },
      { name: "Vertigo & Dizziness", path: "/treatment/vertigo" },
    ],
  },
  {
    title: "Skin & Hair Health",
    icon: FaSpa,
    items: [
      { name: "Vitiligo & Leucoderma", path: "/treatment/vitiligo-leucoderma-homeopathy/" },
      { name: "Eczema & Dermatitis", path: "/treatment/eczema-atopic-dermatitis/" },
      { name: "Psoriasis & Skin Diseases", path: "/treatment/skin-diseases-psoriasis-eczema/" },
      { name: "Hair Fall & Alopecia", path: "/treatment/hair-fall-treatment-homeopathy/" },
      { name: "Acne Rosacea", path: "/treatment/acne-rosacea" },
      { name: "Chronic Urticaria", path: "/treatment/chronic-urticaria" },
      { name: "Chalazion & Eyelid Cyst", path: "/treatment/tarsal-tumour" },
    ],
  },
  {
    title: "Respiratory & Child",
    icon: FaLungs,
    items: [
      { name: "Allergic Rhinitis (Dust)", path: "/treatment/allergic-rhinitis-dust-allergy/" },
      { name: "Asthma Management", path: "/treatment/asthma-management-homeopathy/" },
      { name: "Chronic Sinusitis", path: "/treatment/chronic-sinusitis-relief-homeopathy/" },
      { name: "Adenoid Hypertrophy", path: "/treatment/adenoid-hypertrophy-children-homeopathy/" },
      { name: "Allergic Bronchitis", path: "/treatment/allergic-bronchitis" },
      { name: "Child Healthcare", path: "/treatment/pediatric-homeopathy-child-healthcare/" },
      { name: "Autism & ADHD Care", path: "/treatment/autism-adhd-children-homeopathy/" },
    ],
  },
  {
    title: "Internal, Mind & Lifestyle",
    icon: FaHeartbeat,
    items: [
      { name: "Anxiety & Depression", path: "/treatment/anxiety-depression-homeopathy/" },
      { name: "Insomnia & Sleep Care", path: "/treatment/insomnia-sleep-disorders-homeopathy/" },
      { name: "IBS (Irritable Bowel)", path: "/treatment/ibs-irritable-bowel-syndrome-cure/" },
      { name: "Kidney Stone Treatment", path: "/treatment/homeopathy-kidney-stone-removal/" },
      { name: "Gallbladder Stones", path: "/treatment/gallbladder-stone-homeopathy/" },
      { name: "Piles & Fistula Care", path: "/treatment/piles-fistula-homeopathy/" },
      { name: "Thyroid Disorders", path: "/treatment/thyroid-disorder-homeopathy/" },
      { name: "PCOS/PCOD Care", path: "/treatment/pcos-treatment-homeopathy/" },
      { name: "Obesity Management", path: "/treatment/obesity-weight-management/" },
      { name: "Men's Health (ED & PE)", path: "/treatment/erectile-dysfunction-treatment-homeopathy/" },
      { name: "Gluten Intolerance", path: "/treatment/gluten-intolerance" },
      { name: "Leucorrhoea Treatment", path: "/treatment/leucorrhoea-homeopathy/" },
    ],
  },
];

// Flat list for mobile drawer and search backwards-compatibility
export const diseases = [
  { name: "Sciatica", path: "/treatment/sciatica-pain-relief-greater-noida" },
  { name: "Allergic Rhinitis", path: "/treatment/allergic-rhinitis-dust-allergy/" },
  { name: "Pediatric & Child Healthcare", path: "/treatment/pediatric-homeopathy-child-healthcare/" },
  { name: "Lumbar Spondylosis", path: "/treatment/lumbar-spondylosis" },
  { name: "Lifestyle Disorders", path: "/treatment/lifestyle-disorders-diabetes-hypertension/" },
  { name: "Trigeminal Neuralgia", path: "/treatment/trigeminal-neuralgia-nerve-pain/" },
  { name: "Joint Pain & Arthritis", path: "/treatment/joint-pain-arthritis-homeopathy/" },
  { name: "Chronic Sinusitis", path: "/treatment/chronic-sinusitis-relief-homeopathy/" },
  { name: "Adenoid Hypertrophy", path: "/treatment/adenoid-hypertrophy-children-homeopathy/" },
  { name: "Cervical Spondylosis", path: "/treatment/cervical-spondylosis-neck-pain/" },
  { name: "Slip Disc", path: "/treatment/slip-disc-recovery-without-surgery/" },
  { name: "Kidney Stone", path: "/treatment/homeopathy-kidney-stone-removal/" },
  { name: "Gallbladder Stones", path: "/treatment/gallbladder-stone-homeopathy/" },
  { name: "IBS (Irritable Bowel Syndrome)", path: "/treatment/ibs-irritable-bowel-syndrome-cure/" },
  { name: "Asthma", path: "/treatment/asthma-management-homeopathy/" },
  { name: "Psoriasis & Skin Diseases", path: "/treatment/skin-diseases-psoriasis-eczema/" },
  { name: "PCOS/PCOD", path: "/treatment/pcos-treatment-homeopathy/" },
  { name: "Hair Fall & Alopecia", path: "/treatment/hair-fall-treatment-homeopathy/" },
  { name: "Thyroid Disorders", path: "/treatment/thyroid-disorder-homeopathy/" },
  { name: "Migraine & Headache", path: "/treatment/migraine-headache-homeopathy/" },
  { name: "Leucorrhoea Treatment", path: "/treatment/leucorrhoea-homeopathy/" },
  { name: "Eczema & Atopic Dermatitis", path: "/treatment/eczema-atopic-dermatitis/" },
  { name: "Anxiety & Depression", path: "/treatment/anxiety-depression-homeopathy/" },
  { name: "Piles & Fistula", path: "/treatment/piles-fistula-homeopathy/" },
  { name: "Obesity & Weight Management", path: "/treatment/obesity-weight-management/" },
  { name: "Autism & ADHD in Children", path: "/treatment/autism-adhd-children-homeopathy/" },
  { name: "Erectile Dysfunction", path: "/treatment/erectile-dysfunction-treatment-homeopathy/" },
  { name: "Premature Ejaculation", path: "/treatment/premature-ejaculation-treatment-homeopathy/" },
  { name: "Vitiligo & Leucoderma", path: "/treatment/vitiligo-leucoderma-homeopathy/" },
  { name: "Insomnia & Sleep Disorders", path: "/treatment/insomnia-sleep-disorders-homeopathy/" },
  { name: "Gluten Intolerance", path: "/treatment/gluten-intolerance" },
  { name: "Vertigo & Dizziness", path: "/treatment/vertigo" },
  { name: "Chalazion (Tarsal Tumour)", path: "/treatment/tarsal-tumour" },
  { name: "Acne Rosacea", path: "/treatment/acne-rosacea" },
  { name: "Chronic Urticaria", path: "/treatment/chronic-urticaria" },
  { name: "Allergic Bronchitis", path: "/treatment/allergic-bronchitis" },
];

export const HeaderTreatmentDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeTimeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 180);
  };

  return (
    <li
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "relative",
        listStyle: "none",
      }}
    >
      <Link
        to="#"
        style={{
          fontSize: "15px",
          color: "#111",
          fontWeight: 600,
          textTransform: "uppercase",
          padding: "4px 0",
          display: "inline-block",
        }}
      >
        Treatment
      </Link>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
            className="treatment-mega-menu"
            style={{
              position: "absolute",
              top: "100%",
              right: "-120px",
              width: "880px",
              maxWidth: "92vw",
              backgroundColor: "#ffffff",
              boxShadow: "0 18px 45px rgba(0, 0, 0, 0.14), 0 2px 10px rgba(0, 0, 0, 0.05)",
              borderRadius: "14px",
              padding: "22px 24px 16px",
              zIndex: 9999,
              border: "1px solid #eef2f5",
              textAlign: "left",
            }}
          >
            <div className="row g-3">
              {treatmentCategories.map((category, colIdx) => {
                const IconComponent = category.icon;
                return (
                  <div key={colIdx} className="col-3">
                    {/* Category Header */}
                    <div
                      className="d-flex align-items-center gap-2 pb-2 mb-2 border-bottom"
                      style={{ borderColor: "rgba(37, 141, 120, 0.2)" }}
                    >
                      <IconComponent style={{ color: "#258D78", fontSize: "14px", flexShrink: 0 }} />
                      <span
                        style={{
                          fontSize: "12.5px",
                          fontWeight: 700,
                          color: "#258D78",
                          textTransform: "uppercase",
                          letterSpacing: "0.5px",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {category.title}
                      </span>
                    </div>

                    {/* Category Items List */}
                    <ul className="list-unstyled p-0 m-0">
                      {category.items.map((item, itemIdx) => (
                        <li key={itemIdx} style={{ listStyle: "none", margin: 0, padding: 0 }}>
                          <Link
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className="treatment-mega-item"
                          >
                            <FaChevronRight
                              style={{
                                fontSize: "9px",
                                color: "#258D78",
                                marginRight: "6px",
                                flexShrink: 0,
                                opacity: 0.7,
                              }}
                            />
                            <span style={{ lineHeight: "1.35" }}>{item.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Bottom Info Bar */}
            <div
              className="mt-3 pt-3 d-flex justify-content-between align-items-center border-top"
              style={{ borderColor: "#edf1f4" }}
            >
              <div
                className="d-flex align-items-center gap-2 text-muted"
                style={{ fontSize: "13px" }}
              >
                <FaUserMd style={{ color: "#258D78", fontSize: "16px" }} />
                <span>
                  Consult <strong>Dr. Kapil Singh</strong> for personalized, side-effect-free homeopathic care.
                </span>
              </div>
              <Link
                to="/"
                state={{ scrollTo: "appointment-form" }}
                onClick={() => setIsOpen(false)}
                className="btn btn-sm text-white px-3 py-1 d-inline-flex align-items-center gap-2"
                style={{
                  backgroundColor: "#258D78",
                  borderColor: "#258D78",
                  borderRadius: "6px",
                  fontSize: "12px",
                  fontWeight: 600,
                  transition: "background-color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1b6d5c")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#258D78")}
              >
                <FaCalendarCheck /> Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

export default HeaderTreatmentDropdown;



// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";

// // const diseases = [
// //   { name: "Gluten Intolerance", path: "/treatment/gluten-intolerance" },
// //   { name: "Allergic Rhinitis", path: "/treatment/allergic-rhinitis" },
// //   { name: "Sciatica", path: "/treatment/sciatica" },
// //   { name: "Chronic Urticaria", path: "/treatment/chronic-urticaria" },
// //   { name: "Cervical Spondylosis", path: "/treatment/cervical-spondylosis-neck-pain/" },
// //   { name: "Vertigo", path: "/treatment/vertigo" },
// //   { name: "Fistula in Ano", path: "/treatment/fistula-in-ano" },
// //   { name: "Acne Rosacea", path: "/treatment/acne-rosacea" },
// //   { name: "Tarsal Tumour", path: "/treatment/tarsal-tumour" },
// //   { name: "PCOD", path: "/treatment/pcod" },
// //   { name: "IBS (Irritable Bowel Syndrome)", path: "/treatment/ibs-irritable-bowel-syndrome-cure/" },
// //   { name: "Intestinal Obstruction", path: "/treatment/intestinal-obstruction" },
// //   { name: "Allergic Bronchitis", path: "/treatment/allergic-bronchitis" },
// // ];

// export const diseases = [
//   { name: "Sciatica", path: "/treatment/sciatica-pain-relief-greater-noida" },
//   { name: "Allergic Rhinitis", path: "/treatment/allergic-rhinitis-dust-allergy/" },
//   { name: "Child Healthcare Problems", path: "/treatment/pediatric-homeopathy-child-healthcare/" },
//   { name: "Lumbar Spondylosis", path: "/treatment/lumbar-spondylosis" },
//   { name: "Lifestyle Disorders", path: "/treatment/lifestyle-disorders-diabetes-hypertension/" },
//   { name: "Trigeminal Neuralgia", path: "/treatment/trigeminal-neuralgia-nerve-pain/" },
//   { name: "Joint Pains", path: "/treatment/joint-pain-arthritis-homeopathy/" },
//   { name: "Sinusitis", path: "/treatment/chronic-sinusitis-relief-homeopathy/" },
//   { name: "Adenoid Hypertrophy", path: "/treatment/adenoid-hypertrophy-children-homeopathy/" },
//   { name: "Cervical Spondylosis", path: "/treatment/cervical-spondylosis-neck-pain/" },
//   { name: "Slip Disc", path: "/treatment/slip-disc-recovery-without-surgery/" },
//   { name: "Kidney Stone", path: "/treatment/homeopathy-kidney-stone-removal/" },
//   { name: "Gall Stone", path: "/treatment/gallbladder-stone-homeopathy/" },
//   { name: "IBS (Irritable Bowel Syndrome)", path: "/treatment/ibs-irritable-bowel-syndrome-cure/" },
//   { name: "Asthma", path: "/treatment/asthma-management-homeopathy/" },
//   { name: "Skin Complaints", path: "/treatment/skin-diseases-psoriasis-eczema/" },
//   { name: "PCOS/PCOD", path: "/treatment/pcos-treatment-homeopathy/" },
//   { name: "Hair Fall & Alopecia", path: "/treatment/hair-fall-treatment-homeopathy/" },
//   { name: "Thyroid Disorders", path: "/treatment/thyroid-disorder-homeopathy/" },
//   { name: "Migraine & Headache", path: "/treatment/migraine-headache-homeopathy/" },
//   { name: "Leucorrhoea Treatment", path: "/treatment/leucorrhoea-homeopathy/" },
//   { name: "Eczema & Atopic Dermatitis", path: "/treatment/eczema-atopic-dermatitis/" },
//   { name: "Anxiety & Depression", path: "/treatment/anxiety-depression-homeopathy/" },
//   { name: "Piles & Fistula", path: "/treatment/piles-fistula-homeopathy/" },
//   { name: "Obesity & Weight Management", path: "/treatment/obesity-weight-management/" },
//   { name: "Autism & ADHD in Children", path: "/treatment/autism-adhd-children-homeopathy/" },
//   { name: "Erectile Dysfunction", path: "/treatment/erectile-dysfunction-treatment-homeopathy/" },
//   { name: "Premature Ejaculation", path: "/treatment/premature-ejaculation-treatment-homeopathy/" },
//   { name: "Vitiligo & Leucoderma", path: "/treatment/vitiligo-leucoderma-homeopathy/" },
//   { name: "Insomnia & Sleep Disorders", path: "/treatment/insomnia-sleep-disorders-homeopathy/" }
// ];

// export const HeaderTreatmentDropdown = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <li
//       onMouseEnter={() => setIsOpen(true)}
//       onMouseLeave={() => setIsOpen(false)}
//       style={{
//         position: "relative",
//         listStyle: "none",
//       }}
//     >
//       <Link
//         to="#"
//         style={{
//           fontSize: "15px",
//           color: "#111",
//           fontWeight: 600,
//           textTransform: "uppercase",
//           padding: "4px 0",
//           display: "inline-block",
//         }}
//       >
//         Treatment
//       </Link>

//       <AnimatePresence>
//         {isOpen && (
//           <motion.ul
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0, transition: { duration: 0.3 } }}
//             exit={{ opacity: 0, y: -10 }}
//             style={{
//               position: "absolute",
//               top: "100%",
//               left: 0,
//               width: "280px",
//               backgroundColor: "#fff",
//               boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
//               borderRadius: "12px",
//               padding: "12px 0",
//               zIndex: 9999,
//               overflowY: "auto",
//               maxHeight: "70vh",
//               scrollbarWidth: "thin",
//               scrollbarColor: "#ccc transparent",
//               display: "block",
//             }}
//             className="treatment-dropdown"
//           >
//             {diseases.map((item, index) => (
//               <motion.li
//                 key={index}
//                 whileHover={{ backgroundColor: "#f7f7f7", x: 4 }}
//                 transition={{ duration: 0.2 }}
//                 style={{
//                   listStyle: "none",
//                   padding: "8px 16px",
//                   cursor: "pointer",
//                   textAlign: "left",
//                   display: "block",
//                 }}
//               >
//                 <Link
//                   to={item.path}
//                   style={{
//                     textDecoration: "none",
//                     color: "#222",
//                     fontWeight: 500,
//                     fontSize: "15px",
//                     display: "flex",
//                     alignItems: "center",
//                     background: "none",
//                     boxShadow: "none",
//                     transform: "none",
//                     transition: "color 0.2s ease",
//                   }}
//                   onMouseEnter={(e) => (e.target.style.color = "#00796b")}
//                   onMouseLeave={(e) => (e.target.style.color = "#222")}
//                 >
//                   <span
//                     style={{
//                       marginRight: "8px",
//                       color: "#00796b",
//                       fontSize: "14px",
//                       flexShrink: 0,
//                     }}
//                   >
//                     ➤
//                   </span>
//                   {item.name}
//                 </Link>
//               </motion.li>
//             ))}
//           </motion.ul>
//         )}
//       </AnimatePresence>
//     </li>
//   );
// };

// export default HeaderTreatmentDropdown;
