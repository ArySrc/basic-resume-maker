# ResumeStudio: Minimal &amp; Modern Resume Builder

A browser-based Resume Builder web application built with HTML, CSS, and vanilla JavaScript. Designed for professionals across all industries: designers, consultants, marketers, managers, engineers, and students.

All data is stored locally on your device in `localStorage` with zero external tracking or backend dependencies.

## Key Highlights

1. **Clean &amp; Minimal Light Theme:** An immaculate, focused light interface with crisp typography, generous whitespace, and zero visual clutter.
2. **Refined Typography &amp; Content Hierarchy:**
   - Balanced editorial typographic scale using modern system sans-serif (`Inter` / system-ui).
   - Calm, natural, minimal content structure: concise job titles, company names, date tags, and optional 1 to 2 sentence descriptions.
   - Clean, compact skill pills.
3. **Universal Links Formatted as `website.com/username`:**
   - Displays clean URL paths (for example, `portfolio.com/alex`, `linkedin.com/in/alex`, `designsite.com/alex`) without platform branding.
   - Clicking any link redirects directly to the target URL.
4. **Photo Upload with Show / Hide Option:**
   - Upload any local headshot (JPEG, PNG, WEBP, GIF).
   - Toggle **Include photo on resume** at any time. When disabled, the layout automatically reflows with zero awkward white space.
5. **Smooth Mobile &amp; Desktop Experience:**
   - **Desktop:** Two-panel workspace with side-by-side editing and live A4 document preview.
   - **Mobile (< 900px):** Dedicated view switcher between **Edit Resume** and **Live Preview** with touch-friendly controls (44px+ tap targets), responsive A4 preview, and a floating **Download PDF** button.
6. **3 Professional Resume Templates:**
   - **Modern (Agency Minimal):** Header link pills, contact metadata, date tags, and compact skill chips.
   - **Classic (Executive):** Single-column layout with refined section rules for corporate and academic fields.
   - **Minimal (ATS Friendly):** High-contrast monochrome layout optimized for automated applicant tracking systems.
7. **Print-Ready Vector PDF Export:** Generates high-resolution A4 vector PDFs with preserved clickable links via browser print (`Download PDF`).
8. **Local Privacy &amp; Portability:** One-click JSON backup export and import, Load Sample data, and Clear Resume with confirmation.

## How to Run Locally

1. Open the `basic-resume-maker` directory on your computer.
2. Double-click `index.html` or open it with any web browser (Chrome, Edge, Safari, Firefox).
3. No build tools or installation required.

## Exporting as a PDF

1. Click the black **Download PDF** button.
2. In your browser print dialog:
   - Destination: **Save as PDF**
   - Paper size: **A4**
   - Margins: **None** or **Default**
   - Options: Check **Background graphics**
3. Click **Save** to generate your vector PDF.

[Download source ZIP](https://github.com/ArySrc/basic-resume-maker/archive/refs/heads/main.zip)
