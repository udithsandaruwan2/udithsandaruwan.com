# Udith Sandaruwan: portfolio

The site at [udithsandaruwan.com](https://udithsandaruwan.com). React 19, Vite 5 and plain CSS, hosted on Netlify.

## Run it

```bash
npm ci
npm run dev      # http://localhost:5180
npm run lint
npm run build    # writes dist/
npm run preview  # serves the build on http://localhost:5181
```

## Change it

| What | Where |
|---|---|
| Name, email, CV, social links, services | `src/data/profile.js` |
| Jobs, education, student quotes | `src/data/career.js` |
| Projects | `src/data/projects.js` |
| Photos | `src/portraits/`, matched by file name (see `project/image-prompts.md`) |
| Colours, type and layout | `src/styles.css` |

The contact form uses Netlify Forms, so it only sends on the deployed site. Keep the hidden form in `index.html` in step with `src/components/Contact.jsx`.

Merging to `main` and pushing deploys the site.
