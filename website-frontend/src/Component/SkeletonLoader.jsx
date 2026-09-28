import React from "react";

/**
 * Skeleton Loading Components
 * Animated grey skeleton components for better loading UX
 */

// Text Line Skeleton
export const SkeletonText = ({ width = "100%", height = "16px", className = "" }) => (
    <div
        className={`skeleton skeleton-text ${className}`}
        style={{ width, height }}
    ></div>
);

// Heading Skeleton
export const SkeletonHeading = ({ width = "60%", className = "" }) => (
    <div
        className={`skeleton skeleton-heading ${className}`}
        style={{ width, height: "32px" }}
    ></div>
);

// Paragraph Skeleton (multiple lines)
export const SkeletonParagraph = ({ lines = 3, className = "" }) => (
    <div className={className}>
        {Array.from({ length: lines }).map((_, i) => (
            <SkeletonText
                key={i}
                width={i === lines - 1 ? "70%" : "100%"}
                className="mb-2"
            />
        ))}
    </div>
);

// Image/Card Skeleton
export const SkeletonImage = ({ width = "100%", height = "200px", className = "" }) => (
    <div
        className={`skeleton skeleton-image ${className}`}
        style={{ width, height, borderRadius: "8px" }}
    ></div>
);

// Card Skeleton
export const SkeletonCard = ({ className = "" }) => (
    <div className={`skeleton-card ${className}`}>
        <SkeletonImage height="180px" className="mb-3" />
        <SkeletonHeading width="80%" className="mb-3" />
        <SkeletonParagraph lines={2} />
    </div>
);

// Treatment Page Skeleton
export const SkeletonTreatmentPage = () => (
    <div className="container my-5">
        {/* Hero Section */}
        <div className="text-center mb-5">
            <SkeletonHeading width="70%" className="mx-auto mb-3" />
            <SkeletonText width="50%" height="20px" className="mx-auto" />
        </div>

        {/* Content Sections */}
        <div className="row mb-5">
            <div className="col-lg-8 mx-auto">
                <SkeletonHeading width="40%" className="mb-3" />
                <SkeletonParagraph lines={4} className="mb-4" />

                <SkeletonHeading width="35%" className="mb-3" />
                <SkeletonParagraph lines={3} className="mb-4" />
            </div>
        </div>

        {/* Symptoms Grid */}
        <div className="row g-3 mb-5">
            {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="col-md-3">
                    <div className="p-3 border rounded">
                        <SkeletonText width="80%" height="18px" className="mx-auto" />
                    </div>
                </div>
            ))}
        </div>

        {/* More Content */}
        <div className="row">
            <div className="col-lg-8 mx-auto">
                <SkeletonParagraph lines={5} />
            </div>
        </div>
    </div>
);

// Blog List Skeleton
export const SkeletonBlogList = ({ count = 6 }) => (
    <div className="container my-5">
        <div className="row g-4">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="col-md-4">
                    <SkeletonCard />
                </div>
            ))}
        </div>
    </div>
);

// Table Skeleton
export const SkeletonTable = ({ rows = 5, cols = 4 }) => (
    <div className="skeleton-table">
        {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={rowIndex} className="skeleton-table-row">
                {Array.from({ length: cols }).map((_, colIndex) => (
                    <div key={colIndex} className="skeleton-table-cell">
                        <SkeletonText width="90%" />
                    </div>
                ))}
            </div>
        ))}
    </div>
);

// List Item Skeleton
export const SkeletonListItem = () => (
    <div className="d-flex align-items-center mb-3">
        <div className="skeleton skeleton-circle me-3" style={{ width: "40px", height: "40px" }}></div>
        <div style={{ flex: 1 }}>
            <SkeletonText width="70%" height="18px" className="mb-2" />
            <SkeletonText width="40%" height="14px" />
        </div>
    </div>
);

// List Skeleton
export const SkeletonList = ({ items = 5 }) => (
    <div>
        {Array.from({ length: items }).map((_, i) => (
            <SkeletonListItem key={i} />
        ))}
    </div>
);

// Full Page Skeleton (generic)
export const SkeletonPage = () => (
    <div className="skeleton-page">
        <div className="container my-5">
            <SkeletonHeading width="50%" className="mx-auto text-center mb-4" />
            <SkeletonText width="40%" className="mx-auto mb-5" />
            <SkeletonParagraph lines={8} />
        </div>
    </div>
);
