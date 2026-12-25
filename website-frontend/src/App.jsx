import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";

// ─── Eagerly loaded
import Header from "./Component/Header";
import Footer from "./Component/Footer";
import ScrollToTop from "./Component/ScrolllTop";
import FloatingCallButton from "./Component/FloatingCallButton";
import FirstConsultationPopup from "./Component/FirstConsultationPopup";
import BlogReadingEnhancements from "./Component/BlogReadingEnhancements";
import BlogSocialShareBar from "./Component/BlogSocialShareBar";
import Home from "./Pages/Home";
import { SkeletonTreatmentPage, SkeletonBlogList, SkeletonPage } from "./Component/SkeletonLoader";

// ─── Core Pages ───────────────────────────────────────────────────────────────
const About = lazy(() => import("./Pages/About").then(m => ({ default: m.About })));
const Contact = lazy(() => import("./Pages/Contact").then(m => ({ default: m.Contact })));
const Blog = lazy(() => import("./Pages/Blog").then(m => ({ default: m.Blog })));
const GalleryPage = lazy(() => import("./Pages/Gallery").then(m => ({ default: m.GalleryPage })));
const YoutubePage = lazy(() => import("./Pages/YoutubePage").then(m => ({ default: m.YoutubePage })));
const NotFound = lazy(() => import("./Pages/NotFound"));
const Treatments = lazy(() => import("./Pages/Treatments"));
const PaymentSuccess = lazy(() => import("./Pages/PatmentSuccefull"));
const TermsAndConditions = lazy(() => import("./Pages/TermsandCondition"));
const PrivacyPolicy = lazy(() => import("./Pages/PrivactandPolicy"));
const ThankYou = lazy(() => import("./Pages/ThankYou"));



