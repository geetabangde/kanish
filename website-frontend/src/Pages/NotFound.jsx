import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaHistory, FaHospitalUser, FaStethoscope } from 'react-icons/fa';
import { toast } from 'react-toastify';
import SEO from '../Component/SEO.jsx';

const NotFound = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);

    const searchableItems = [
        // Treatments
        { name: "Sciatica", path: "/treatment/sciatica-pain-relief-greater-noida" },
        { name: "Sinusitis", path: "/treatment/chronic-sinusitis-relief-homeopathy/" },
        { name: "Allergic Rhinitis", path: "/treatment/allergic-rhinitis-dust-allergy/" },
        { name: "IBS", path: "/treatment/ibs-irritable-bowel-syndrome-cure/" },
        { name: "Asthma", path: "/treatment/asthma-management-homeopathy/" },
        { name: "Joint Pains", path: "/treatment/joint-pain-arthritis-homeopathy/" },
        { name: "Skin Complaints", path: "/treatment/skin-diseases-psoriasis-eczema/" },
        { name: "Kidney Stone", path: "/treatment/homeopathy-kidney-stone-removal/" },
        { name: "Child Healthcare", path: "/treatment/pediatric-homeopathy-child-healthcare/" },
        { name: "Lumbar Spondylosis", path: "/treatment/lumbar-spondylosis" },
        { name: "Cervical Spondylosis", path: "/treatment/cervical-spondylosis-neck-pain/" },
        { name: "Vertigo", path: "/treatment/vertigo" },
        { name: "Fistula in Ano", path: "/treatment/fistula-in-ano" },
        { name: "Slip Disc", path: "/treatment/slip-disc-recovery-without-surgery/" },
        { name: "Adenoid Hypertrophy", path: "/treatment/adenoid-hypertrophy-children-homeopathy/" },
        { name: "Gall Stone", path: "/treatment/gallbladder-stone-homeopathy/" },
        { name: "Trigeminal Neuralgia", path: "/treatment/trigeminal-neuralgia-nerve-pain/" },
        { name: "Obesity & Weight Management", path: "/treatment/obesity-weight-management/" },
        { name: "Autism & ADHD in Children", path: "/treatment/autism-adhd-children-homeopathy/" },
        { name: "Erectile Dysfunction", path: "/treatment/erectile-dysfunction-treatment-homeopathy/" },
        { name: "Premature Ejaculation", path: "/treatment/premature-ejaculation-treatment-homeopathy/" },
        { name: "Vitiligo & Leucoderma", path: "/treatment/vitiligo-leucoderma-homeopathy/" },
        { name: "Insomnia & Sleep Disorders", path: "/treatment/insomnia-sleep-disorders-homeopathy/" },
        // Blogs / News
        { name: "Gluten Intolerance", path: "/news/gluten-intolerance" },
        { name: "Anxiety & Stress", path: "/news/homeopathy-for-anxiety-stress-relief" },
        { name: "PCOD", path: "/news/pcod" }
    ];

    const handleInputChange = (e) => {
        const value = e.target.value;
        setSearchQuery(value);

        if (value.trim()) {
            const filtered = searchableItems.filter(item => 
                item.name.toLowerCase().includes(value.toLowerCase())
            ).slice(0, 5); // Limit to 5 suggestions
            setSuggestions(filtered);
        } else {
            setSuggestions([]);
        }
    };

    const handleSearch = (e) => {
        if (e) e.preventDefault();
        if (!searchQuery.trim()) return;

        const query = searchQuery.toLowerCase();
        const match = searchableItems.find(item => 
            item.name.toLowerCase().includes(query)
        );

        if (match) {
            navigate(match.path);
        } else {
            toast.info("No matching treatment or blog found. Try a different keyword.");
        }
    };

    const handleSuggestionClick = (path) => {
        navigate(path);
    };

    const treatments = searchableItems.slice(0, 8); // Showing first 8 as popular treatments

    return (
        <div className="container py-5 mt-5">
            <SEO
                title="Page Not Found | Kanishk Homeopathy"
                description="The page you are looking for could not be found. Browse our homeopathy treatments or contact Kanishk Homeopathy."
                noindex={true}
            />
            <div className="row justify-content-center text-center">
                <div className="col-lg-8">
                    <div className="error-content">
                        <h1 className="display-1 fw-bold text-primary mb-0" style={{ fontSize: '120px' }}>404</h1>
                        <h2 className="fw-bold mb-4">Page Not Found</h2>
                        <p className="text-muted mb-5 fs-5">
                            Oops! The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                        </p>

                        <div className="search-box mb-5 mx-auto position-relative" style={{ maxWidth: '500px' }}>
                            <form onSubmit={handleSearch}>
                                <div className="input-group input-group-lg shadow-sm">
                                    <span className="input-group-text bg-white border-end-0">
                                        <FaSearch className="text-muted" />
                                    </span>
                                    <input 
                                        type="text" 
                                        className="form-control border-start-0 py-3" 
                                        placeholder="Search for treatments or blogs..." 
                                        value={searchQuery}
                                        onChange={handleInputChange}
                                        autoComplete="off"
                                    />
                                    <button className="btn btn-primary px-4" type="submit">Search</button>
                                </div>
                            </form>

                            {/* Suggestions Dropdown */}
                            {suggestions.length > 0 && (
                                <ul className="list-group position-absolute w-100 shadow-lg text-start" style={{ zIndex: 1000 }}>
                                    {suggestions.map((item, index) => (
                                        <li 
                                            key={index} 
                                            className="list-group-item list-group-item-action p-0"
                                        >
                                            <button
                                                type="button"
                                                className="w-100 text-start border-0 bg-transparent px-3 py-2"
                                                style={{ cursor: 'pointer', color: 'inherit' }}
                                                onClick={() => handleSuggestionClick(item.path)}
                                            >
                                                <FaSearch className="me-2 text-muted small" />
                                                {item.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="treatment-links mb-5">
                            <h3 className="fw-bold mb-4 d-flex align-items-center justify-content-center fs-4">
                                <FaStethoscope className="me-2 text-primary" /> Popular Treatments
                            </h3>
                            <div className="d-flex flex-wrap justify-content-center gap-2">
                                {treatments.map((t, index) => (
                                    <Link 
                                        key={index} 
                                        to={t.path} 
                                        className="btn btn-outline-primary rounded-pill px-4"
                                    >
                                        {t.name}
                                    </Link>
                                ))}
                                <Link to="/" className="btn btn-outline-primary rounded-pill px-4">View All</Link>
                            </div>
                        </div>

                        <div className="action-buttons">
                            <Link to="/" className="btn btn-primary btn-lg px-5 py-3 rounded-pill shadow">
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NotFound;
