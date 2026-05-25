// App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import NotFound from "./Pages/NotFound";
import Header from "./Component/Header";
import Footer from "./Component/Footer";
import PaymentSuccess from "./Pages/PatmentSuccefull";
import { About } from "./Pages/About";
import { Contact } from "./Pages/Contact";
import TermsAndConditions from "./Pages/TermsandCondition";
import PrivacyPolicy from "./Pages/PrivactandPolicy";
import ScrollToTop from "./Component/ScrolllTop";
import { Blog } from "./Pages/Blog";
import { Natural_IBS_Treatment } from "./Pages/blog/Natural_IBS_Treatment";
import { GalleryPage } from "./Pages/Gallery";
import Blog2 from "./Pages/Blog/blog2.jsx";
import { Gluten_Intolerance_Blog } from "./Pages/blog/glutenintolerance";
import { Sciatica_Blog } from "./Pages/blog/sciatica";
import { Intestinal_Obstruction_Blog } from "./Pages/blog/intestinal_obstruction";
import { Vocal_Polyp_Blog } from "./Pages/blog/vocal_polyp.jsx";
import { Sinusitis_Blog } from "./Pages/blog/sinusitis.jsx"
import { GlutenIntolerance_Blog } from "./Pages/blog/GlutenIntolerance_Blog.jsx";
import { AllergicRhinitis_Blog } from "./Pages/blog/AllergicRhinitis_Blog.jsx";
import { Tarsal_Tumour_Blog } from "./Pages/blog/Tarsal_Tumour_Blog.jsx"
import { Vertigo_Homeopathy_Blog } from "./Pages/blog/Vertigo_Homeopathy_Blog.jsx";
import { Sciatica_Blog_One } from "./Pages/blog/Sciatica_tretment.jsx";
import { KidneyStones_Blog } from "./Pages/blog/KidneyStones_Blog.jsx";
import { Anxiety_Blog } from "./Pages/blog/Anxiety_Blog.jsx";
import { Migraine_Blog } from "./Pages/blog/Migraine_Blog.jsx";
import ThankYou from "./Pages/ThankYou.jsx";

