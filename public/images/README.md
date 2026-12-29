# Assets Folder (`public/images/`)

Place your real photographs and portfolio thumbnails here:

1. **Profile Portrait**
   - Save your portrait as `profile.jpg` (or `.png` / `.webp`) in this folder.
   - Update `profile.photo` in `src/data/portfolioData.js` to `"/images/profile.jpg"`.

2. **Portfolio Thumbnails & Videos**
   - Save project cover images in `public/images/portfolio/` (e.g., `reel-1.jpg`, `carousel-1.jpg`).
   - Save optional local MP4 video previews in `public/videos/` (or host on YouTube / Instagram and link them).
   - Update the matching item in `src/data/portfolioData.js`.
   - Set `isPlaceholder: false` on each real item so the placeholder badge disappears automatically.

3. **Social Sharing Preview (Open Graph)**
   - Replace `public/og-image.svg` with a `1200x630` PNG/JPG (`public/og-image.png`) and update the `og:image` / `twitter:image` meta tags in `index.html`.
