# Kanishk Homeopathy website

Website for the Kanishk Homeopathy clinics in Greater Noida West (Gaur City 2 and Palm Street), live at https://kanishkhomeopathy.com. It is a single-page app: every page is rendered in the browser.

Stack: React 19, Vite 6, React Router 7, Bootstrap 5 (with some CoreUI and react-bootstrap parts) and SCSS.

## Run it locally

```
npm install
npm run dev        # dev server with hot reload
npm run lint       # ESLint
npm run check:site # routes, sitemap, internal links and schema URLs (no browser needed)
npm run build      # production build into dist/
npm run preview    # serve the built dist/ locally
```

Environment: copy `.env.example` to `.env`. `VITE_API_URL` is the only key and nothing in `src` reads it at the moment.

## Folder map

| Path | What is in it |
|---|---|
| `src/App.jsx` | All routes. Pages are lazy-loaded. |
| `src/Pages/treatment/` | One file per treatment page. |
| `src/Pages/blog/` | One file per blog post. |
| `src/Pages/Blog.jsx` | The blog list page. The list of posts is written by hand in this file. |
| `src/Pages/Treatments.jsx` | The `/treatment` page that lists every treatment (reads the header menu data). |
| `src/Component/` | Shared pieces: Header, Footer, `SEO.jsx`, `FAQWithSearch.jsx`, the home page sections, forms. |
| `src/config/site.js` | The phone number, the clinic addresses and the site URL. Import them from here instead of typing them again. |
| `src/utils/analytics.js` | Google Analytics helper events (call and WhatsApp clicks). |
| `src/assets/` | Images and videos that are bundled by Vite. |
| `public/` | Files served as they are: `sitemap.xml`, `image-sitemap.xml`, `video-sitemap.xml`, `robots.txt`, `.htaccess`, `_redirects`, favicons, `images/`. |
| `index.html` | Default head tags, Google Analytics, and the site-wide JSON-LD (Organization, one MedicalClinic per clinic, WebSite). |

## SEO data: where it lives

- Page title, description, canonical tag and page JSON-LD are set in the browser by `src/Component/SEO.jsx`. A crawler that does not run JavaScript sees only the default head from `index.html`.
- Clinic addresses and the phone number live in `src/config/site.js`. `index.html` has its own copy in the static schema because it cannot import the config; keep it the same by hand.
- Write URLs as `https://kanishkhomeopathy.com/...` (no `www`). `npm run check:site` fails if a `www` URL or the raw phone number is written in `src`.
- `public/sitemap.xml` is edited by hand. Add every new public page to it.

## Page speed notes

- Every page, including Home, is a lazy chunk, so the first download is only React, the router and the shared layout. Keep new heavy libraries out of `App.jsx`.
- The Home hero banner is two files, `public/images/hero-banner.webp` (desktop) and `hero-banner-mobile.webp` (phones). The CSS rule for `.appointment-hero` and the inline script in `index.html` both point at them, so to change the banner replace those two files and keep the names.
- `index.html` loads Google Analytics after the page has loaded, and preloads the hero image and the Home chunk on the Home page only. `vite.config.js` writes the Home chunk file names into that script at build time.
- The reels on the Home page do not download or play any video until the page has loaded.
- `<main>` in `App.jsx` has `display: flow-root` and `min-height: 100vh`. Removing them brings back a large layout shift on every lazy page.

## Add a blog post

1. Create `src/Pages/blog/<Name>_Blog.jsx`. Use the `SEO` component with title, description, canonical and `jsonLd`, as the other posts do.
2. In `src/App.jsx` add a lazy import and a `Route` with path `/news/<slug>`.
3. Add the post to the list in `src/Pages/Blog.jsx`.
4. Add the URL to `public/sitemap.xml`.
5. Add a compressed WebP cover image (see `compress_blog_images.mjs` below).

## Add a treatment page

1. Create `src/Pages/treatment/<Name>Page.jsx`, copying the structure of an existing page.
2. In `src/App.jsx` add a lazy import and a `Route`.
3. Add the page to the link lists in `Footer.jsx`, `HeaderTreatmentDropdown.jsx`, `RelatedTreatmentsWidget.jsx` and `NotFound.jsx`.
4. Add the URL to `public/sitemap.xml`.

## Before you merge

- `npm run lint` shows no errors.
- `npm run check:site` shows no errors.
- `npm run build` finishes without errors.
- Every changed page looks right at phone width and at desktop width.
- Title, meta description, canonical tag and structured data are right on every changed page.
- New links and buttons work, including the call and WhatsApp buttons.
- New pages are in `public/sitemap.xml`.
- The diff has no keys, passwords or `.env` content.

## Hosting and deploy (to be confirmed by the team)

The deploy steps are not written down anywhere yet. What the repo shows:

- `public/.htaccess` holds Apache rules (HTTPS and non-www redirects, 301 redirects, fallback to `index.html`, caching, security headers). `npm run build` copies it into `dist/`.
- `public/_redirects` uses Netlify-style rules. Apache ignores it, so redirect changes need to go in `.htaccess` as well.
- `dist.zip` is listed in the repo's `.gitignore`, which suggests the build is zipped and uploaded by hand.

Likely steps, to be checked with whoever deploys: run `npm run build`, upload the contents of `dist/` (including `.htaccess`) to the web root, then open the live site and check the pages that changed. Fill in the hosting provider, who has access and how to roll back once they are confirmed.

## Helper scripts (`scripts/`)

- `check-site.mjs` (`npm run check:site`): checks that every page in `App.jsx` is in `public/sitemap.xml` and the other way round, that internal links and schema URLs point at real routes, and that no `www` URL or raw phone number is written in `src`. It prints warnings (canonical differs from the route, page file not used, blog not listed) without failing.
- `compress_blog_images.mjs` (`npm run images:compress-blog`): resizes the `.webp` files in `src/assets/img/blog` to 800 px wide at quality 75 and writes the copies to `src/assets/img/blog_compressed`. The originals are not changed.
- `find_all_missing_webp.mjs` (`npm run images:missing-webp`): lists the `.jpg`, `.jpeg` and `.png` files under `public/` that have no `.webp` copy.
- `convert_images.js`: a one-off script with file paths from another computer. It will not run as it is.
