# Portfolio – Bastien Ham

My personal website, in French and English, built from scratch with HTML, CSS and JavaScript (no framework, no build step).

👉 **Live site:** [starg0ne.github.io/portfolio](https://starg0ne.github.io/portfolio/)

## Pages

| Page | Content |
|---|---|
| Home (`index.html`) | Introduction, skills, latest projects, interests, contact |
| Projects (`projets.html`) | School, personal and competition projects, filterable by category |
| Background (`formation.html`) | Education and work experience |
| Initiatives (`initiative.html`) | U21 Global Citizens, an international programme taught in English |

Each page exists in `fr/` and `en/`. The root `index.html` sends visitors to the right language based on their browser settings.

## Features

- Responsive layout with a burger menu on small screens
- Dark and light themes, with the choice saved in the browser (`localStorage`) and applied before the page renders, so there's no flash of the wrong theme
- Project filters by category, which can also be set from the URL (e.g. `projets.html?filter=concours`)
- Elements that fade in on scroll, a navigation bar that shrinks when you scroll
- Certificates and diplomas shown in a modal that closes on click, scroll or Escape
- CV downloadable in both languages

## Structure

```
index.html        # language redirect
fr/  en/          # the four pages, in each language
styles/           # one shared stylesheet + one per page
js/script.js      # navigation, filters, theme, modal
assets/           # images, certificates, CVs
```

## Deployment

Hosted on GitHub Pages from the `main` branch.