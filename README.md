# Mubashir Ahmed Khan | Personal Portfolio

A responsive personal portfolio built with plain HTML, CSS and JavaScript.

## Project structure

```
.
├── index.html
├── css/style.css
├── js/script.js
├── certificates/        (certificate PDFs)
├── Dockerfile
└── README.md
```

## Run locally with Docker

```bash
docker build -t portfolio .
docker run -d --name portfolio-site -p 8080:80 portfolio
```

Open http://localhost:8080 in your browser.

Stop and remove the container:

```bash
docker stop portfolio-site && docker rm portfolio-site
```

## Run without Docker

Open `index.html` in any browser.

## Deployment

The site is published with GitHub Pages from the `main` branch (root folder).

Live site: https://mubashir-234.github.io/mubashir-portfolio/