// ─── Blog Pages ───────────────────────────────────────────────────────────────
const Natural_IBS_Treatment = lazy(() => import("./Pages/blog/Natural_IBS_Treatment").then(m => ({ default: m.Natural_IBS_Treatment })));
const HomeopathyForDigestiveHealth_Blog = lazy(() => import("./Pages/blog/HomeopathyForDigestiveHealth_Blog.jsx").then(m => ({ default: m.HomeopathyForDigestiveHealth_Blog })));
const Blog2 = lazy(() => import("./Pages/blog/blog2.jsx"));
const Sciatica_Blog = lazy(() => import("./Pages/blog/sciatica").then(m => ({ default: m.Sciatica_Blog })));
const Intestinal_Obstruction_Blog = lazy(() => import("./Pages/blog/intestinal_obstruction").then(m => ({ default: m.Intestinal_Obstruction_Blog })));
const Vocal_Polyp_Blog = lazy(() => import("./Pages/blog/vocal_polyp.jsx").then(m => ({ default: m.Vocal_Polyp_Blog })));
const Sinusitis_Blog = lazy(() => import("./Pages/blog/sinusitis.jsx").then(m => ({ default: m.Sinusitis_Blog })));
const GlutenIntolerance_Blog = lazy(() => import("./Pages/blog/GlutenIntolerance_Blog.jsx").then(m => ({ default: m.GlutenIntolerance_Blog })));
const AllergicRhinitis_Blog = lazy(() => import("./Pages/blog/AllergicRhinitis_Blog.jsx").then(m => ({ default: m.AllergicRhinitis_Blog })));
const Tarsal_Tumour_Blog = lazy(() => import("./Pages/blog/Tarsal_Tumour_Blog.jsx").then(m => ({ default: m.Tarsal_Tumour_Blog })));
const Vertigo_Homeopathy_Blog = lazy(() => import("./Pages/blog/Vertigo_Homeopathy_Blog.jsx").then(m => ({ default: m.Vertigo_Homeopathy_Blog })));
const Sciatica_Blog_One = lazy(() => import("./Pages/blog/Sciatica_tretment.jsx").then(m => ({ default: m.Sciatica_Blog_One })));
const KidneyStones_Blog = lazy(() => import("./Pages/blog/KidneyStones_Blog.jsx").then(m => ({ default: m.KidneyStones_Blog })));
const Anxiety_Blog = lazy(() => import("./Pages/blog/Anxiety_Blog.jsx").then(m => ({ default: m.Anxiety_Blog })));
const Migraine_Blog = lazy(() => import("./Pages/blog/Migraine_Blog.jsx").then(m => ({ default: m.Migraine_Blog })));
const AllergicBronchitis_Blog = lazy(() => import("./Pages/blog/AllergicBronchitis_Blog.jsx").then(m => ({ default: m.AllergicBronchitis_Blog })));
const VertigoBlog = lazy(() => import("./Pages/blog/Vertigo_blog.jsx").then(m => ({ default: m.VertigoBlog })));
const PCOD_Blog = lazy(() => import("./Pages/blog/PCOD_Blog.jsx").then(m => ({ default: m.PCOD_Blog })));
const SciaticaYoungAdults_Blog = lazy(() => import("./Pages/blog/SciaticaYoungAdults_Blog.jsx").then(m => ({ default: m.SciaticaYoungAdults_Blog })));
const Sinusitis_Blog2 = lazy(() => import("./Pages/blog/Sinusitis_Blog2.jsx").then(m => ({ default: m.Sinusitis_Blog2 })));
const LumbarSpondylosis_Blog = lazy(() => import("./Pages/blog/LumbarSpondylosis_Blog.jsx").then(m => ({ default: m.LumbarSpondylosis_Blog })));
const TrigeminalNeuralgia_Blog = lazy(() => import("./Pages/blog/TrigeminalNeuralgia_Blog.jsx").then(m => ({ default: m.TrigeminalNeuralgia_Blog })));
const Asthma_Blog = lazy(() => import("./Pages/blog/Asthma_Blog.jsx").then(m => ({ default: m.Asthma_Blog })));
const FistulaInAno_Blog = lazy(() => import("./Pages/blog/FistulaInAno_Blog.jsx").then(m => ({ default: m.FistulaInAno_Blog })));
const SkinDisease_Blog = lazy(() => import("./Pages/blog/SkinDisease_Blog.jsx").then(m => ({ default: m.SkinDisease_Blog })));
const CommonDiseasesHomeopathy_Blog = lazy(() => import("./Pages/blog/CommonDiseasesHomeopathy_Blog.jsx").then(m => ({ default: m.CommonDiseasesHomeopathy_Blog })));
const SciaticaHomeopathyBenefits_Blog = lazy(() => import("./Pages/blog/SciaticaHomeopathyBenefits_Blog.jsx").then(m => ({ default: m.SciaticaHomeopathyBenefits_Blog })));
const RespiratoryDiseases_Blog = lazy(() => import("./Pages/blog/RespiratoryDiseases_Blog.jsx").then(m => ({ default: m.RespiratoryDiseases_Blog })));
const WomensHealth_Blog = lazy(() => import("./Pages/blog/WomensHealth_Blog.jsx").then(m => ({ default: m.WomensHealth_Blog })));
const HomeopathyVsAllopathyKidneyStones_Blog = lazy(() => import("./Pages/blog/HomeopathyVsAllopathyKidneyStones_Blog.jsx").then(m => ({ default: m.HomeopathyVsAllopathyKidneyStones_Blog })));
const PsoriasisHomeopathicRemedies_Blog = lazy(() => import("./Pages/blog/PsoriasisHomeopathicRemedies_Blog.jsx").then(m => ({ default: m.PsoriasisHomeopathicRemedies_Blog })));
const DiabetesManagementHomeopathy_Blog = lazy(() => import("./Pages/blog/DiabetesManagementHomeopathy_Blog.jsx").then(m => ({ default: m.DiabetesManagementHomeopathy_Blog })));
const CervicalSpondylosisExercisesHomeopathy_Blog = lazy(() => import("./Pages/blog/CervicalSpondylosisExercisesHomeopathy_Blog.jsx").then(m => ({ default: m.CervicalSpondylosisExercisesHomeopathy_Blog })));
const SciaticaHomeopathicTreatment_Blog = lazy(() => import("./Pages/blog/SciaticaHomeopathicTreatment_Blog.jsx").then(m => ({ default: m.SciaticaHomeopathicTreatment_Blog })));
const Eczema_Blog_New = lazy(() => import("./Pages/blog/Eczema_Blog_New.jsx").then(m => ({ default: m.Eczema_Blog_New })));
const HairFall_Blog_New = lazy(() => import("./Pages/blog/HairFall_Blog_New.jsx").then(m => ({ default: m.HairFall_Blog_New })));
const Gastritis_Blog_New = lazy(() => import("./Pages/blog/Gastritis_Blog_New.jsx").then(m => ({ default: m.Gastritis_Blog_New })));
const Leucorrhoea_Blog_New = lazy(() => import("./Pages/blog/Leucorrhoea_Blog_New.jsx").then(m => ({ default: m.Leucorrhoea_Blog_New })));
const SciaticaPiriformis_Blog = lazy(() => import("./Pages/blog/SciaticaPiriformis_Blog.jsx").then(m => ({ default: m.SciaticaPiriformis_Blog })));
const SciaticaFlareUps_Blog = lazy(() => import("./Pages/blog/SciaticaFlareUps_Blog.jsx").then(m => ({ default: m.SciaticaFlareUps_Blog })));
const HolisticHealing_Blog = lazy(() => import("./Pages/blog/HolisticHealing_Blog.jsx").then(m => ({ default: m.HolisticHealing_Blog })));
const Vitiligo_Blog_New = lazy(() => import("./Pages/blog/Vitiligo_Blog_New.jsx").then(m => ({ default: m.Vitiligo_Blog_New })));
const Insomnia_Blog_New = lazy(() => import("./Pages/blog/Insomnia_Blog_New.jsx").then(m => ({ default: m.Insomnia_Blog_New })));
const AutismAdhd_Blog_New = lazy(() => import("./Pages/blog/AutismAdhd_Blog_New.jsx").then(m => ({ default: m.AutismAdhd_Blog_New })));
const GallbladderVsKidneyStones_Blog = lazy(() => import("./Pages/blog/GallbladderVsKidneyStones_Blog.jsx").then(m => ({ default: m.GallbladderVsKidneyStones_Blog })));
const WinterJointPain_Blog = lazy(() => import("./Pages/blog/WinterJointPain_Blog.jsx").then(m => ({ default: m.WinterJointPain_Blog })));
const ChildrenWinterCough_Blog = lazy(() => import("./Pages/blog/ChildrenWinterCough_Blog.jsx").then(m => ({ default: m.ChildrenWinterCough_Blog })));
const ChronicUrticaria_Blog = lazy(() => import("./Pages/blog/ChronicUrticaria_Blog.jsx").then(m => ({ default: m.ChronicUrticaria_Blog })));
const SlipDisc_Blog = lazy(() => import("./Pages/blog/SlipDisc_Blog.jsx").then(m => ({ default: m.SlipDisc_Blog })));
const WinterBlues_Blog = lazy(() => import("./Pages/blog/WinterBlues_Blog.jsx").then(m => ({ default: m.WinterBlues_Blog })));
const WeightManagement_Blog = lazy(() => import("./Pages/blog/WeightManagement_Blog.jsx").then(m => ({ default: m.WeightManagement_Blog })));
const Thyroid_Blog = lazy(() => import("./Pages/blog/Thyroid_Blog.jsx").then(m => ({ default: m.Thyroid_Blog })));
const AdenoidEnlargementChildren_Blog = lazy(() => import("./Pages/blog/AdenoidEnlargementChildren_Blog.jsx").then(m => ({ default: m.AdenoidEnlargementChildren_Blog })));


