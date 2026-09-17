import React from 'react';
import { Link } from 'react-router-dom';

const allTreatments = [
  {
    id: "allergic-rhinitis",
    title: "Allergic Rhinitis",
    image: "/images/allergic_rhinitis.webp",
    link: "/treatment/allergic-rhinitis-dust-allergy/"
  },
  {
    id: "asthma",
    title: "Asthma Management",
    image: "/images/asthma.webp",
    link: "/treatment/asthma-management-homeopathy/"
  },
  {
    id: "cervical-spondylosis",
    title: "Cervical Spondylosis",
    image: "/images/cervical_spondylosis.webp",
    link: "/treatment/cervical-spondylosis-neck-pain/"
  },
  {
    id: "sinusitis",
    title: "Chronic Sinusitis",
    image: "/images/sinusitis.webp",
    link: "/treatment/chronic-sinusitis-relief-homeopathy/"
  },
  {
    id: "adenoid-hypertrophy",
    title: "Adenoid Hypertrophy",
    image: "/images/adenoid_hypertrophy.webp",
    link: "/treatment/adenoid-hypertrophy-children-homeopathy/"
  },
  {
    id: "slip-disc",
    title: "Slip Disc Recovery",
    image: "/images/slip_disc.webp",
    link: "/treatment/slip-disc-recovery-without-surgery/"
  },
  {
    id: "joint-pains",
    title: "Joint Pain & Arthritis",
    image: "/images/joint_pains.webp",
    link: "/treatment/joint-pain-arthritis-homeopathy/"
  },
  {
    id: "lifestyle-disorders",
    title: "Lifestyle Disorders",
    image: "/images/lifestyle_disorders.webp",
    link: "/treatment/lifestyle-disorders-diabetes-hypertension/"
  },
  {
    id: "trigeminal-neuralgia",
    title: "Trigeminal Neuralgia",
    image: "/images/trigeminal_neuralgia.webp",
    link: "/treatment/trigeminal-neuralgia-nerve-pain/"
  },
  {
    id: "child-healthcare",
    title: "Child Healthcare",
    image: "/images/child_healthcare.webp",
    link: "/treatment/pediatric-homeopathy-child-healthcare/"
  },
  {
    id: "gall-stone",
    title: "Gallbladder Stone",
    image: "/images/gall_stone.webp",
    link: "/treatment/gallbladder-stone-homeopathy/"
  },
  {
    id: "skin-complaints",
    title: "Skin Diseases",
    image: "/images/skin_complaints.webp",
    link: "/treatment/skin-diseases-psoriasis-eczema/"
  },
  {
    id: "ibs",
    title: "IBS Treatment",
    image: "/images/ibs.webp",
    link: "/treatment/ibs-irritable-bowel-syndrome-cure/"
  },
  {
    id: "lumbar-spondylosis",
    title: "Lumbar Spondylosis",
    image: "/images/lumbar_spondylosis.webp",
    link: "/treatment/lumbar-spondylosis/"
  },
  {
    id: "sciatica",
    title: "Sciatica Relief",
    image: "/images/slip_disc.webp",
    link: "/treatment/sciatica-pain-relief-greater-noida/"
  },
  {
    id: "kidney-stone",
    title: "Kidney Stone Treatment",
    image: "/images/ibs.webp",
    link: "/treatment/homeopathy-kidney-stone-removal/"
  },
  {
    id: "pcos-treatment",
    title: "PCOS/PCOD",
    image: "/images/ibs.webp",
    link: "/treatment/pcos-treatment-homeopathy/"
  },
  {
    id: "hair-fall-treatment",
    title: "Hair Fall & Alopecia",
    image: "/images/skin_complaints.webp",
    link: "/treatment/hair-fall-treatment-homeopathy/"
  },
  {
    id: "thyroid-disorder",
    title: "Thyroid Disorders",
    image: "/images/lifestyle_disorders.webp",
    link: "/treatment/thyroid-disorder-homeopathy/"
  },
  {
    id: "migraine-headache",
    title: "Migraine & Headache",
    image: "/images/trigeminal_neuralgia.webp",
    link: "/treatment/migraine-headache-homeopathy/"
  },
  {
    id: "leucorrhoea-treatment",
    title: "Leucorrhoea Treatment",
    image: "/images/ibs.webp",
    link: "/treatment/leucorrhoea-homeopathy/"
  },
  {
    id: "eczema-treatment",
    title: "Eczema & Atopic Dermatitis",
    image: "/images/skin_complaints.webp",
    link: "/treatment/eczema-atopic-dermatitis/"
  },
  {
    id: "anxiety-depression",
    title: "Anxiety & Depression Relief",
    image: "/images/lifestyle_disorders.webp",
    link: "/treatment/anxiety-depression-homeopathy/"
  },
  {
    id: "piles-fistula",
    title: "Piles & Fistula Treatment",
    image: "/images/ibs.webp",
    link: "/treatment/piles-fistula-homeopathy/"
  },
  {
    id: "obesity-weight-management",
    title: "Obesity & Weight Management",
    image: "/images/lifestyle_disorders.webp",
    link: "/treatment/obesity-weight-management/"
  },
  {
    id: "autism-adhd-children",
    title: "Autism & ADHD in Children",
    image: "/images/child_healthcare.webp",
    link: "/treatment/autism-adhd-children-homeopathy/"
  },
  {
    id: "erectile-dysfunction",
    title: "Erectile Dysfunction",
    image: "/images/lifestyle_disorders.webp",
    link: "/treatment/erectile-dysfunction-treatment-homeopathy/"
  },
  {
    id: "premature-ejaculation",
    title: "Premature Ejaculation",
    image: "/images/lifestyle_disorders.webp",
    link: "/treatment/premature-ejaculation-treatment-homeopathy/"
  },
  {
    id: "vitiligo-leucoderma",
    title: "Vitiligo & Leucoderma",
    image: "/images/skin_complaints.webp",
    link: "/treatment/vitiligo-leucoderma-homeopathy/"
  },
  {
    id: "insomnia-sleep-disorders",
    title: "Insomnia & Sleep Disorders",
    image: "/images/lifestyle_disorders.webp",
    link: "/treatment/insomnia-sleep-disorders-homeopathy/"
  }
];

export default function RelatedTreatmentsWidget({ currentId }) {
  const related = allTreatments.filter(t => t.id !== currentId).slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="py-5 bg-light border-top">
      <div className="container">
        <h3 className="fw-bold text-center mb-4">Related Treatments</h3>
        <div className="row g-4 justify-content-center">
          {related.map(treatment => (
            <div key={treatment.id} className="col-md-4 col-sm-6">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={treatment.image}
                  className="card-img-top"
                  alt={treatment.title}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body text-center d-flex flex-column">
                  <h5 className="card-title fw-bold mb-3">{treatment.title}</h5>
                  <div className="mt-auto">
                    <Link to={treatment.link} className="btn btn-outline-dark w-100">
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
