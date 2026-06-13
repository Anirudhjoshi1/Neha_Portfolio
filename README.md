# Niharika Dangwal — HR Portfolio

A fully responsive, modern portfolio website for **Niharika Dangwal**, an MBA HR
aspirant and future Human Resource professional. Built with a minimal-luxury
corporate aesthetic: deep navy + soft lavender, glassmorphism, gradients, and
smooth Framer Motion animations.

## ✨ Features

- ⚛️ React 18 + Vite
- 🎨 Tailwind CSS with a custom navy / lavender design system
- 🌗 Dark / light mode toggle (persisted, respects OS preference)
- 🎞️ Framer Motion scroll reveals, page transition & micro-interactions
- 🧊 Glassmorphism cards, gradient buttons, soft shadows, rounded UI
- 📊 Animated counters & skill progress bars
- 🧭 Sticky blurred navbar with mobile hamburger menu
- 📈 Scroll-progress indicator, animated gradient blobs & floating particles
- ⬆️ Back-to-top button & smooth scrolling
- 📱 Mobile-first, responsive on all devices
- 🔍 SEO-friendly meta tags & semantic structure

## 🧱 Tech Stack

React.js · Tailwind CSS · Framer Motion · Lucide React · Vite

## 🚀 Getting Started

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## 🗂️ Project Structure

```
portfolio-neha/
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/            # images / illustrations (placeholders)
│   ├── components/        # reusable UI + section components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Education.jsx
│   │   ├── Hobbies.jsx
│   │   ├── Languages.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── AnimatedBackground.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── BackToTop.jsx
│   │   └── Counter.jsx
│   ├── context/
│   │   └── ThemeContext.jsx   # dark/light mode provider
│   ├── data/
│   │   └── content.js         # all site copy — edit content here
│   ├── pages/
│   │   └── Home.jsx           # composes all sections
│   ├── styles/
│   │   └── index.css          # Tailwind layers + theme utilities
│   ├── utils/
│   │   ├── icons.js           # string -> Lucide icon map
│   │   └── motion.js          # shared Framer Motion variants
│   ├── App.jsx
│   └── main.jsx
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## ✏️ Customizing

- **Content:** edit `src/data/content.js` (name, title, skills, education, etc.).
- **Theme colors:** tweak the palette in `tailwind.config.js`.
- **Resume:** add `public/resume-niharika-dangwal.pdf` to enable the download button.
- **Avatar:** replace the inline SVG in `src/components/Hero.jsx` with a real image from `src/assets/`.
- **Social links:** set real URLs in `src/components/Contact.jsx`.
- **Contact form:** currently opens the user's mail client via `mailto:`. Swap in EmailJS or an API endpoint for live submissions.
# Neha_Portfolio
