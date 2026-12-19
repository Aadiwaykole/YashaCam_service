# YashaCAM CCTV Services

Static multi-page business website built with HTML, CSS and JavaScript. The editable source is in `dist/`; no Node.js dependency or build command is needed.

## Local preview
From the project directory, run `python -m http.server 5510 --directory dist`, then visit http://localhost:5510/. On Windows, `py -m http.server 5510 --directory dist` also works if Python is installed. Alternatively open the dist directory using the VS Code Live Server extension. Serve the dist directory as the web root (links are absolute).

## Where to edit
- dist/index.html — homepage
- dist/services/, dist/products/, dist/solutions/, dist/projects/, dist/about/, dist/contact/ — individual pages
- dist/style.css — styling, theme and responsiveness
- dist/app.js — hero slideshow, theme, gallery, quote form
- dist/assets/ — photographs, logo, product visuals and brochure

## Netlify
Import this repository, use the main branch, leave the build command empty, and publish `dist`. The netlify.toml file already specifies the output directory.

## Before public launch
Keep the repository and staging preview private. Confirm the business address, phone, latest reviews, service details, permissions for client logos and project photographs, and privacy of CCTV monitoring images. Confirm final mobile and desktop rendering. The current robots.txt prevents search indexing during review; update it only when the public site is approved. Verify all website links and integrations after deployment. The WhatsApp enquiry form prepares a message; no backend stores enquiries.
