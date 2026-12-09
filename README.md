# Saul Yarm · Portfolio

Static site: plain HTML, CSS and a small JavaScript file. No build step.

## Pages
| File | Page |
|---|---|
| `index.html` | Home |
| `atmosec.html` | Case study: Atmosec, MVP to acquisition |
| `checkpoint.html` | Case study: Check Point Harmony SaaS & GenAI Protect |
| `ai-build.html` | Case study: this portfolio, designed and built with AI |
| `about.html` | About, experience and resume download |

Shared styles live in `css/site.css`, behaviour in `js/site.js` (scroll-triggered animations, stat count-up, mobile menu). Images are in `assets/img`, the resume in `assets/files`.

## Run locally
```bash
npx serve .        # or: python3 -m http.server 8080
```

## Deploy
- **Vercel / Netlify:** import this folder (or the Git repo) as a static site. No build command, output directory `.`.
- Point `saulyarm.com` at the deployment. Canonical URLs and social tags already use `https://saulyarm.com/`.

## Editing
- Accent colour: search for `#5ED3C6` in `css/site.css` and the HTML.
- Resume: replace the files in `assets/files/` keeping the same names.
- All animations respect the visitor's "reduce motion" setting.
