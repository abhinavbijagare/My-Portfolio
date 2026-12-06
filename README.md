# Abhinav Bijagare – Portfolio

React + Vite + Tailwind CSS + Framer Motion + Lucide React.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
npm run preview
```
Requires Node.js 18+.

## Update content
Everything (profile links, skills, projects, experience, certifications) lives in `src/data.js`.
Replace `public/Abhinav_Bijagare_Resume.pdf` to update the resume download (keep the file name).

## Contact form
By default the form opens the visitor's email app with the message pre-filled. To receive messages directly:
1. Create a free form at formspree.io and copy the form ID.
2. Create `.env` with `VITE_FORMSPREE_ID=yourFormId`, and add the same variable in Vercel/Netlify settings.

## Deploy
**Vercel:** push to GitHub → vercel.com → Add New Project → import repo → Deploy (Vite is auto-detected; build `npm run build`, output `dist`).
**Netlify:** push to GitHub → Add new site → Import from Git → build command `npm run build`, publish directory `dist` → Deploy.
Or drag the `dist/` folder onto app.netlify.com/drop after `npm run build`.

## Final checklist
- [ ] `npm run build` finishes with no errors; browser console is clean
- [ ] Every nav link scrolls to its section; mobile menu opens and closes
- [ ] Theme toggle switches and persists after reload
- [ ] Download resume saves the PDF
- [ ] GitHub, LinkedIn and email links open correctly (check LinkedIn URL)
- [ ] Each project arrow opens the right repository
- [ ] Contact form shows errors for empty or invalid input, and sends or opens email when valid
- [ ] Tab through the page: focus is always visible; "Skip to content" works
- [ ] Looks right at 375px, 768px and desktop widths
- [ ] Add a live-demo link in `src/data.js` for any project you deploy
