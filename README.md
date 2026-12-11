# Brian Cromley — Global Leadership Website (4K Design Preview)

A responsive, multi-page static website concept based on the supplied blue/cyan Brian Cromley homepage reference.

## Pages
- `index.html` — Home
- `about.html` — About Me
- `business.html` — Our Business
- `how-it-works.html` — How It Works
- `success-stories.html` — Success Stories
- `join.html` — Join My Team
- `contact.html` — Contact & Support
- `legal/privacy-policy.html` — Privacy Policy draft
- `legal/terms.html` — Terms & Conditions draft
- `legal/risk-disclosure.html` — Risk Disclosure

## Run locally

Open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Design features
- Midnight navy, electric blue and cyan visual identity.
- Large hero portrait uses a transparent, high-resolution WebP. It is displayed with `object-fit: contain` to avoid cropping.
- 4K and ultrawide layouts use scalable typography and a wider content container.
- Tablet and mobile responsive layouts, compact mobile navigation and touch-friendly controls.
- Directional scroll reveals (`left`, `right`, `up`, `scale`, `clip`, `tilt-left`, `tilt-right`). Elements reverse out when scrolling upward.
- Staggered card entrances, hero intro animation, FAQ accordion, reading progress bar and demo information assistant.
- Reduced-motion support for visitors who request less animation.

## Important content notes
- The supplied artwork shows the labels `10X Diamond Executive`, `2X Blue Diamond Executive`, and a `Worldwide First` claim. The site marks these for owner confirmation before publication.
- No invented member totals, country counts, testimonials, incomes, returns or platform performance figures are published.
- XAB Club descriptions are framed as descriptions from published materials and must be checked against current official documentation.
- Vortex Capital AI appears as an associated platform, but its detailed description remains pending approved official content.
- Referral URL, QR code, contact information, social URLs, tutorials, event photographs and testimonials are placeholders until supplied and verified.
- Contact form and chatbot are front-end demo interactions only. They do not send messages, store personal data or connect to a live AI service.
- Legal pages are drafts, not legal advice. They require owner/legal review.

## Technical notes
- No build step or external JavaScript framework required.
- Google Fonts import is optional; fallback system sans-serif fonts are included.
- The portrait WebP is upscaled 2x from the available transparent generated cutout; this improves large-display rendering but does not create new photographic detail.
- Browser QA should be performed at 3840×2160, 1920×1080, tablet and mobile widths before approval/hosting.
