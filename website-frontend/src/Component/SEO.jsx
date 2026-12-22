import { useEffect } from "react";

const setMeta = (name, content) => {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

const setProperty = (property, content) => {
  let tag = document.querySelector(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("property", property);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
};

const SEO = ({
  title,
  description,
  keywords,
  canonical,
  jsonLd,
  noindex = false,
}) => {
  useEffect(() => {
    if (title) document.title = title;
    if (description) setMeta("description", description);
    if (keywords) setMeta("keywords", keywords);

    // Robots index / noindex
    if (noindex) {
      setMeta("robots", "noindex, nofollow");
    } else {
      setMeta("robots", "index, follow");
    }

    if (canonical) {
      // Normalize to non-www canonical domain
      const normalizedCanonical = canonical.replace(
        "https://www.kanishkhomeopathy.com",
        "https://kanishkhomeopathy.com"
      );

      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = normalizedCanonical;
      setProperty("og:url", normalizedCanonical);
    }

    // Open Graph
    if (title) setProperty("og:title", title);
    if (description) setProperty("og:description", description);
    setProperty("og:type", "website");

    // JSON-LD Structured Data
    // Remove any previously injected page-level JSON-LD
    const oldScripts = document.querySelectorAll('script[data-seo-jsonld]');
    oldScripts.forEach((s) => s.remove());

    if (jsonLd) {
      // Deep sanitize any www. references in JSON-LD
      const jsonString = JSON.stringify(jsonLd).replace(
        /https:\/\/www\.kanishkhomeopathy\.com/g,
        "https://kanishkhomeopathy.com"
      );
      const cleanedSchemas = JSON.parse(jsonString);
      // FAQPage markup comes from FAQWithSearch, built from the questions shown on the page.
      // Skipping it here avoids two FAQPage blocks on one page.
      const schemas = (Array.isArray(cleanedSchemas) ? cleanedSchemas : [cleanedSchemas]).filter(
        (schema) => schema["@type"] !== "FAQPage"
      );
      schemas.forEach((schema) => {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.setAttribute("data-seo-jsonld", "true");
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      });
    }

    return () => {
      // Cleanup JSON-LD on unmount
      const scripts = document.querySelectorAll('script[data-seo-jsonld]');
      scripts.forEach((s) => s.remove());
    };
  }, [title, description, keywords, canonical, jsonLd, noindex]);

  return null;
};

export default SEO;

