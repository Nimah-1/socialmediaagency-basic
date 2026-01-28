# Creative Social — Static Marketing Website

This repository contains a modern, premium, single-page website for a Social Media Marketing Agency. It's mobile-first, uses a dark + light gradient theme, smooth transitions, and a simple video portfolio modal.

Files created
- `index.html` — main single-page site with sections for Home, About, Services, Portfolio, Process, Why Choose Us, Testimonials, Pricing, and Contact CTAs.
- `contact.html` — standalone contact page with form and WhatsApp CTA.
- `assets/css/style.css` — styles (dark gradient theme, responsive).
- `assets/js/main.js` — JS for nav toggle, smooth scroll, video modal, and basic validation.
- `assets/videos/README.replace_media.txt` — instructions to add `reel.mp4` and `placeholder.jpg`.

Quick start
1. Open `index.html` in a browser to preview locally.

Replace media
1. Add your `reel.mp4` and `placeholder.jpg` into `assets/videos/`.
2. Adjust `index.html` if you use different filenames.

SEO & performance tips
- Serve `reel.mp4` optimized for web (H.264, reasonable bitrate).
- Add `loading="lazy"` to image tags if you add more images.
- Minify CSS/JS for production.
- Add Open Graph tags and structured data for improved sharing and SEO.

Deploy
- **GitHub Pages (Recommended for simplicity):**
  1. Push this repository to GitHub.
  2. Go to repository Settings > Pages.
  3. Set Source to "Deploy from a branch", Branch to "main" or "master", Folder to "/ (root)".
  4. Save — your site will be live at `https://yourusername.github.io/repository-name/`.
  5. For custom domain, add a `CNAME` file with your domain.

- **Firebase Hosting:**
  ```powershell
  npm install -g firebase-tools
  firebase login
  firebase init hosting
  # choose the existing project or set up a new one; ensure public directory is set to "./"
  firebase deploy --only hosting
  ```

How to update portfolio content
- Edit the `.media` elements in `index.html` — each has a `data-video` attribute pointing to the video to play in the modal. Change thumbnail images and headings as needed.

Next steps I can do for you
- Add real sample content and optimized video thumbnails
- Convert to a multi-page React/Vue app if you want a CMS
- Add a simple Netlify/Firebase deploy workflow and GitHub Actions
