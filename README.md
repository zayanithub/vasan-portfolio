# Keerthi — Graphic Designer Portfolio

A responsive portfolio built with semantic HTML, CSS variables and vanilla JavaScript, including a dedicated contact page.

## Project structure

```text
Vasan_Portfolio/
├── assets/
│   ├── fonts/
│   ├── icons/
│   ├── images/
│   └── other-assets/
├── client/ (reserved for client-specific resources)
├── .github/workflows/release.yml
├── pages/
│   ├── blog-article.html
│   ├── blog.html
│   ├── case-study.html
│   ├── contact.html
│   └── projects.html
├── scripts/
│   ├── contact.js
│   ├── main.js
│   └── theme.js
├── styles/
│   ├── contact.css
│   ├── desktop.css
│   ├── mobile.css
│   ├── site.css
│   └── tablet.css
└── index.html
```

## Run locally

Open the root `index.html` in a modern browser. No build step or package installation is required. Google Fonts load from the web; the portrait, favicon and supplied design, device and 3D images are stored locally under `assets/`.

The legacy pages under `pages/` redirect to the relevant section of the main portfolio. `pages/contact.html` is a responsive contact form that validates input and opens the visitor's default email application using a `mailto:` link; it does not send data to a server. The site includes a persistent light/dark theme, responsive navigation, filterable sample projects, and WhatsApp and email contact shortcuts. Content remains visible when JavaScript is unavailable; reveal animations are progressively enhanced when it runs.

The project cards are illustrative concepts and should be replaced with Keerthi’s final work and portfolio profile URLs.
