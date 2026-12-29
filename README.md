# HARIKIRAN — Professional Portfolio Website

Personal portfolio website for **Maddela Harikiran** — Social Media Manager | Content Creator | Community Management Specialist.

Built with a dark premium aesthetic, glassmorphism cards, electric purple/blue/cyan accents, smooth Framer Motion choreography, accessible markup, and a single-file data layer so updating photos, projects, and profile links takes seconds.

---

## Tech Stack

- **Frontend:** React 18, Vite 6
- **Styling:** Tailwind CSS 3, PostCSS, Autoprefixer
- **Animations:** Framer Motion
- **Icons:** Lucide React + custom lightweight SVG brand marks
- **Typography:** Google Fonts (`Space Grotesk`, `Poppins`, `Inter`)
- **Deployment Ready:** Vercel (`npm run build` → `dist`)

---

## Project Structure

```text
harikiran-professional-portfolio/
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   └── images/
│       └── README.md
├── src/
│   ├── components/
│   │   ├── BrandIcons.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── PortfolioModal.jsx
│   │   ├── PortraitFrame.jsx
│   │   ├── ScrollProgress.jsx
│   │   └── SectionHeading.jsx
│   ├── data/
│   │   └── portfolioData.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Skills.jsx
│   │   ├── StrengthsLanguages.jsx
│   │   └── Workflow.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── vite.config.js
```

---

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Create production build**
   ```bash
   npm run build
   ```

4. **Preview production build locally**
   ```bash
   npm run preview
   ```

---

## Customization Guide

All portfolio content lives in **`src/data/portfolioData.js`**.

### 1. Replacing the Profile Photograph
1. Place your portrait photo in `public/images/profile.jpg` (or `.png` / `.webp`).
2. Open `src/data/portfolioData.js` and update:
   ```js
   photo: '/images/profile.jpg',
   ```
3. The Hero and About sections will automatically display your portrait instead of the placeholder frame.

### 2. Adding Actual Reels, Videos, Posts & Carousels
1. Save cover thumbnails in `public/images/portfolio/` (e.g., `public/images/portfolio/reel-1.jpg`).
2. Optional: save short MP4 clips in `public/videos/` or host them externally.
3. Update or duplicate entries in `portfolioItems` inside `src/data/portfolioData.js`:
   ```js
   {
     id: 'reel-01',
     title: 'Your Real Reel Title',
     category: 'Instagram Reels',
     aspect: '9:16',
     shortDescription: 'Concise factual summary of the content.',
     fullDescription: 'Context, creative hook and execution notes.',
     deliverables: ['9:16 Reel Edit', 'Caption Copy'],
     thumbnail: '/images/portfolio/reel-1.jpg',
     videoUrl: '',       // Optional MP4 URL
     youtubeId: '',      // Optional 11-char YouTube / Shorts ID
     externalUrl: 'https://www.instagram.com/reel/...',
     isPlaceholder: false,
   }
   ```
4. Setting `isPlaceholder: false` removes the placeholder badge automatically.

### 3. Adding Social Profile Links
In `src/data/portfolioData.js`, fill in your actual URLs inside `socials`:
```js
export const socials = {
  linkedin: 'https://www.linkedin.com/in/your-handle',
  instagram: 'https://www.instagram.com/your-handle',
  youtube: 'https://www.youtube.com/@your-handle',
};
```

### 4. Connecting the Contact Form Backend
By default, no backend email endpoint is connected. Submitting the form validates all fields and transparently explains that no email was sent automatically—offering a prefilled **Open in Email Client** button (`mailto:`).

To enable live form submissions:
1. Copy `.env.example` to `.env`.
2. Create a free endpoint on a JSON-accepting service (e.g., [Formspree](https://formspree.io)).
3. Set:
   ```env
   VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
   ```
4. Add the same `VITE_CONTACT_ENDPOINT` environment variable inside your Vercel project settings.

### 5. Updating Open Graph Preview Image
Replace `public/og-image.svg` with a `1200×630` image (`public/og-image.png`) and update `og:image` and `twitter:image` in `index.html`.

---

## GitHub & Vercel Deployment

### Push to GitHub
```bash
git init
git add .
git commit -m "Initial portfolio website for Maddela Harikiran"
git branch -M main
git remote add origin https://github.com/<your-username>/harikiran-professional-portfolio.git
git push -u origin main
```

### Deploy on Vercel
- Import the `harikiran-professional-portfolio` repository in Vercel.
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- Optionally set `VITE_CONTACT_ENDPOINT` in **Environment Variables**.
- Deploy!

---

## Sections Included

1. Sticky Navigation Bar (`HARIKIRAN` brand mark, active section indicator, responsive mobile menu)
2. Hero / Landing Section
3. About Me (Portrait placeholder, bio, highlight quote, 12 expertise areas)
4. Professional Experience (Vertical scroll-animated timeline — Trigovex Technologies Pvt Ltd)
5. Achievements (Animated counters, verified milestones only)
6. Skills & Expertise (6 categorized sections, recognizable icons, no fake percentages)
7. Creative Portfolio / My Work (Filterable 6-category gallery with modal supporting images, videos, YouTube embeds & external links)
8. My Workflow (6-step process)
9. Education (B.Tech ECE, Swarnandhra College of Engineering and Technology, JNTUK, Narsapur, 2023)
10. Core Strengths & Languages (5 strengths + English, Hindi, Telugu)
11. Contact (Direct details, copy email, Email/Call CTAs, social placeholders, validated form with transparent backend status)
12. Footer
