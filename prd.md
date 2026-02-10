# Minimum Product Requirements (MPR)

**Project:** Minimalist Hotel Website

**Tech:** React + TypeScript (Vite), Tailwind CSS (recommended), deploy to Vercel/Netlify

---

## 1. Purpose

Create a clean, modern, and minimal landing-style website for a boutique hotel. The product is content-forward and visually driven: an elegant landing page that quickly communicates the hotel’s brand, facilities, and contact/booking call-to-actions. Implementation will use React + TypeScript and focus on performance, accessibility, and responsive design.

---

## 2. Goals

* Present the hotel brand with a minimal, modern UI.
* Provide essential pages: Landing, Gallery, Menu (restaurant), About, Contact.
* Make it easy for visitors to learn about the hotel and get in touch or start a booking request.
* Fast performance (mobile-first) and good SEO fundamentals for discovery.

---

## 3. Target users

* Leisure travelers searching for upscale, boutique stays.
* Local diners or event guests discovering the hotel restaurant or facilities.
* Travel planners looking for quick contact and basic information.

---

## 4. Success metrics

* Page load time (First Contentful Paint < target, e.g., 1.5s on 3G emulation)
* Bounce rate on landing page (target depends on analytics baseline)
* Number of contact form submissions / click-to-call actions
* Organic visits from search (basic SEO tracking)

---

## 5. Scope

### In scope (MVP)

* Responsive landing page with hero, short intro, primary CTA (Book / Contact).
* Navigation header and footer.
* Gallery page with tiled images and lightbox view.
* Menu page (restaurant) displaying categories and items (static content).
* About page (mission, short history, amenities list).
* Contact page with contact form (name, email, message), phone, address, embedded map (optional: Google Maps iframe).
* SEO basics (meta tags, structured data snippet for local business).
* Google Analytics or simple analytics event tracking.
* Hosting/config on Vercel (or Netlify). Build scripts and README.

### Out of scope (MVP NOT including)

* Full online booking engine or payments.
* Admin CMS (content will be static files or simple content JSON).
* Multi-language localization (can be planned for next phase).
* Complex back-end — only a lightweight serverless function for form submissions if required.

---

## 6. User flows

1. Visitor lands on homepage → reads hero and CTAs → clicks Gallery or Menu or Contact.
2. Visitor views gallery → opens lightbox → returns to landing.
3. Visitor opens Menu → reads menu → clicks Contact/Book CTA.
4. Visitor fills contact form → receives on-screen success message → admin email notification (via serverless function).

---

## 7. Pages & Features (detailed)

### 7.1 Landing (Home)

* Large hero image or short autoplay muted background video (optional) with concise headline and subhead.
* Short value propositions (3–4 bullet features: location, amenities, dining).
* Quick links/anchors to Gallery, Menu, About, Contact.
* Primary CTA: "Request Booking" or "Contact Us" (routes to contact or opens a modal form).
* Minimal footer: address, phone, small nav, copyright.

### 7.2 Gallery

* Grid of images with lazy-loading.
* Click to open lightbox with keyboard navigation and swipe support on mobile.
* Image captions (optional) and alt text for accessibility.

### 7.3 Menu

* Sections (Breakfast / Lunch / Dinner / Drinks) with items, short descriptions and prices.
* Downloadable PDF menu link (optional).

### 7.4 About

* Short brand story, mission, highlight amenities (Wi‑Fi, breakfast, free parking), a small team/owner blurb (optional).
* Testimonials (optional) or awards (optional).

### 7.5 Contact

* Contact form (name, email, phone optional, message, preferred dates optional).
* Validation and success/error UI.
* Contact details: clickable phone (tel:), email (mailto:), address with map embed.

---

## 8. UI / UX guidelines

* Minimalist aesthetic: lots of white space, limited color palette (1–2 accent colors), clean sans-serif typography.
* Design tokens: spacing scale, typography scale, color variables in Tailwind config.
* Mobile-first, responsive breakpoints.
* Accessible: semantic markup, label every form field, keyboard navigable, alt text for images, color contrast WCAG AA.
* Microinteractions: smooth hover effects, focus states, lightbox transitions.

---

## 9. Technical requirements

### Frontend

* React + TypeScript (Vite recommended starter).
* Styling: Tailwind CSS. Small utility classes + minimal component library (no heavy UI frameworks).
* Routing: React Router or equivalent for SPA navigation; consider prerender/static export for SEO.
* Image optimization: use responsive `srcset` or a service (Imgix/Cloudinary) for production.
* Lightbox: small library or custom accessible implementation.
* Forms: client-side validation + serverless endpoint for submissions (Netlify Functions / Vercel Serverless / simple SMTP service).

### Build & Deploy

* Build command: `npm run build` (Vite)
* Host: Vercel or Netlify for easy static hosting and serverless forms.
* CI: GitHub Actions (optional) for linting/build and preview deploys.

### Optional backend pieces

* Serverless function to send contact form emails via SMTP or third-party API (SendGrid/Mailgun).
* If accepting reservations later, integrate with a booking provider (external) or create POST endpoints.

---

## 10. Non-functional requirements

* Performance: Lighthouse score target (e.g., Performance > 90).
* SEO: descriptive meta title/description per page, Open Graph tags for social sharing.
* Browser support: evergreen browsers + reasonable fallback for older mobile browsers.
* Security: CSP header, sanitize user input from forms, reCAPTCHA optional to reduce spam.
* Privacy: privacy notice about contact data; do not store passwords or sensitive PII.

---

## 11. Accessibility & SEO

* Follow semantic HTML5. Use landmarks (header, main, footer).
* Ensure form controls have `<label>` and `aria-*` where necessary.
* Provide meaningful `alt` text for all images; for purely decorative images use empty alt (`alt=""`).
* Structured data: JSON-LD for LocalBusiness / Hotel with address and contact info.
* Robots & sitemap: generate `sitemap.xml` and add `robots.txt` allowing index.

---

## 12. Analytics & monitoring

* Integrate lightweight analytics (Google Analytics / Plausible) for basic conversion tracking.
* Error logging: Sentry or similar for front-end exceptions (optional).

---

## 13. Testing & QA

* Unit tests for utility functions (Jest + React Testing Library optional).
* Visual QA across modern devices (mobile / tablet / desktop breakpoints).
* Accessibility audit (axe, Lighthouse) and manual keyboard testing.

---

## 14. Deliverables

* Source code repository with README and build instructions.
* Production deployment URL.
* Design assets: hero image(s), logo, color palette, font choices.
* Basic documentation: how to update menu/gallery content (where files live or how to edit JSON).

---

## 15. Acceptance criteria

* All pages load and render correctly on desktop and mobile.
* Contact form submits and triggers a serverless function email (or at least show success message).
* Gallery supports lightbox and keyboard navigation.
* Site meets basic accessibility checks and includes page meta tags.
* Repository includes clear README and build/deploy steps.

---

## 16. Future enhancements (post-MVP)

* CMS integration for non-technical content editing.
* Online booking integration with availability calendar and payments.
* Multilingual support.
* Loyalty/customer accounts and management.

---

## Appendix: Component checklist (recommended)

* `Header` (logo, nav, mobile menu)
* `Hero` (image/video + CTA)
* `FeatureList` (small cards)
* `GalleryGrid` + `Lightbox` component
* `MenuList` (category, items)
* `AboutSection`
* `ContactForm` + `FormSuccess` UI
* `Footer`

---