import { GlutenIntolerancePage } from "./Pages/treatment/GlutenIntolerancePage.jsx"
import { AllergicRhinitisPage } from "./Pages/treatment/AllergicRhinitisPage.jsx"
import { ChronicUrticariaPage } from "./Pages/treatment/ChronicUrticariaPage.jsx"
import { CervicalSpondylosisPage } from "./Pages/treatment/CervicalSpondylosisPage.jsx"
import { VertigoPage } from "./Pages/treatment/VertigoPage.jsx"
import { FistulaInAno } from "./Pages/treatment/FistulaInAno.jsx"
import { AcneRosaceaPage } from "./Pages/treatment/AcneRosaceaPage.jsx"
import { TarsalTumourPage } from "./Pages/treatment/TarsalTumourPage.jsx"
import { IBSPage } from "./Pages/treatment/IBSPage.jsx";
import { IntestinalObstructionPage } from "./Pages/treatment/IntestinalObstructionPage.jsx";
import { AllergicBronchitisPage } from "./Pages/treatment/AllergicBronchitisPage.jsx";
import { AllergicBronchitis_Blog } from "./Pages/blog/AllergicBronchitis_Blog.jsx";
import { VertigoBlog } from "./Pages/blog/Vertigo_blog.jsx";
import { PCOD_Blog } from "./Pages/blog/PCOD_Blog.jsx";
import { SciaticaYoungAdults_Blog } from "./Pages/blog/SciaticaYoungAdults_Blog .jsx";
import { ChildHealthcareProblemsPage } from "./Pages/treatment/ChildHealthcareProblemsPage.jsx";
import { LumbarSpondylosisPage } from "./Pages/treatment/LumbarSpondylosisPage.jsx";
import { LifestyleDisordersPage } from "./Pages/treatment/LifestyleDisordersPage.jsx";
import { TrigeminalNeuralgiaPage } from "./Pages/treatment/TrigeminalNeuralgiaPage.jsx";
import { JointPainsPage } from "./Pages/treatment/JointPainsPage.jsx";
import { SinusitisPage } from "./Pages/treatment/SinusitisPage.jsx";
import { AdenoidHypertrophyPage } from "./Pages/treatment/AdenoidHypertrophyPage.jsx";
import { SlipDiscPage } from "./Pages/treatment/SlipDiscPage.jsx";
import { KidneyStonePage } from "./Pages/treatment/KidneyStonePage.jsx";
import { GallStonePage } from "./Pages/treatment/GallStonePage.jsx";
import { AsthmaPage } from "./Pages/treatment/AsthmaPage.jsx";
import { SkinComplaintsPage } from "./Pages/treatment/SkinComplaintsPage.jsx";
import { SciaticaPage } from "./Pages/treatment/SciaticaPage.jsx"
import { YoutubePage } from "./Pages/YoutubePage.jsx";
import { Sinusitis_Blog2 } from "./Pages/blog/Sinusitis_Blog2.jsx";
import { LumbarSpondylosis_Blog } from "./Pages/blog/LumbarSpondylosis_Blog.jsx";
import { TrigeminalNeuralgia_Blog } from "./Pages/blog/TrigeminalNeuralgia_Blog.jsx";
import { Asthma_Blog } from "./Pages/blog/Asthma_Blog.jsx";
import { FistulaInAno_Blog } from "./Pages/blog/FistulaInAno_Blog.jsx";
import { SkinDisease_Blog } from "./Pages/blog/SkinDisease_Blog.jsx";
import { CommonDiseasesHomeopathy_Blog } from "./Pages/blog/CommonDiseasesHomeopathy_Blog .jsx";
import { SciaticaHomeopathyBenefits_Blog } from "./Pages/blog/SciaticaHomeopathyBenefits_Blog.jsx";






