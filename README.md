# BHAIYAA MALIK® — GitHub Pages Website

A static website built with plain HTML, CSS and JavaScript. No React, Node.js, npm or build step is required.

## Files
- `index.html` — page structure and content
- `css/style.css` — responsive styling and dark/light theme styles
- `js/script.js` — navigation, startup intro, project/resume dialogs, theme persistence and interactions
- `images/` — local image assets and branded placeholders
- `.nojekyll` — tells GitHub Pages to publish static files as-is

## Preview locally
Open `index.html` in a modern browser. For best results use a local static server, but it is not required.

## Publish on GitHub Pages
1. Create a GitHub repository (Public is simplest).
2. Upload **all files and folders** in this project. `index.html` must be in the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for the Pages deployment and open the published URL.

## Replace placeholder photos
The source archive did not include the original photo files. The website therefore includes branded SVG placeholders so there are no broken-image icons. Replace these in `index.html` with your real image paths when ready:
- `images/profile-placeholder.svg` — profile photo used in About, developer and resume sections
- `images/brand-placeholder.svg` — temporary visual used for gallery/company images

Recommended: create an `images` folder, upload your own images, then update each image `src` in `index.html`. Use lowercase filenames and exact matching paths.

## Features repaired
- Working persistent dark/light theme toggle
- Mobile menu, section navigation and startup intro controls
- Project detail modal and resume modal
- Resume image export (uses html2canvas CDN; internet required for this optional feature)
- Image fallback to local branded artwork
- Internal navigation stays in the same tab
- GitHub Pages-ready relative asset paths

## Before publishing
Check all contact details, profile image, social links, project URLs and placeholder copy. The LinkedIn button currently opens an email enquiry because no verified LinkedIn profile URL was supplied.
