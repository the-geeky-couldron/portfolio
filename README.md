# Aryaroop Majumder's portfolio

Live site: https://the-geeky-couldron.github.io/portfolio/

Built with React, Vite, Tailwind CSS and GSAP.

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # output in dist/
npm run preview
```

## Edit it

| To change | Edit |
|---|---|
| Name, role, contact details, résumé | `src/data/profile.js` |
| Featured and other projects | `src/data/projects.js` |
| Jobs | `src/data/experience.js` |
| Questions and answers | `src/data/questions.js` |
| Certifications | `src/data/certifications.js` |
| Colleague quotes | `src/data/testimonials.js` |
| Colours, type and layout | `src/index.css` |

Project images live in `public/projects/` and the résumé is `public/Aryaroop_Majumder_Resume.pdf`. A new featured project also needs a colour in `src/index.css` and its media and motion in `src/components/Featured.jsx`.

`PRODUCT.md` and `DESIGN.md` explain the content and design rules. The design skills used are listed in `.claude/skills/README.md`.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.

## Contact

[GitHub](https://github.com/the-geeky-couldron) · [LinkedIn](https://www.linkedin.com/in/aryaroop-majumder-a779691bb) · [Medium](https://aryaroop04.medium.com/) · [aryaroop04@gmail.com](mailto:aryaroop04@gmail.com)