// ─── Treatment Pages ──────────────────────────────────────────────────────────
const GlutenIntolerancePage = lazy(() => import("./Pages/treatment/GlutenIntolerancePage.jsx").then(m => ({ default: m.GlutenIntolerancePage })));
const AllergicRhinitisPage = lazy(() => import("./Pages/treatment/AllergicRhinitisPage.jsx").then(m => ({ default: m.AllergicRhinitisPage })));
const ChronicUrticariaPage = lazy(() => import("./Pages/treatment/ChronicUrticariaPage.jsx").then(m => ({ default: m.ChronicUrticariaPage })));
const CervicalSpondylosisPage = lazy(() => import("./Pages/treatment/CervicalSpondylosisPage.jsx").then(m => ({ default: m.CervicalSpondylosisPage })));
const VertigoPage = lazy(() => import("./Pages/treatment/VertigoPage.jsx").then(m => ({ default: m.VertigoPage })));
const FistulaInAno = lazy(() => import("./Pages/treatment/FistulaInAno.jsx").then(m => ({ default: m.FistulaInAno })));
const AcneRosaceaPage = lazy(() => import("./Pages/treatment/AcneRosaceaPage.jsx").then(m => ({ default: m.AcneRosaceaPage })));
const TarsalTumourPage = lazy(() => import("./Pages/treatment/TarsalTumourPage.jsx").then(m => ({ default: m.TarsalTumourPage })));
const IBSPage = lazy(() => import("./Pages/treatment/IBSPage.jsx").then(m => ({ default: m.IBSPage })));
const IntestinalObstructionPage = lazy(() => import("./Pages/treatment/IntestinalObstructionPage.jsx").then(m => ({ default: m.IntestinalObstructionPage })));
const AllergicBronchitisPage = lazy(() => import("./Pages/treatment/AllergicBronchitisPage.jsx").then(m => ({ default: m.AllergicBronchitisPage })));
const ChildHealthcareProblemsPage = lazy(() => import("./Pages/treatment/ChildHealthcareProblemsPage.jsx").then(m => ({ default: m.ChildHealthcareProblemsPage })));
const LumbarSpondylosisPage = lazy(() => import("./Pages/treatment/LumbarSpondylosisPage.jsx").then(m => ({ default: m.LumbarSpondylosisPage })));
const LifestyleDisordersPage = lazy(() => import("./Pages/treatment/LifestyleDisordersPage.jsx").then(m => ({ default: m.LifestyleDisordersPage })));
const TrigeminalNeuralgiaPage = lazy(() => import("./Pages/treatment/TrigeminalNeuralgiaPage.jsx").then(m => ({ default: m.TrigeminalNeuralgiaPage })));
const JointPainsPage = lazy(() => import("./Pages/treatment/JointPainsPage.jsx").then(m => ({ default: m.JointPainsPage })));
const SinusitisPage = lazy(() => import("./Pages/treatment/SinusitisPage.jsx").then(m => ({ default: m.SinusitisPage })));
const AdenoidHypertrophyPage = lazy(() => import("./Pages/treatment/AdenoidHypertrophyPage.jsx").then(m => ({ default: m.AdenoidHypertrophyPage })));
const SlipDiscPage = lazy(() => import("./Pages/treatment/SlipDiscPage.jsx").then(m => ({ default: m.SlipDiscPage })));
const KidneyStonePage = lazy(() => import("./Pages/treatment/KidneyStonePage.jsx").then(m => ({ default: m.KidneyStonePage })));
const GallStonePage = lazy(() => import("./Pages/treatment/GallStonePage.jsx").then(m => ({ default: m.GallStonePage })));
const AsthmaPage = lazy(() => import("./Pages/treatment/AsthmaPage.jsx").then(m => ({ default: m.AsthmaPage })));
const SkinComplaintsPage = lazy(() => import("./Pages/treatment/SkinComplaintsPage.jsx").then(m => ({ default: m.SkinComplaintsPage })));
const SciaticaPage = lazy(() => import("./Pages/treatment/SciaticaPage.jsx").then(m => ({ default: m.SciaticaPage })));
const PcosPcodTreatmentPage = lazy(() => import("./Pages/treatment/PcosPcodTreatmentPage.jsx").then(m => ({ default: m.PcosPcodTreatmentPage })));
const HairFallTreatmentPage = lazy(() => import("./Pages/treatment/HairFallTreatmentPage.jsx").then(m => ({ default: m.HairFallTreatmentPage })));
const ThyroidDisorderPage = lazy(() => import("./Pages/treatment/ThyroidDisorderPage.jsx").then(m => ({ default: m.ThyroidDisorderPage })));
const MigraineHeadachePage = lazy(() => import("./Pages/treatment/MigraineHeadachePage.jsx").then(m => ({ default: m.MigraineHeadachePage })));
const LeucorrhoeaTreatmentPage = lazy(() => import("./Pages/treatment/LeucorrhoeaTreatmentPage.jsx").then(m => ({ default: m.LeucorrhoeaTreatmentPage })));
const EczemaTreatmentPage = lazy(() => import("./Pages/treatment/EczemaTreatmentPage.jsx").then(m => ({ default: m.EczemaTreatmentPage })));
const AnxietyDepressionPage = lazy(() => import("./Pages/treatment/AnxietyDepressionPage.jsx").then(m => ({ default: m.AnxietyDepressionPage })));
const PilesFistulaPage = lazy(() => import("./Pages/treatment/PilesFistulaPage.jsx").then(m => ({ default: m.PilesFistulaPage })));
const ObesityWeightManagementPage = lazy(() => import("./Pages/treatment/ObesityWeightManagementPage.jsx").then(m => ({ default: m.ObesityWeightManagementPage })));
const AutismAdhdChildrenPage = lazy(() => import("./Pages/treatment/AutismAdhdChildrenPage.jsx").then(m => ({ default: m.AutismAdhdChildrenPage })));
const ErectileDysfunctionPage = lazy(() => import("./Pages/treatment/ErectileDysfunctionPage.jsx").then(m => ({ default: m.ErectileDysfunctionPage })));
const PrematureEjaculationPage = lazy(() => import("./Pages/treatment/PrematureEjaculationPage.jsx").then(m => ({ default: m.PrematureEjaculationPage })));
const VitiligoTreatmentPage = lazy(() => import("./Pages/treatment/VitiligoTreatmentPage.jsx").then(m => ({ default: m.VitiligoTreatmentPage })));
const InsomniaSleepDisordersPage = lazy(() => import("./Pages/treatment/InsomniaSleepDisordersPage.jsx").then(m => ({ default: m.InsomniaSleepDisordersPage })));

