import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// const diseases = [
//   { name: "Gluten Intolerance", path: "/treatment/gluten-intolerance" },
//   { name: "Allergic Rhinitis", path: "/treatment/allergic-rhinitis" },
//   { name: "Sciatica", path: "/treatment/sciatica" },
//   { name: "Chronic Urticaria", path: "/treatment/chronic-urticaria" },
//   { name: "Cervical Spondylosis", path: "/treatment/cervical-spondylosis-neck-pain/" },
//   { name: "Vertigo", path: "/treatment/vertigo" },
//   { name: "Fistula in Ano", path: "/treatment/fistula-in-ano" },
//   { name: "Acne Rosacea", path: "/treatment/acne-rosacea" },
//   { name: "Tarsal Tumour", path: "/treatment/tarsal-tumour" },
//   { name: "PCOD", path: "/treatment/pcod" },
//   { name: "IBS (Irritable Bowel Syndrome)", path: "/treatment/ibs-irritable-bowel-syndrome-cure/" },
//   { name: "Intestinal Obstruction", path: "/treatment/intestinal-obstruction" },
//   { name: "Allergic Bronchitis", path: "/treatment/allergic-bronchitis" },

// ];

const diseases = [
  { name: "Sciatica", path: "/treatment/sciatica-pain-relief-greater-noida" },
  { name: "Allergic Rhinitis", path: "/treatment/allergic-rhinitis-dust-allergy/" },
  { name: "Child Healthcare Problems", path: "/treatment/pediatric-homeopathy-child-healthcare/" },
  { name: "Lumbar Spondylosis", path: "/treatment/lumbar-spondylosis" },
  { name: "Lifestyle Disorders", path: "/treatment/lifestyle-disorders-diabetes-hypertension/" },
  { name: "Trigeminal Neuralgia", path: "/treatment/trigeminal-neuralgia-nerve-pain/" },
  { name: "Joint Pains", path: "/treatment/joint-pain-arthritis-homeopathy/" },
  { name: "Sinusitis", path: "/treatment/chronic-sinusitis-relief-homeopathy/" },
  { name: "Adenoid Hypertrophy", path: "/treatment/adenoid-hypertrophy-children-homeopathy/" },
  { name: "Cervical Spondylosis", path: "/treatment/cervical-spondylosis-neck-pain/" },
  { name: "Slip Disc", path: "/treatment/slip-disc-recovery-without-surgery/" },
  { name: "Kidney Stone", path: "/treatment/homeopathy-kidney-stone-removal/" },
  { name: "Gall Stone", path: "/treatment/gallbladder-stone-homeopathy/" },
  { name: "IBS (Irritable Bowel Syndrome)", path: "/treatment/ibs-irritable-bowel-syndrome-cure/" },
  { name: "Asthma", path: "/treatment/asthma-management-homeopathy/" },
  { name: "Skin Complaints", path: "/treatment/skin-diseases-psoriasis-eczema/" }


];

