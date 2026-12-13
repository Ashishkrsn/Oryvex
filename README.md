# ORYVEX — React website

React + Vite website foundation for Oryvex. Version 1.5.0 adds the “What Makes Us Different” comparison section while retaining the existing homepage sections.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
oryvex-react/
├── public/
├── src/
│   ├── AboutSection.jsx
│   ├── ServicesSection.jsx
│   ├── ProcessSection.jsx
│   ├── DifferenceSection.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```

The homepage contains the navigation, hero, client proof and logo strip, About Us, Services, Our Process, and What Makes Us Different sections. New sections are maintained as separate React components and mounted after the previously approved sections.


## Homepage sections

The closing call-to-action and footer are implemented in `src/ClosingSection.jsx`; their isolated styles are appended to `src/styles.css`. Update the placeholder contact details and mailto address before publishing.


## ORYVEX v1.9.3 — Brand and responsive consistency update

- Replaced the temporary header/footer mark with the supplied transparent ORYVEX wordmark.
- Added a matching transparent favicon.
- Standardized site typography on Manrope.
- Unified primary action sizing and focus-visible states.
- Corrected navigation anchors to point to existing sections.
- Added restrained scroll-reveal and hero entrance motion, respecting reduced-motion preferences.
- Refined service descriptions so they describe the actual service cards.
- Kept the approved section order and existing layouts.

Run locally:

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```