// ─── CSS ──────────────────────────────────────────────────────────────────────
import "./assets/css/flaticon.css";
import "./assets/css/font-awesome.min.css";
import "./assets/css/style.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// ─── Loading Fallback ─────────────────────────────────────────────────────────
// Skeleton loaders for better UX during page loads
const TreatmentPageLoader = () => <SkeletonTreatmentPage />;
const BlogPageLoader = () => <SkeletonBlogList />;
const GenericPageLoader = () => <SkeletonPage />;

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <BlogReadingEnhancements />
        <BlogSocialShareBar />
        <Header />

        <main>
          <Suspense fallback={<GenericPageLoader />}>
            <Routes>
              {/* Core */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/news" element={<Blog />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/youtube" element={<YoutubePage />} />
              <Route path="/natural-ibs-treatment" element={<Natural_IBS_Treatment />} />

              {/* Blog */}
              <Route path="/news/glutenintolerance" element={<Navigate to="/news/gluten-intolerance" replace />} />
              <Route path="/news/sciatica" element={<Sciatica_Blog />} />
              <Route path="/news/intestinal-obstruction" element={<Intestinal_Obstruction_Blog />} />
              <Route path="/news/vocal-polyp" element={<Vocal_Polyp_Blog />} />
              <Route path="/news/sinusitis" element={<Sinusitis_Blog />} />
              <Route path="/news/gluten-intolerance" element={<GlutenIntolerance_Blog />} />
              <Route path="/news/allergic-rhinitis" element={<AllergicRhinitis_Blog />} />
              <Route path="/news/allergic-bronchitis" element={<AllergicBronchitis_Blog />} />
              <Route path="/blog/homeopathy-for-digestive-health/" element={<HomeopathyForDigestiveHealth_Blog />} />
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
              <Route path="/news/natural-healing" element={<Blog2 />} />
              <Route path="/blog/respiratory-diseases-homeopathy" element={<RespiratoryDiseases_Blog />} />
              <Route path="/blog/womens-health-homeopathy" element={<WomensHealth_Blog />} />
              <Route path="/news/homeopathy-vs-allopathy-kidneystone" element={<HomeopathyVsAllopathyKidneyStones_Blog />} />
              <Route path="/news/homeopathic-remedies-for-psoriasis-flares" element={<PsoriasisHomeopathicRemedies_Blog />} />
              <Route path="/news/diabetes-management-homeopathy" element={<DiabetesManagementHomeopathy_Blog />} />
              <Route path="/news/cervical-spondylosis-exercises-homeopathy" element={<CervicalSpondylosisExercisesHomeopathy_Blog />} />
              <Route path="/news/sciatica-homeopathic-treatment" element={<SciaticaHomeopathicTreatment_Blog />} />
              <Route path="/news/eczema-treatment" element={<Eczema_Blog_New />} />
              <Route path="/news/hair-fall-treatment" element={<HairFall_Blog_New />} />
              <Route path="/news/gastritis-treatment" element={<Gastritis_Blog_New />} />
              <Route path="/news/leucorrhoea-treatment" element={<Leucorrhoea_Blog_New />} />
              <Route path="/news/sciatica-vs-piriformis-syndrome" element={<SciaticaPiriformis_Blog />} />
              <Route path="/news/sciatica-flare-ups-prevention" element={<SciaticaFlareUps_Blog />} />
              <Route path="/news/holistic-healing-homeopathic-care" element={<HolisticHealing_Blog />} />
              <Route path="/news/vitiligo-leucoderma-homeopathic-care" element={<Vitiligo_Blog_New />} />
              <Route path="/news/insomnia-sleep-disorders-homeopathy" element={<Insomnia_Blog_New />} />
              <Route path="/news/autism-adhd-children-homeopathy" element={<AutismAdhd_Blog_New />} />
              <Route path="/news/gallbladder-stones-vs-kidney-stones" element={<GallbladderVsKidneyStones_Blog />} />
              <Route path="/news/winter-joint-pain-arthritis-homeopathy" element={<WinterJointPain_Blog />} />
              <Route path="/news/childrens-winter-cold-cough-homeopathy" element={<ChildrenWinterCough_Blog />} />
              <Route path="/news/chronic-urticaria-hives-homeopathy" element={<ChronicUrticaria_Blog />} />
              <Route path="/news/slip-disc-without-surgery-homeopathy" element={<SlipDisc_Blog />} />
              <Route path="/news/winter-blues-depression-homeopathy" element={<WinterBlues_Blog />} />
              <Route path="/news/weight-management-homeopathy" element={<WeightManagement_Blog />} />
              <Route path="/news/thyroid-disorders-homeopathy" element={<Thyroid_Blog />} />
              <Route path="/news/adenoid-enlargement-children-homeopathy" element={<AdenoidEnlargementChildren_Blog />} />

              {/* Treatment Pages */}
              <Route path="/treatment" element={<Treatments />} />
              <Route path="/treatment/gluten-intolerance" element={<GlutenIntolerancePage />} />
              <Route path="/treatment/allergic-rhinitis-dust-allergy/" element={<AllergicRhinitisPage />} />
              <Route path="/treatment/allergic-rhinitis-dust-allergy" element={<AllergicRhinitisPage />} />
              <Route path="/treatment/lumbar-spondylosis" element={<LumbarSpondylosisPage />} />
              <Route path="/treatment/chronic-urticaria" element={<ChronicUrticariaPage />} />
              <Route path="/treatment/cervical-spondylosis-neck-pain/" element={<CervicalSpondylosisPage />} />
              <Route path="/treatment/cervical-spondylosis-neck-pain" element={<CervicalSpondylosisPage />} />
              <Route path="/treatment/vertigo" element={<VertigoPage />} />
              <Route path="/treatment/fistula-in-ano" element={<PilesFistulaPage />} />
              <Route path="/treatment/acne-rosacea" element={<AcneRosaceaPage />} />
              <Route path="/treatment/tarsal-tumour" element={<TarsalTumourPage />} />
              <Route path="/treatment/ibs-irritable-bowel-syndrome-cure/" element={<IBSPage />} />
              <Route path="/treatment/ibs-irritable-bowel-syndrome-cure" element={<IBSPage />} />
              <Route path="/treatment/intestinal-obstruction" element={<IntestinalObstructionPage />} />
              <Route path="/treatment/allergic-bronchitis" element={<AllergicBronchitisPage />} />
              <Route path="/treatment/pediatric-homeopathy-child-healthcare/" element={<ChildHealthcareProblemsPage />} />
              <Route path="/treatment/pediatric-homeopathy-child-healthcare" element={<ChildHealthcareProblemsPage />} />
              <Route path="/treatment/lifestyle-disorders-diabetes-hypertension/" element={<LifestyleDisordersPage />} />
              <Route path="/treatment/lifestyle-disorders-diabetes-hypertension" element={<LifestyleDisordersPage />} />
              <Route path="/treatment/trigeminal-neuralgia-nerve-pain/" element={<TrigeminalNeuralgiaPage />} />
              <Route path="/treatment/trigeminal-neuralgia-nerve-pain" element={<TrigeminalNeuralgiaPage />} />
              <Route path="/treatment/joint-pain-arthritis-homeopathy/" element={<JointPainsPage />} />
              <Route path="/treatment/joint-pain-arthritis-homeopathy" element={<JointPainsPage />} />
              <Route path="/treatment/chronic-sinusitis-relief-homeopathy/" element={<SinusitisPage />} />
              <Route path="/treatment/chronic-sinusitis-relief-homeopathy" element={<SinusitisPage />} />
              <Route path="/treatment/adenoid-hypertrophy-children-homeopathy/" element={<AdenoidHypertrophyPage />} />
              <Route path="/treatment/adenoid-hypertrophy-children-homeopathy" element={<AdenoidHypertrophyPage />} />
              <Route path="/treatment/slip-disc-recovery-without-surgery/" element={<SlipDiscPage />} />
              <Route path="/treatment/slip-disc-recovery-without-surgery" element={<SlipDiscPage />} />
              <Route path="/treatment/homeopathy-kidney-stone-removal/" element={<KidneyStonePage />} />
              <Route path="/treatment/homeopathy-kidney-stone-removal" element={<KidneyStonePage />} />
              <Route path="/treatment/gallbladder-stone-homeopathy/" element={<GallStonePage />} />
              <Route path="/treatment/gallbladder-stone-homeopathy" element={<GallStonePage />} />
              <Route path="/treatment/asthma-management-homeopathy/" element={<AsthmaPage />} />
              <Route path="/treatment/asthma-management-homeopathy" element={<AsthmaPage />} />
              <Route path="/treatment/skin-diseases-psoriasis-eczema/" element={<SkinComplaintsPage />} />
              <Route path="/treatment/skin-diseases-psoriasis-eczema" element={<SkinComplaintsPage />} />
              <Route path="/treatment/sciatica-pain-relief-greater-noida" element={<SciaticaPage />} />
              <Route path="/treatment/pcos-treatment-homeopathy/" element={<PcosPcodTreatmentPage />} />
              <Route path="/treatment/pcos-treatment-homeopathy" element={<PcosPcodTreatmentPage />} />
              <Route path="/treatment/hair-fall-treatment-homeopathy/" element={<HairFallTreatmentPage />} />
              <Route path="/treatment/hair-fall-treatment-homeopathy" element={<HairFallTreatmentPage />} />
              <Route path="/treatment/thyroid-disorder-homeopathy/" element={<ThyroidDisorderPage />} />
              <Route path="/treatment/thyroid-disorder-homeopathy" element={<ThyroidDisorderPage />} />
              <Route path="/treatment/migraine-headache-homeopathy/" element={<MigraineHeadachePage />} />
              <Route path="/treatment/migraine-headache-homeopathy" element={<MigraineHeadachePage />} />
              <Route path="/treatment/leucorrhoea-homeopathy/" element={<LeucorrhoeaTreatmentPage />} />
              <Route path="/treatment/leucorrhoea-homeopathy" element={<LeucorrhoeaTreatmentPage />} />
              <Route path="/treatment/eczema-atopic-dermatitis/" element={<EczemaTreatmentPage />} />
              <Route path="/treatment/eczema-atopic-dermatitis" element={<EczemaTreatmentPage />} />
              <Route path="/treatment/anxiety-depression-homeopathy/" element={<AnxietyDepressionPage />} />
              <Route path="/treatment/anxiety-depression-homeopathy" element={<AnxietyDepressionPage />} />
              <Route path="/treatment/piles-fistula-homeopathy/" element={<PilesFistulaPage />} />
              <Route path="/treatment/piles-fistula-homeopathy" element={<PilesFistulaPage />} />
              <Route path="/treatment/obesity-weight-management/" element={<ObesityWeightManagementPage />} />
              <Route path="/treatment/obesity-weight-management" element={<ObesityWeightManagementPage />} />
              <Route path="/treatment/autism-adhd-children-homeopathy/" element={<AutismAdhdChildrenPage />} />
              <Route path="/treatment/autism-adhd-children-homeopathy" element={<AutismAdhdChildrenPage />} />
              <Route path="/treatment/erectile-dysfunction-treatment-homeopathy/" element={<ErectileDysfunctionPage />} />
              <Route path="/treatment/erectile-dysfunction-treatment-homeopathy" element={<ErectileDysfunctionPage />} />
              <Route path="/treatment/premature-ejaculation-treatment-homeopathy/" element={<PrematureEjaculationPage />} />
              <Route path="/treatment/premature-ejaculation-treatment-homeopathy" element={<PrematureEjaculationPage />} />

              {/* Vitiligo & Leucoderma */}
              <Route path="/treatment/vitiligo-leucoderma-homeopathy/" element={<VitiligoTreatmentPage />} />
              <Route path="/treatment/vitiligo-leucoderma-homeopathy" element={<VitiligoTreatmentPage />} />

              {/* Insomnia & Sleep Disorders */}
              <Route path="/treatment/insomnia-sleep-disorders-homeopathy/" element={<InsomniaSleepDisordersPage />} />
              <Route path="/treatment/insomnia-sleep-disorders-homeopathy" element={<InsomniaSleepDisordersPage />} />

              {/* Client-Side Redirects for Legacy / Short Treatment Slugs (Prevent Soft 404s) */}
              <Route path="/treatment/sciatica" element={<Navigate to="/treatment/sciatica-pain-relief-greater-noida" replace />} />
              <Route path="/treatment/sinusitis" element={<Navigate to="/treatment/chronic-sinusitis-relief-homeopathy/" replace />} />
              <Route path="/treatment/ibs" element={<Navigate to="/treatment/ibs-irritable-bowel-syndrome-cure/" replace />} />
              <Route path="/treatment/asthma" element={<Navigate to="/treatment/asthma-management-homeopathy/" replace />} />
              <Route path="/treatment/joint-pains" element={<Navigate to="/treatment/joint-pain-arthritis-homeopathy/" replace />} />
              <Route path="/treatment/skin-complaints" element={<Navigate to="/treatment/skin-diseases-psoriasis-eczema/" replace />} />
              <Route path="/treatment/kidney-stone" element={<Navigate to="/treatment/homeopathy-kidney-stone-removal/" replace />} />
              <Route path="/treatment/child-healthcare-problems" element={<Navigate to="/treatment/pediatric-homeopathy-child-healthcare/" replace />} />
              <Route path="/treatment/slip-disc" element={<Navigate to="/treatment/slip-disc-recovery-without-surgery/" replace />} />
              <Route path="/treatment/adenoid-hypertrophy" element={<Navigate to="/treatment/adenoid-hypertrophy-children-homeopathy/" replace />} />
              <Route path="/treatment/gall-stone" element={<Navigate to="/treatment/gallbladder-stone-homeopathy/" replace />} />
              <Route path="/treatment/pcod" element={<Navigate to="/treatment/pcos-treatment-homeopathy/" replace />} />
              <Route path="/treatment/erectile-dysfunction" element={<Navigate to="/treatment/erectile-dysfunction-treatment-homeopathy/" replace />} />
              <Route path="/treatment/erectile-dysfunction/" element={<Navigate to="/treatment/erectile-dysfunction-treatment-homeopathy/" replace />} />
              <Route path="/treatment/premature-ejaculation" element={<Navigate to="/treatment/premature-ejaculation-treatment-homeopathy/" replace />} />
              <Route path="/treatment/premature-ejaculation/" element={<Navigate to="/treatment/premature-ejaculation-treatment-homeopathy/" replace />} />
              <Route path="/treatment/vitiligo" element={<Navigate to="/treatment/vitiligo-leucoderma-homeopathy/" replace />} />
              <Route path="/treatment/vitiligo/" element={<Navigate to="/treatment/vitiligo-leucoderma-homeopathy/" replace />} />
              <Route path="/treatment/vitiligo-treatment-homeopathy" element={<Navigate to="/treatment/vitiligo-leucoderma-homeopathy/" replace />} />
              <Route path="/treatment/vitiligo-treatment-homeopathy/" element={<Navigate to="/treatment/vitiligo-leucoderma-homeopathy/" replace />} />
              <Route path="/treatment/insomnia" element={<Navigate to="/treatment/insomnia-sleep-disorders-homeopathy/" replace />} />
              <Route path="/treatment/insomnia/" element={<Navigate to="/treatment/insomnia-sleep-disorders-homeopathy/" replace />} />
              <Route path="/treatment/insomnia-treatment-homeopathy" element={<Navigate to="/treatment/insomnia-sleep-disorders-homeopathy/" replace />} />
              <Route path="/treatment/insomnia-treatment-homeopathy/" element={<Navigate to="/treatment/insomnia-sleep-disorders-homeopathy/" replace />} />

              {/* Client-Side Redirects for Blog Aliases */}
              <Route path="/blog" element={<Navigate to="/news" replace />} />
              <Route path="/blog/" element={<Navigate to="/news" replace />} />
              <Route path="/blog/natural-ibs-treatment" element={<Navigate to="/natural-ibs-treatment" replace />} />
              <Route path="/news/natural-ibs-treatment" element={<Navigate to="/natural-ibs-treatment" replace />} />
              <Route path="/blog/gluten-intolerance" element={<Navigate to="/news/gluten-intolerance" replace />} />
              <Route path="/blog/sciatica" element={<Navigate to="/news/sciatica" replace />} />
              <Route path="/blog/sinusitis" element={<Navigate to="/news/sinusitis" replace />} />
              <Route path="/blog/fistula-in-ano" element={<Navigate to="/news/fistula-in-ano" replace />} />
              <Route path="/blog/intestinal-obstruction" element={<Navigate to="/news/intestinal-obstruction" replace />} />
              <Route path="/blog/lumbar-spondylosis" element={<Navigate to="/news/lumbarSpondylosis" replace />} />
              <Route path="/blog/trigeminal-neuralgia" element={<Navigate to="/news/trigeminalNeuralgia" replace />} />
              <Route path="/blog/vertigo-treatment" element={<Navigate to="/news/vertigo" replace />} />
              <Route path="/blog/vocal-polyps" element={<Navigate to="/news/vocal-polyp" replace />} />
              <Route path="/blog/allergic-rhinitis" element={<Navigate to="/news/allergic-rhinitis" replace />} />
              <Route path="/blog/homeopathy-vs-allopathy-kidney-stones" element={<Navigate to="/news/homeopathy-vs-allopathy-kidneystone" replace />} />
              <Route path="/blog/natural-healing" element={<Navigate to="/news/natural-healing" replace />} />
              <Route path="/blog/gallbladder-stones-vs-kidney-stones" element={<Navigate to="/news/gallbladder-stones-vs-kidney-stones" replace />} />

              {/* Misc */}
              <Route path="/kanishqterms-codition" element={<TermsAndConditions />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/payment-success" element={<PaymentSuccess />} />
              <Route path="/thank-you" element={<ThankYou />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <FloatingCallButton />
        <FirstConsultationPopup />
      </Router>
    </>
  );
}

export default App;