export const HeaderTreatmentDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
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
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.3 } }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              width: "280px",
              backgroundColor: "#fff",
              boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
              borderRadius: "12px",
              padding: "12px 0",
              zIndex: 9999,
              overflowY: "auto",
              maxHeight: "70vh",
              scrollbarWidth: "thin",
              scrollbarColor: "#ccc transparent",
              display: "block",
            }}
            className="treatment-dropdown"
          >
            {diseases.map((item, index) => (
              <motion.li
                key={index}
                whileHover={{ backgroundColor: "#f7f7f7", x: 4 }}
                transition={{ duration: 0.2 }}
                style={{
                  listStyle: "none",
                  padding: "8px 16px",
                  cursor: "pointer",
                  textAlign: "left",
                  display: "block",
                }}
              >
                <Link
                  to={item.path}
                  style={{
                    textDecoration: "none",
                    color: "#222",
                    fontWeight: 500,
                    fontSize: "15px",
                    display: "flex",
                    alignItems: "center",
                    background: "none",
                    boxShadow: "none",
                    transform: "none",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#00796b")}
                  onMouseLeave={(e) => (e.target.style.color = "#222")}
                >
                  <span
                    style={{
                      marginRight: "8px",
                      color: "#00796b",
                      fontSize: "14px",
                      flexShrink: 0,
                    }}
                  >
                    ➤
                  </span>
                  {item.name}
                </Link>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

export default HeaderTreatmentDropdown;



















// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";

// const diseases = [
//   { name: "Gluten Intolerance", path: "/treatment/gluten-intolerance" },
//   { name: "Allergic Rhinitis", path: "/treatment/allergic-rhinitis" },
//   { name: "Sciatica", path: "/treatment/sciatica" },
//   { name: "Chronic Urticaria", path: "/treatment/chronic-urticaria" },
//   { name: "Cervical Spondylosis", path: "/treatment/cervical-spondylosis-neck-pain/" },
//   { name: "Vertigo", path: "/treatment/vertigo" },
//   { name: "Fistula in Ano", path: "/treatment/fistula-in-ano" },
//   { name: "Acne Rosacea", path: "/treatment/acne-rosacea" },
//   { name: "Tarsal Tumour", path: "/treatment/tarsal-tumour" },
//   { name: "PCOD", path: "/treatment/pcod" },
//   { name: "IBS (Irritable Bowel Syndrome)", path: "/treatment/ibs-irritable-bowel-syndrome-cure/" },
//   { name: "Intestinal Obstruction", path: "/treatment/intestinal-obstruction" },
//   { name: "Allergic Bronchitis", path: "/treatment/allergic-bronchitis" },
//   { name: "Vocal Polyp", path: "/treatment/vocal-polyp" },
//   { name: "Sinusitis", path: "/treatment/chronic-sinusitis-relief-homeopathy/" },
//   { name: "Herpes Zoster", path: "/treatment/herpes-zoster" },
//   { name: "Post Herpetic Neuralgia", path: "/treatment/post-herpetic-neuralgia" },
//   { name: "Migraine", path: "/treatment/migraine" },
//   { name: "Fibroadenoma", path: "/treatment/fibroadenoma" },
//   { name: "Cystitis", path: "/treatment/cystitis" },
//   { name: "Benign Hypertrophy Prostate", path: "/treatment/benign-hypertrophy-prostate" },
//   { name: "Varicocele", path: "/treatment/varicocele" },
//   { name: "Urethral Strictures", path: "/treatment/urethral-strictures" },
//   { name: "Pilonidal Sinus", path: "/treatment/pilonidal-sinus" },
// ];

// export const HeaderTreatmentDropdown = () => {
//   const [isOpen, setIsOpen] = useState(true);

//   return (
//     <li
//       onMouseEnter={() => setIsOpen(true)}
//       onMouseLeave={() => setIsOpen(true)}
//       style={{ position: "relative", listStyle: "none" }}
//     >
//       <Link
//         to="#"
//         style={{
//           fontSize: "15px",
//           color: "#111111",
//           fontWeight: 500,
//           display: "block",
//           padding: "4px 0",
//           textTransform: "uppercase",
         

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
//               boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
//               borderRadius: "12px",
//               padding: "12px 0",
//               zIndex: 9999,
//               overflowY: "auto",
//               maxHeight: "70vh",
//               scrollbarWidth: "thin",
//               scrollbarColor: "#ccc transparent",
//               display: "block", 
//             }}
//           >
//             {diseases.map((item, index) => (
//               <motion.li
//                 key={index}
//                 whileHover={{ backgroundColor: "#f8f9fa", x: 5 }}
//                 transition={{ duration: 0.2 }}
//                 style={{
//                   listStyle: "none",
//                   padding: "5px 5px",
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
//                     // lineHeight: "1.4",
//                     transition: "color 0.2s ease",
//                       // display: "block",
//     background: "none",
//     // color: "#111",
//     boxShadow: "none",
//     transform: "none",
//                   }}
//                   onMouseEnter={(e) => (e.target.style.color = "#00796b")}
//                   onMouseLeave={(e) => (e.target.style.color = "#222")}
//                 >
//                   <span
//                     style={{
//                       marginRight: "8px",
//                       color: "#00796b",
//                       fontSize: "14px",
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
