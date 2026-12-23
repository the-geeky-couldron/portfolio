# Aryaroop Majumder's portfolio

Live site: https://the-geeky-couldron.github.io/portfolio/

Built with React, Vite, Tailwind CSS and GSAP.

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run dev       # http://localhost:5173/portfolio/
npm run build     # output in dist/
npm run preview
```

## Edit it

| To change | Edit |
|---|---|
| Name, role, contact details, résumé | `src/data/profile.js` |
| Project list | `src/data/projects.js` |
| Product pages | `src/data/products.js` |
| Work case studies | `src/data/cases.js` |
| Explore pages for public projects | `src/data/explore.js`, with demos in `src/components/demos.jsx` |
| Page titles and descriptions | `src/data/routes.js` |
| Skills and education | `src/data/about.js` |
| Chat answers | `src/lib/answers.js` |
| Jobs | `src/data/experience.js` |
| Questions the chat can answer | `src/data/questions.js` |
| Certifications | `src/data/certifications.js` |
| Colleague quotes | `src/data/testimonials.js` |
| Colours, type and layout | `src/index.css` |

Project images live in `public/projects/` and the résumé is `public/Aryaroop_Majumder_Resume.pdf`.

## How it works

- **Pages:** the build writes one HTML file per route, so every page has its own address and preview on GitHub Pages. Add a page in `src/data/routes.js` and `src/App.jsx`.
- **Chat:** it searches the site's own content in the browser. There is no AI model, server or API key.
- **Animation:** see `DESIGN.md`.

`PRODUCT.md` and `DESIGN.md` explain the content and design rules. The design skills used are listed in `.claude/skills/README.md`.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.

## Contact

[GitHub](https://github.com/the-geeky-couldron) · [LinkedIn](https://www.linkedin.com/in/aryaroop-majumder-a779691bb) · [Medium](https://aryaroop04.medium.com/) · [aryaroop04@gmail.com](mailto:aryaroop04@gmail.com)
