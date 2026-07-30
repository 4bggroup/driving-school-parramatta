# Southern Cross Driving School — Editorial Website Concept

## Open locally
1. Extract the ZIP completely.
2. Open `index.html` in Chrome, Edge, Firefox or Safari.
3. Do not open the HTML while it is still inside the ZIP preview.

The site uses classic local JavaScript files and no module imports, so it works when opened directly from a folder.

## Files
- `index.html` — long-form homepage and booking markup
- `assets/css/styles.css` — visual system and components
- `assets/css/motion.css` — animations and reduced-motion support
- `assets/css/responsive.css` — tablet and mobile layouts
- `assets/js/app.js` — navigation, filters, quick selector and review carousel
- `assets/js/motion.js` — scroll reveals, counters, progress, parallax and tilt
- `assets/js/booking.js` — multi-step booking flow, validation, summary and download
- `assets/images/` — twelve unique local images

## Important before publishing
The booking system is a front-end demonstration. It does not email the business, reserve an instructor, process a payment or check real availability. Connect it to a secure backend, CRM or booking service.

Replace placeholder contact details, service areas, prices, reviews, pass-rate claims and package inclusions with approved business information.


## Image loading fix
- Keep `index.html` together with the complete `assets` folder.
- Image paths now use explicit `./assets/images/...` references.
- Images are visible by default; animation JavaScript only enhances them after loading.
- A fail-safe reveals every animated image after 1.8 seconds if an observer fails.
- For a quick single-file preview, open `standalone-preview.html`.
