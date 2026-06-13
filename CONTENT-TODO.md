# ✅ Before going live — verify & complete these

This portfolio was built quickly, so some details were filled in with reasonable
placeholders. **Please confirm or correct each item below** — accuracy matters for
a real HR portfolio. Everything lives in [`src/data/content.js`](src/data/content.js)
unless noted.

## 1. Verify the facts I filled in (important — some are assumptions)
- [ ] **Education dates** — I guessed the years. Confirm/correct:
  - Class 10 (Rainbow Public School): `2017 — 2018`
  - Class 12 (Shri Guru Ram Rai): `2019 — 2020`
  - B.Com (HNB Garhwal): `2020 — 2023`
  - MBA HR (HNB Garhwal): `2023 — Present`
- [ ] **Skill percentages** (Technical & Soft) — these are estimates, adjust to taste.
- [ ] **Language ratings** — Speaking/Reading/Writing dots and the fluency %.
- [ ] **About card text** and the **career objective** — reword in her own voice.

## 2. Resume (download button)
- [ ] A copy of `cv2.docx` is downloadable at `/Niharika-Dangwal-Resume.docx`.
- [ ] **Better:** export it to **PDF**, put it in `/public`, then set
  `PROFILE.resumeUrl = '/Niharika-Dangwal-Resume.pdf'`.

## 3. Contact form delivery
- [ ] Create a free form at **https://formspree.io** and paste the endpoint into
  `FORMSPREE_ENDPOINT` in `content.js`. Until then the form opens the mail app.

## 4. Social links
- [ ] Set real URLs in `PROFILE.social` (`linkedin`, `instagram`).
  **LinkedIn is the most important link for an HR career — add it.**

## 5. Deploy
- **Vercel:** import the repo at vercel.com — zero config (auto-detects Vite).
- **Netlify:** drag the project in, or connect the repo (`netlify.toml` is included).
- Then add the live URL to her LinkedIn / resume.

## 6. Nice-to-have substance
- [ ] Add the **MS Excel course certificate** (image/PDF) for credibility.
- [ ] Any **internship / volunteer / project** experience as a new section.
- [ ] Replace `/public/og-image.jpg` with a branded 1200×630 share card if desired.
