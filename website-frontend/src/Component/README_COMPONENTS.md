# Component Usage Guide

## 1. FAQWithSearch Component

### Overview
A reusable FAQ component with real-time search filtering. Automatically shows search input when FAQ count >= 5.

### Usage

```jsx
import { FAQWithSearch } from "../Component/FAQWithSearch";

// Define FAQ data
const myFaqData = [
  {
    q: "What is Sciatica?",
    a: "Sciatica is a condition characterized by pain along the sciatic nerve..."
  },
  {
    q: "How is it treated?",
    a: "Treatment options include homeopathy, physiotherapy..."
  }
  // ... more FAQs
];

// In your component
<FAQWithSearch faqData={myFaqData} />

// Force show/hide search (optional)
<FAQWithSearch faqData={myFaqData} showSearch={true} />
```

### Features
- ✅ Real-time search filter
- ✅ Auto-show search for 5+ FAQs
- ✅ Auto-inject FAQ JSON-LD schema for SEO
- ✅ Responsive design
- ✅ No results message with clear button
- ✅ Result count display

### Props
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| faqData | Array | [] | Array of {q, a} objects |
| showSearch | Boolean | null | Force show/hide search (null = auto) |

---

## 2. SkeletonLoader Components

### Overview
Animated skeleton loading components for better UX during page loads.

### Available Components

#### Basic Elements
```jsx
import { SkeletonText, SkeletonHeading, SkeletonParagraph, SkeletonImage } from "../Component/SkeletonLoader";

// Text line
<SkeletonText width="80%" height="16px" />

// Heading
<SkeletonHeading width="60%" />

// Multiple lines of text
<SkeletonParagraph lines={3} />

// Image placeholder
<SkeletonImage width="100%" height="200px" />
```

#### Pre-built Page Skeletons
```jsx
import { 
  SkeletonTreatmentPage, 
  SkeletonBlogList, 
  SkeletonPage,
  SkeletonCard,
  SkeletonTable,
  SkeletonList
} from "../Component/SkeletonLoader";

// For treatment pages
<SkeletonTreatmentPage />

// For blog listing
<SkeletonBlogList count={6} />

// Generic page skeleton
<SkeletonPage />

// Single card
<SkeletonCard />

// Table skeleton
<SkeletonTable rows={5} cols={4} />

// List skeleton
<SkeletonList items={5} />
```

### Usage in Suspense Fallback
```jsx
import { Suspense } from "react";
import { SkeletonTreatmentPage } from "./Component/SkeletonLoader";

<Suspense fallback={<SkeletonTreatmentPage />}>
  <YourLazyComponent />
</Suspense>
```

### Customization
All skeleton components accept className for custom styling:
```jsx
<SkeletonText className="my-custom-class" />
```

---

## Implementation Examples

### Example 1: Treatment Page with FAQs
```jsx
import React from "react";
import { FAQWithSearch } from "../../Component/FAQWithSearch";

export function MyTreatmentPage() {
  const faqData = [
    { q: "Question 1?", a: "Answer 1" },
    { q: "Question 2?", a: "Answer 2" },
    { q: "Question 3?", a: "Answer 3" },
    { q: "Question 4?", a: "Answer 4" },
    { q: "Question 5?", a: "Answer 5" }
  ];

  return (
    <div>
      <h1>Treatment Page</h1>
      {/* Your content */}
      
      {/* FAQ Section with automatic search */}
      <FAQWithSearch faqData={faqData} />
    </div>
  );
}
```

### Example 2: Lazy Loading with Skeleton
```jsx
// In App.jsx
import { SkeletonTreatmentPage } from "./Component/SkeletonLoader";

const SciaticaPage = lazy(() => import("./Pages/treatment/SciaticaPage.jsx"));

<Suspense fallback={<SkeletonTreatmentPage />}>
  <Routes>
    <Route path="/treatment/sciatica" element={<SciaticaPage />} />
  </Routes>
</Suspense>
```

### Example 3: Custom Skeleton
```jsx
import { SkeletonHeading, SkeletonParagraph, SkeletonImage } from "./Component/SkeletonLoader";

function MyCustomSkeleton() {
  return (
    <div className="container my-5">
      <SkeletonImage height="300px" className="mb-4" />
      <SkeletonHeading width="70%" className="mb-3" />
      <SkeletonParagraph lines={5} />
    </div>
  );
}
```

---

## Styling

### CSS Classes
All components use these base classes that can be customized in App.css:

- `.skeleton` - Base skeleton animation
- `.skeleton-text` - Text line skeleton
- `.skeleton-heading` - Heading skeleton
- `.skeleton-image` - Image/card skeleton
- `.faq-search-input` - FAQ search input
- `.faq-search-icon` - Search icon
- `.faq-item` - FAQ accordion item

### Animation
The skeleton uses a smooth gradient animation defined in App.css:
```css
@keyframes skeleton-loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

---

## Best Practices

1. **FAQWithSearch**
   - Use structured FAQ data with clear questions and answers
   - Minimum 60-word answers for SEO (Google recommendation)
   - Keep questions conversational (how people actually search)

2. **SkeletonLoader**
   - Match skeleton layout to actual content layout
   - Use appropriate skeleton for content type (TreatmentPage vs BlogList)
   - Don't show skeleton for < 200ms loads (use timeout if needed)

3. **Performance**
   - Skeletons are lightweight - use liberally
   - FAQ search is debounced for performance
   - Both components are optimized for React.memo if needed

---

## Browser Support
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

---

## Troubleshooting

**FAQ search not showing:**
- Check if faqData.length >= 5
- Or manually set showSearch={true}

**Skeleton not animating:**
- Check if skeleton.css is imported in App.css
- Verify browser supports CSS animations

**JSON-LD not injecting:**
- Check browser console for errors
- Verify FAQ data structure matches {q, a} format
