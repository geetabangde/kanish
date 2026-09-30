import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import SEO from "../../Component/SEO.jsx";
import Appoinmentform from "../../Component/tretmentAppoimentfoms.jsx";
import RelatedTreatmentsWidget from "../../Component/RelatedTreatmentsWidget.jsx";

export function AutismAdhdChildrenPage() {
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
        "name": "Autism & ADHD in Children",
        "item": "https://www.kanishkhomeopathy.com/treatment/autism-adhd-children-homeopathy/"
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can homeopathy cure Autism Spectrum Disorder (ASD) or ADHD in children?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Homeopathy does not claim to 'cure' Autism or ADHD, as both are lifelong neurodevelopmental conditions. Rather, homeopathy serves as a safe, supportive, and complementary constitutional therapy. It helps manage co-existing symptoms like sensory overload, hyper-reactivity, sleep difficulties, emotional meltdowns, and chronic digestive complaints, supporting the child's overall well-being and responsiveness to developmental therapies."
        }
      },
      {
        "@type": "Question",
        "name": "Are homeopathic medicines safe for young children with autism and ADHD?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Homeopathic remedies are gentle, natural, non-toxic, and free from synthetic chemicals or sedatives. Unlike conventional psychiatric stimulants, they do not cause drowsiness, lethargy, or physical dependence. The tiny sweet globules are also easy and stress-free for sensory-sensitive children to take."
        }
      },
      {
        "@type": "Question",
        "name": "Can homeopathic care be taken alongside Speech Therapy and Occupational Therapy?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, absolutely. A collaborative multidisciplinary approach provides the best results for the child. By helping calm the nervous system, reducing sensory defensiveness, and improving attention span, homeopathic constitutional support often enables children to participate more calmly and productively in speech, occupational (OT), and behavioral therapy sessions."
        }
      },
      {
        "@type": "Question",
        "name": "Why do many children with autism or ADHD have chronic stomach and gut problems?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The gut and brain communicate continuously through the gut-brain axis and the vagus nerve. Many children on the spectrum experience gut dysbiosis, chronic constipation, bloating, and food intolerances. Physical abdominal pain increases sensory irritability and behavioral meltdowns. Homeopathy holistically addresses this gut-brain connection to relieve stomach distress and promote behavioral calmness."
        }
      },
      {
        "@type": "Question",
        "name": "How does homeopathic treatment address severe sleep issues in children?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Children with autism or ADHD frequently experience difficulty falling asleep, restlessness at bedtime, and frequent night waking. Constitutional homeopathic remedies help regulate nervous system excitability naturally without synthetic sedatives or melatonin, encouraging restful and restorative sleep."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to see positive changes in a child's behavior and focus?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Because constitutional homeopathic support works at a deep physiological level, improvements occur gradually and steadily. Parents commonly report improvements in sleep quality, digestive regularity, and reduction in aggressive meltdowns within 6 to 12 weeks, followed by progressive improvements in eye contact and attention span."
        }
      }
    ]
  };

  const patientFaqs = [
    {
      q: "Can homeopathy cure Autism Spectrum Disorder (ASD) or ADHD in children?",
      a: "Homeopathy does not claim to 'cure' Autism or ADHD, as both are lifelong neurodevelopmental conditions. Rather, homeopathy serves as a safe, supportive, and complementary constitutional therapy. It helps manage co-existing symptoms like sensory overload, hyper-reactivity, sleep difficulties, emotional meltdowns, and chronic digestive complaints, supporting the child's overall well-being and responsiveness to developmental therapies."
    },
    {
      q: "Are homeopathic medicines safe for young children with autism and ADHD?",
      a: "Yes. Homeopathic remedies are gentle, natural, non-toxic, and free from synthetic chemicals or sedatives. Unlike conventional psychiatric stimulants, they do not cause drowsiness, lethargy, or physical dependence. The tiny sweet globules are also easy and stress-free for sensory-sensitive children to take."
    },
    {
      q: "Can homeopathic care be taken alongside Speech Therapy and Occupational Therapy?",
      a: "Yes, absolutely. A collaborative multidisciplinary approach provides the best results for the child. By helping calm the nervous system, reducing sensory defensiveness, and improving attention span, homeopathic constitutional support often enables children to participate more calmly and productively in speech, occupational (OT), and behavioral therapy sessions."
    },
    {
      q: "Why do many children with autism or ADHD have chronic stomach and gut problems?",
      a: "The gut and brain communicate continuously through the gut-brain axis and the vagus nerve. Many children on the spectrum experience gut dysbiosis, chronic constipation, bloating, and food intolerances. Physical abdominal pain increases sensory irritability and behavioral meltdowns. Homeopathy holistically addresses this gut-brain connection to relieve stomach distress and promote behavioral calmness."
    },
    {
      q: "How does homeopathic treatment address severe sleep issues in children?",
      a: "Children with autism or ADHD frequently experience difficulty falling asleep, restlessness at bedtime, and frequent night waking. Constitutional homeopathic remedies help regulate nervous system excitability naturally without synthetic sedatives or melatonin, encouraging restful and restorative sleep."
    },
    {
      q: "How long does it take to see positive changes in a child's behavior and focus?",
      a: "Because constitutional homeopathic support works at a deep physiological level, improvements occur gradually and steadily. Parents commonly report improvements in sleep quality, digestive regularity, and reduction in aggressive meltdowns within 6 to 12 weeks, followed by progressive improvements in eye contact and attention span."
    }
  ];

  return (
    <>
      <SEO
        title="Homeopathic Support for Children with Autism & ADHD | Greater Noida"
        description="Compassionate homeopathic support for children with Autism and ADHD in Greater Noida West. Gentle, non-sedative care to ease sensory overload, hyperactivity, sleep, and gut distress."
        keywords="Autism and ADHD in Children, Homeopathic Support for Autism, Homeopathy for ADHD Children, Pediatric Homeopathy Greater Noida, Child Neurodevelopmental Support, Sensory Overload Homeopathy"
        canonical="https://www.kanishkhomeopathy.com/treatment/autism-adhd-children-homeopathy/"
        jsonLd={[faqSchema, breadcrumb]}
      />

      <div className="bg-light text-dark">
        {/* HERO SECTION */}
        <section className="py-5 bg-white border-bottom">
          <div className="container text-center">
            <h1 className="display-5 fw-bold mb-3">
              Homeopathic Support for Children with Autism & ADHD
            </h1>
            <p className="fs-5 text-muted">
              Understand Autism and ADHD in children, symptoms, underlying factors, evaluation, and safe
              natural homeopathic support to improve sensory balance, emotional stability, and overall quality of life.
            </p>
          </div>
        </section>

        {/* WHAT IS SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">What is Autism & ADHD in Children?</h2>
            <p className="fs-5 text-muted">
              Autism Spectrum Disorder (ASD) and Attention-Deficit/Hyperactivity Disorder (ADHD) are
              neurodevelopmental conditions that affect how children perceive the world, process sensory
              information, communicate, and regulate attention and behavior. Autism typically involves differences
              in social communication, eye contact, repetitive behaviors, and sensory sensitivities. ADHD is
              characterized by persistent patterns of inattention, physical hyperactivity, impulsivity, and executive
              dysfunction. In many children, these conditions co-exist, presenting a unique blend of sensory and focus challenges.
            </p>
            <p className="fs-5 text-muted">
              For parents, navigating these developmental challenges can be deeply demanding. Managing daily meltdowns,
              sensory overstimulation in noisy environments, severe sleep disturbances, and school difficulties often
              places immense strain on the whole family. Many conventional pharmaceutical medications rely on stimulants
              or sedatives that may trigger troubling side effects such as appetite suppression, mood swings, or emotional blunting.
            </p>
            <div className="alert alert-light border p-4 my-3 text-muted">
              <h6 className="fw-bold text-dark mb-2">Important Medical Disclaimer (YMYL Healthcare Standard)</h6>
              <p className="small mb-0">
                Autism and ADHD are neurodevelopmental variations, not illnesses with a quick pharmaceutical cure.
                At Kanishk Homeopathy, homeopathic treatment is provided as a <strong>supportive, complementary, and holistic
                healthcare approach</strong>. It aims to soothe nervous system hyper-reactivity, alleviate chronic gut issues,
                and improve sleep and emotional calm. Homeopathy does not replace essential interventions such as
                Speech Therapy, Occupational Therapy (OT), Behavioral Therapy, or clinical evaluations by developmental
                pediatricians. We actively advocate a collaborative, multidisciplinary roadmap for your child's best future.
              </p>
            </div>
            <p className="fs-5 text-muted">
              As part of our dedicated <Link to="/treatment/pediatric-homeopathy-child-healthcare/">Child Healthcare Problems</Link> care,
              we provide a gentle, non-sedating path that honors each child's individuality. By addressing physical discomfort,
              gut health, and emotional triggers together, homeopathy helps children feel more comfortable in their bodies.
              Learn more about our clinic on our <Link to="/about">About Us</Link> page.
            </p>
          </div>
        </section>

        {/* COMMON SYMPTOMS */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Are you experiencing these symptoms?</h2>

            <div className="row g-4">
              {[
                "Delayed speech or communication challenges",
                "Sensory sensitivities to sounds, lights, or textures",
                "Repetitive motor movements (stimming, rocking, flapping)",
                "Constant motor restlessness and hyperactivity",
                "Short attention span and easy distractibility",
                "Frequent emotional meltdowns and frustration",
                "Difficulty falling or staying asleep at night",
                "Chronic digestive complaints and food pickiness"
              ].map((symptom, index) => (
                <div key={index} className="col-md-4 col-sm-6">
                  <div className="p-3 rounded shadow-sm bg-white h-100 border d-flex align-items-center">
                    <FaCheckCircle className="text-success me-3 fs-4 flex-shrink-0" />
                    <h6 className="fw-bold mb-0 text-dark">{symptom}</h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CAUSES SECTION */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Causes & Contributing Factors</h2>
            <p className="fs-5 text-muted">
              While the precise origins of autism and ADHD involve complex neurobiological mechanisms, several key factors contribute to their expression and symptom severity:
            </p>

            <ul className="fs-5 text-muted">
              <li>Genetic predisposition and family neurodevelopmental patterns</li>
              <li>Differences in brain neurotransmitter regulation (such as dopamine and serotonin)</li>
              <li>Sensory processing variations in the central nervous system</li>
              <li>Gut-brain axis dysbiosis and chronic gastrointestinal inflammation</li>
              <li>Food intolerances, including sensitivity to dairy or <Link to="/treatment/gluten-intolerance">Gluten Intolerance</Link></li>
              <li>Immune system sensitivities and recurrent infections, such as <Link to="/treatment/adenoid-hypertrophy-children-homeopathy/">Adenoid Hypertrophy</Link></li>
              <li>Environmental factors and prenatal/perinatal influences</li>
              <li>Sleep deprivation exacerbating daytime behavioral volatility</li>
            </ul>
            <p className="fs-5 text-muted">
              A critical factor frequently observed in neurodivergent children is the <strong>gut-brain connection</strong>.
              The digestive tract and brain communicate continuously via the vagus nerve. When a child suffers from chronic
              constipation, bloating, or food intolerances, the resulting physical discomfort significantly reduces sensory
              tolerance, leading to heightened anxiety, agitation, and behavioral meltdowns. Addressing digestion and gut health
              is therefore a vital cornerstone of holistic care.
            </p>
          </div>
        </section>

        {/* HOW IS IT DIAGNOSED */}
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <h2 className="fw-bold mb-4 text-center">How is it Evaluated & Diagnosed?</h2>

            <div className="row g-4">
              {[
                {
                  title: "Developmental Milestone Review",
                  desc: "Evaluating speech timeline, motor skills, social interaction, and early childhood developmental milestones."
                },
                {
                  title: "Behavioral & Sensory Profiling",
                  desc: "Observing attention patterns, activity levels, repetitive habits, and specific sensory triggers."
                },
                {
                  title: "Dietary & Digestive Assessment",
                  desc: "Evaluating eating habits, food texture aversions, chronic bowel irregularities, and sleep routines."
                },
                {
                  title: "Multidisciplinary Evaluation",
                  desc: "Reviewing reports from developmental pediatricians, speech therapists, and occupational therapists."
                }
              ].map((item, index) => (
                <div key={index} className="col-md-3 col-sm-6">
                  <div className="p-4 rounded bg-light border h-100 shadow-sm">
                    <h5 className="fw-bold">{item.title}</h5>
                    <p className="mb-0 text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MANAGEMENT & TREATMENT */}
        <section className="py-5">
          <div className="container">
            <h2 className="fw-bold mb-3">Management & Treatment</h2>

            <ul className="fs-5 text-muted">
              <li>Consistent Speech and Language Therapy to develop functional communication.</li>
              <li>Occupational Therapy (OT) and sensory integration exercises.</li>
              <li>Structured daily routines and visual schedules to reduce transitional anxiety.</li>
              <li>Nutritious, gut-friendly diet eliminating artificial food colorings and excessive sugar.</li>
              <li>Promoting regular sleep schedules and screen-free bedtime routines.</li>
              <li>Individualized homeopathic constitutional treatment for gentle, non-sedating symptom support.</li>
              <li>Continuous parental counseling and milestone tracking.</li>
            </ul>

            <h3 className="fw-bold mt-4 mb-3">Why Homeopathy Works for Children with Autism & ADHD</h3>
            <p className="fs-5 text-muted">
              Homeopathy is uniquely suited for pediatric care because it treats the child as a complete individual rather
              than targeting isolated symptoms. Homeopathic medicines are prepared from natural sources and are exceptionally
              diluted, ensuring they are free from chemical toxicity, dependency, or sedative side effects. Because the sweet
              globules dissolve easily without a bitter taste, taking them is entirely stress-free for sensory-sensitive children.
            </p>
            <p className="fs-5 text-muted">
              During a comprehensive consultation, our doctors evaluate the child's sensory preferences, sleep quality,
              digestive function, emotional triggers, and birth history. Well-known constitutional remedies—such as
              <em>Baryta Carbonica</em> (for developmental delays and speech shyness), <em>Chamomilla</em> (for intense irritability
              and low frustration threshold), <em>Hyoscyamus</em> (for hyperactive restlessness and impulsivity), <em>Tarentula Hispanica</em>
              (for constant physical motion soothed by rhythmic music), and <em>Silicea</em> (for sensory defensiveness and weak assimilation)—are
              selected to restore internal nervous system equilibrium gently.
            </p>
            <p className="fs-5 text-muted">
              When a child sleeps more soundly, experiences less abdominal discomfort, and feels calmer inside, their ability to focus,
              connect with parents, and make steady breakthroughs in occupational and speech therapies increases substantially.
            </p>
          </div>
        </section>

        <RelatedTreatmentsWidget currentId="autism-adhd-children" />

        <Appoinmentform />

        {/* PATIENT FAQS */}
        <section className="py-5 bg-white border-top">
          <div className="container">
            <h2 className="fw-bold text-center mb-4">Patient FAQs</h2>
            <div className="row g-4">
              {patientFaqs.map((item, index) => (
                <div key={index} className="col-md-6">
                  <div className="p-4 border rounded h-100 bg-light">
                    <h5 className="fw-bold">{item.q}</h5>
                    <p className="mb-0 text-muted">{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="py-5 bg-warning text-dark text-center">
          <div className="container">
            <h2 className="fw-bold mb-2">Looking for Gentle Support for Your Child?</h2>
            <p className="fs-5 mb-3">
              Discover safe, compassionate, and personalized homeopathic care tailored to your child's developmental journey.
            </p>

            <Link
              className="btn btn-dark btn-lg px-4"
              to="/"
              state={{ scrollTo: "appointment-form" }}
            >
              Book a Consultation
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

export default AutismAdhdChildrenPage;
