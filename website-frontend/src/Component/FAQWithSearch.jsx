import React, { useState, useEffect } from "react";
import Accordion from "react-bootstrap/Accordion";
import { FaSearch } from "react-icons/fa";

/**
 * FAQ Component with Real-time Search Filter
 * 
 * @param {Array} faqData - Array of FAQ objects with 'q' (question) and 'a' (answer)
 * @param {Boolean} showSearch - Show search input if FAQ count >= 5 (default: auto-detect)
 */
export function FAQWithSearch({ faqData = [], showSearch = null }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredFAQs, setFilteredFAQs] = useState(faqData);

    // Auto-show search if 5+ FAQs
    const shouldShowSearch = showSearch !== null ? showSearch : faqData.length >= 5;

    useEffect(() => {
        if (!searchTerm.trim()) {
            setFilteredFAQs(faqData);
            return;
        }

        const lowerSearch = searchTerm.toLowerCase();
        const filtered = faqData.filter(
            (item) =>
                item.q.toLowerCase().includes(lowerSearch) ||
                item.a.toLowerCase().includes(lowerSearch)
        );
        setFilteredFAQs(filtered);
    }, [searchTerm, faqData]);

    // Inject FAQ JSON-LD schema
    useEffect(() => {
        const faqSchema = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqData.map((item) => ({
                "@type": "Question",
                "name": item.q,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": item.a
                }
            }))
        };

        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-faq-search-jsonld", "true");
        script.textContent = JSON.stringify(faqSchema);
        document.head.appendChild(script);

        return () => {
            const old = document.querySelectorAll('script[data-faq-search-jsonld]');
            old.forEach((s) => s.remove());
        };
    }, [faqData]);

    return (
        <div className="container my-5">
            {/* FAQ Heading */}
            <h2 className="text-center mb-4 fw-bold">Frequently Asked Questions</h2>

            {/* Search Input - Only shown if 5+ FAQs */}
            {shouldShowSearch && (
                <div className="faq-search-wrapper mb-4">
                    <div className="position-relative mx-auto" style={{ maxWidth: "600px" }}>
                        <FaSearch className="faq-search-icon" />
                        <input
                            type="text"
                            className="form-control faq-search-input"
                            placeholder="Search questions..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            aria-label="Search FAQs"
                        />
                        {searchTerm && (
                            <button
                                className="btn btn-sm faq-clear-btn"
                                onClick={() => setSearchTerm("")}
                                aria-label="Clear search"
                            >
                                ✕
                            </button>
                        )}
                    </div>
                    {searchTerm && (
                        <p className="text-center text-muted mt-2 mb-0">
                            Found {filteredFAQs.length} {filteredFAQs.length === 1 ? 'result' : 'results'}
                        </p>
                    )}
                </div>
            )}

            {/* FAQ Accordion */}
            {filteredFAQs.length > 0 ? (
                <Accordion flush>
                    {filteredFAQs.map((item, index) => (
                        <Accordion.Item
                            eventKey={index.toString()}
                            key={index}
                            className="mb-3 border rounded faq-item"
                        >
                            <Accordion.Header className="custom-accordion-header">
                                {item.q}
                            </Accordion.Header>
                            <Accordion.Body>{item.a}</Accordion.Body>
                        </Accordion.Item>
                    ))}
                </Accordion>
            ) : (
                <div className="text-center py-5">
                    <p className="text-muted fs-5">No FAQs match your search. Try different keywords.</p>
                    <button
                        className="btn btn-outline-primary mt-2"
                        onClick={() => setSearchTerm("")}
                    >
                        Clear Search
                    </button>
                </div>
            )}
        </div>
    );
}
