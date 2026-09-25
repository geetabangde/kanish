/**
 * Utility to calculate word count and estimated reading time for articles.
 * Standard average reading speed: 200 words per minute.
 *
 * @param {string | HTMLElement} content - Text string or DOM element containing article content
 * @param {number} [wordsPerMinute=200] - Words per minute speed benchmark
 * @returns {{ words: number, minutes: number, badgeText: string }}
 */
export function calculateReadTime(content, wordsPerMinute = 200) {
  let text = "";

  if (typeof content === "string") {
    text = content;
  } else if (content && typeof content === "object") {
    if (content.innerText) {
      text = content.innerText;
    } else if (content.textContent) {
      text = content.textContent;
    }
  }

  // Clean text and count words (filter out empty strings)
  const cleanText = text.trim().replace(/\s+/g, " ");
  const words = cleanText ? cleanText.split(" ").filter((w) => w.length > 0).length : 0;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));

  return {
    words,
    minutes,
    badgeText: `⏱ ${minutes} Min Read`,
  };
}

/**
 * Dynamically calculates word count of the current blog post
 * and injects a "⏱ X Min Read" badge directly below the blog H1 / title.
 *
 * @returns {HTMLElement | null} The injected badge element, or null if not applicable.
 */
export function injectReadTimeBadge() {
  if (typeof document === "undefined") return null;

  // 1. Locate blog article content area
  const contentArea =
    document.querySelector(".blog__details__text") ||
    document.querySelector(".blog-details .col-lg-8") ||
    document.querySelector("article");

  if (!contentArea) return null;

  // 2. Calculate read time
  const { words, minutes } = calculateReadTime(contentArea);

  // 3. Locate blog title inside .blog__hero__text
  const heroText = document.querySelector(".blog__hero__text");
  if (!heroText) return null;

  const titleEl =
    heroText.querySelector("h1") ||
    heroText.querySelector("h2");

  if (!titleEl) return null;

  // 4. If badge already exists, update content to prevent duplicates on re-render
  let existingBadge = document.getElementById("blog-read-time-badge");
  if (existingBadge) {
    const label = existingBadge.querySelector(".read-time-label");
    const wordCount = existingBadge.querySelector(".read-time-words");
    if (label) label.textContent = `${minutes} Min Read`;
    if (wordCount) wordCount.textContent = `${words.toLocaleString()} words`;
    return existingBadge;
  }

  // 5. Create the badge element
  const badge = document.createElement("div");
  badge.id = "blog-read-time-badge";
  badge.className = "blog-read-time-badge";
  badge.setAttribute("role", "status");
  badge.setAttribute("aria-label", `Estimated reading time: ${minutes} minutes`);

  badge.innerHTML = `
    <span class="read-time-pill">
      <span class="read-time-icon" aria-hidden="true">⏱</span>
      <span class="read-time-label">${minutes} Min Read</span>
      <span class="read-time-dot" aria-hidden="true">•</span>
      <span class="read-time-words">${words.toLocaleString()} words</span>
    </span>
  `;

  // 6. Inject dynamically right below the H1/title element
  titleEl.insertAdjacentElement("afterend", badge);

  return badge;
}
