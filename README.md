# Souqly — Founding Seller Landing Page

A seller-recruitment landing page for Souqly, a Moroccan multi-vendor marketplace startup in its
early / founding-seller onboarding stage. Built with plain HTML, CSS and vanilla JavaScript so it
runs directly on GitHub Pages with no build step.

## Why plain HTML/CSS/JS instead of React

This is a single static page with no client-side state that needs to persist across views, no
routing, and no data layer. React would add a build step (or a CDN + Babel workaround), extra
kilobytes, and complexity with no real benefit here — plain HTML/CSS/JS is simpler to deploy on
GitHub Pages, loads faster, and is easier for a non-developer to edit later. If the project grows
into the full marketplace (`/marketplace`, `/seller`, `/account`, etc. described below), that's a
reasonable point to introduce a framework — but not for this landing page.

## Project structure

```
souqly/
├── index.html          Main landing page
├── privacy.html         Placeholder privacy policy page
├── terms.html           Placeholder terms page
├── css/
│   └── styles.css       All styles, design tokens as CSS variables
├── js/
│   └── main.js          Nav, accordion, scroll reveal, form handling
├── assets/
│   └── favicon.svg      Wordmark-based favicon
└── README.md
```

## Running locally

No build tools or dependencies required. Any static file server works:

```bash
cd souqly
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` directly in a browser (all paths are relative).

## Deploying to GitHub Pages

1. Create a new GitHub repository (e.g. `souqly-landing`).
2. Push the contents of this folder to the repository root:
   ```bash
   git init
   git add .
   git commit -m "Souqly founding-seller landing page"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/souqly-landing.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`.
4. Your site will be live at `https://YOUR_USERNAME.github.io/souqly-landing/` within a few minutes.
5. To use a custom domain (e.g. `souqly.ma` or `souqly.com`), add a `CNAME` file to the repo root
   containing your domain, and configure the DNS records as instructed under
   **Settings → Pages → Custom domain**.

## Where to change things

| What | Where |
|---|---|
| **Brand colors** | `css/styles.css`, inside `:root { ... }` at the top of the file. Key variables: `--color-accent` (primary blue), `--color-navy` (dark panels), `--color-gold` (small accent). Every color in the site derives from these tokens. |
| **Logo** | The inline SVG mark appears in `index.html` inside `.logo-mark` (nav and footer) and in `assets/favicon.svg`. Replace the SVG path or swap in an `<img>` tag if you have a designed logomark. The wordmark text "Souqly" is in `.logo-word` spans — edit directly. |
| **Contact information** | There's no phone/email displayed on the page yet (all contact happens via the application form). If you add a direct contact method, place it in the footer (`.footer-brand` in `index.html`) or near the application section. |
| **Domain** | Set via GitHub Pages custom domain settings (see above) and a `CNAME` file at the repo root. Also update the `og:url` / canonical link in `index.html` `<head>` once you have a live domain. |
| **Form backend** | `js/main.js`, inside the `handleFormSubmit()` function. It currently only logs to the console. See "Connecting the form" below. |
| **Website text** | All copy lives directly in `index.html`, organized by section with HTML comments (`<!-- ============ SECTION NAME ============ -->`) matching the structure of the original content brief. |
| **Fonts** | Loaded via Google Fonts `<link>` tags in `index.html`: Space Grotesk (display), Inter (body), IBM Plex Mono (labels/eyebrows/numbers). Swap the `<link>` and the `--font-display` / `--font-body` / `--font-mono` variables in `styles.css` to change them. |

## Connecting the seller application form to a real backend

The form (`#sellerForm` in `index.html`) currently does full client-side validation and shows a
success state, but does not send data anywhere — see the comment block in `js/main.js` inside
`handleFormSubmit()`. To connect it to a real service, replace the body of that function only;
everything else (validation, success UI) stays the same.

**Option A — Formspree (fastest, no backend code)**
1. Create a form at [formspree.io](https://formspree.io) and copy your form endpoint.
2. In `handleFormSubmit()`:
   ```js
   function handleFormSubmit(formData) {
     return fetch("https://formspree.io/f/YOUR_FORM_ID", {
       method: "POST",
       headers: { Accept: "application/json" },
       body: formData
     });
   }
   ```

**Option B — Google Forms**
1. Create a Google Form matching the fields, get the form's `formResponse` URL and each field's
   `entry.XXXXXXX` ID (via the pre-filled link feature or by inspecting the form HTML).
2. Submit as `application/x-www-form-urlencoded` with `mode: "no-cors"` (Google Forms doesn't return
   a readable response, so treat the request as fire-and-forget).

**Option C — Supabase / Firebase**
1. Create a `seller_applications` table/collection with columns matching the form fields
   (`full_name`, `store_name`, `phone`, `email`, `city`, `products`, `social`, `product_count`,
   `message`, `consent`, `created_at`).
2. Add the Supabase/Firebase client SDK via a `<script type="module">` in `index.html`, and call
   `.insert()` / `.add()` from inside `handleFormSubmit()`.
3. Restrict write access with row-level security (Supabase) or security rules (Firebase) so the
   public anonymous key can only insert, not read or modify existing rows.

**Option D — Custom API**
```js
function handleFormSubmit(formData) {
  return fetch("https://your-api.example.com/seller-applications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(Object.fromEntries(formData))
  });
}
```

In every case, keep the existing `formFields.hidden = true; formSuccess.hidden = false;` logic
inside the `.then()` callback so the success state only shows after the request actually
succeeds — and consider adding a `.catch()` to show an inline error state if the request fails.

## Future expansion

The project intentionally only contains the landing page and the founding-seller application
flow. As described in the brief, future routes (`/marketplace`, `/seller`, `/seller/apply`,
`/product`, `/store`, `/account`) are not built yet. When that work starts, this is a natural
point to introduce a framework and a real backend, since those sections need authentication,
a database, and dynamic routing that a static site can't provide on its own.

## Localization readiness

All content is in English but kept in short, isolated blocks (headings, paragraphs, list items)
rather than long paragraphs, to make it straightforward to translate into French, Darija, and
Arabic later — e.g. by extracting strings into a small JSON dictionary and swapping them in with
`main.js`, or by duplicating `index.html` per locale (`index.fr.html`, etc.). The `<html>` tag
already declares `dir="ltr"`; for Arabic, set `dir="rtl"` on `<html>` and the layout (flexbox/grid
based, no hardcoded left/right offsets outside the hero mockup) will largely adapt on its own —
the hero mockup's absolute positioning is the one area worth manually mirroring.
