# Abhinav Bijagare — Portfolio

**Live website:** https://my-portfolio-wheat-delta-30.vercel.app/

A responsive personal portfolio built with React, Vite, Tailwind CSS, Framer Motion and Lucide React. The visual system (Archivo + Geist Mono, warm paper palette, annotation chips) is defined in `public/design.md`. It presents my education, skills, projects, internship experience, certifications and contact details.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview
```

Requires Node.js 18+.

## Update portfolio content

- Edit `src/data.js` to update profile details, skills, projects, experience, education and certifications.
- Replace `public/abhinav.webp` to change the hero photo. Use a photo on a plain white background; it is blended into the sage card with `mix-blend-mode: multiply`.
- Replace `public/Abhinav_Bijagare_Resume.pdf` to update the resume download. Keep the same filename so the existing download button continues to work.
- Update the canonical URL in `index.html`, `public/robots.txt` and `public/sitemap.xml` whenever the deployed domain changes.

## Contact form

By default the form opens the visitor's email app with the message pre-filled. To receive messages directly:

1. Create a form at formspree.io and copy the form ID.
2. Create `.env` with `VITE_FORMSPREE_ID=yourFormId`, and add the same variable in Vercel project settings.

## Search indexing

- `index.html` contains the page title, description, canonical URL, Open Graph metadata and Person structured data.
- `public/robots.txt` allows crawling and points search engines to the sitemap.
- `public/sitemap.xml` lists the live portfolio URL.
- The site is designed as a single-page portfolio; keep the page content current and links working.

After deployment, submit `https://my-portfolio-wheat-delta-30.vercel.app/sitemap.xml` in Google Search Console and use URL Inspection to request indexing.

## Deploy

**Vercel:** Push to GitHub and import this repository in Vercel. Use build command `npm run build` and output directory `dist`.

**Netlify:** Import the repository, set build command `npm run build` and publish directory `dist`.

## Final checklist

- [ ] `npm run build` finishes with no errors
- [ ] Navigation and mobile menu work
- [ ] Resume download opens the latest PDF
- [ ] GitHub, LinkedIn and email links open correctly
- [ ] Project links point to the correct repositories
- [ ] Contact form validates and behaves as configured
- [ ] Page works at mobile, tablet and desktop widths