import "./assets/css/bootstrap.min.css";
import "./assets/css/flaticon.css";
import "./assets/css/font-awesome.min.css";
import "./assets/css/jquery-ui.min.css";
import "./assets/css/magnific-popup.css";
import "./assets/css/nice-select.css";
import "./assets/css/owl.carousel.min.css";
import "./assets/css/slicknav.min.css";
import "./assets/css/style.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import FloatingCallButton from "./Component/FloatingCallButton";

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/news" element={<Blog />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="natural-ibs-treatment" element={<Natural_IBS_Treatment />} />
          <Route path="/youtube" element={<YoutubePage />}></Route>

          <Route path="/news/glutenintolerance" element={<Gluten_Intolerance_Blog />} />
          <Route path="/news/sciatica" element={<Sciatica_Blog />} />
          <Route path="/news/intestinal-obstruction" element={<Intestinal_Obstruction_Blog />} />
          <Route path="/news/vocal-polyp" element={<Vocal_Polyp_Blog />} />
          <Route path="/news/sinusitis" element={<Sinusitis_Blog />} />
          <Route path="/news/gluten-intolerance" element={<GlutenIntolerance_Blog />} />
          <Route path="/news/allergic-rhinitis" element={<AllergicRhinitis_Blog />} />
          <Route path="/news/allergic-bronchitis" element={<AllergicBronchitis_Blog />} />
          <Route path="/news/allergic-bronchitis" element={<AllergicBronchitis_Blog />} />
          <Route path="/news/vertigo" element={<VertigoBlog />} />
          <Route path="/news/pcod" element={<PCOD_Blog />} />
          <Route path="/news/tarsal-tumour" element={<Tarsal_Tumour_Blog />} />
          <Route path="/news/Vertigo-treatment" element={<Vertigo_Homeopathy_Blog />} />
          <Route path="/news/sciatica-treatment" element={<Sciatica_Blog_One />} />
          <Route path="/news/sciatica-young-adults" element={<SciaticaYoungAdults_Blog />} />
          <Route path="/news/sinu-sitis" element={<Sinusitis_Blog2 />} />
          <Route path="/news/lumbarSpondylosis" element={<LumbarSpondylosis_Blog />} />
          <Route path="/news/trigeminalNeuralgia" element={<TrigeminalNeuralgia_Blog />} />
          <Route path="/news/asthma" element={<Asthma_Blog />} />
          <Route path="/news/fistula-in-ano" element={<FistulaInAno_Blog />} />
          <Route path="/news/skin-diseases" element={<SkinDisease_Blog />} />
          <Route path="/news/common-diseases-homeopathy" element={<CommonDiseasesHomeopathy_Blog />} />
          <Route path="/news/sciatica-homeopathy-benefits" element={<SciaticaHomeopathyBenefits_Blog />} />
          <Route path="/news/natural-ways-to-dissolve-kidney-stones" element={<KidneyStones_Blog />} />
          <Route path="/news/homeopathy-for-anxiety-stress-relief" element={<Anxiety_Blog />} />
          <Route path="/news/migraine-homeopathic-treatment" element={<Migraine_Blog />} />




          <Route path="/treatment/gluten-intolerance" element={<GlutenIntolerancePage />} />
          <Route path="/treatment/allergic-rhinitis-dust-allergy/" element={<AllergicRhinitisPage />} />
          <Route path="/treatment/lumbar-spondylosis" element={<LumbarSpondylosisPage />} />
          <Route path="/treatment/chronic-urticaria" element={<ChronicUrticariaPage />} />
          <Route path="/treatment/cervical-spondylosis-neck-pain/" element={<CervicalSpondylosisPage />} />
          <Route path="/treatment/vertigo" element={<VertigoPage />} />
          <Route path="/treatment/fistula-in-ano" element={<FistulaInAno />} />
          <Route path="/treatment/acne-rosacea" element={<AcneRosaceaPage />} />
          <Route path="/treatment/tarsal-tumour" element={<TarsalTumourPage />} />
          <Route path="/treatment/ibs-irritable-bowel-syndrome-cure/" element={<IBSPage />} />
          <Route path="/treatment/intestinal-obstruction" element={<IntestinalObstructionPage />} />
          <Route path="/treatment/allergic-bronchitis" element={<AllergicBronchitisPage />} />
          <Route path="/treatment/pediatric-homeopathy-child-healthcare/" element={<ChildHealthcareProblemsPage />} />
          <Route path="/treatment/lifestyle-disorders-diabetes-hypertension/" element={<LifestyleDisordersPage />} />
          <Route path="/treatment/trigeminal-neuralgia-nerve-pain/" element={<TrigeminalNeuralgiaPage />} />
          <Route path="/treatment/joint-pain-arthritis-homeopathy/" element={<JointPainsPage />} />
          <Route path="/treatment/chronic-sinusitis-relief-homeopathy/" element={<SinusitisPage />} />
          <Route path="/treatment/adenoid-hypertrophy-children-homeopathy/" element={<AdenoidHypertrophyPage />} />
          <Route path="/treatment/slip-disc-recovery-without-surgery/" element={<SlipDiscPage />} />
          <Route path="/treatment/homeopathy-kidney-stone-removal/" element={<KidneyStonePage />} />
          <Route path="/treatment/gallbladder-stone-homeopathy/" element={<GallStonePage />} />
          <Route path="/treatment/asthma-management-homeopathy/" element={<AsthmaPage />} />
          <Route path="/treatment/skin-diseases-psoriasis-eczema/" element={<SkinComplaintsPage />} />
          <Route path="/treatment/sciatica-pain-relief-greater-noida" element={<SciaticaPage />} />





          <Route
            path="/kanishqterms-codition"
            element={<TermsAndConditions />}
          />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="news/natural-healing" element={<Blog2 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
        <FloatingCallButton />
      </Router>
    </>
  );
}

export default App;
