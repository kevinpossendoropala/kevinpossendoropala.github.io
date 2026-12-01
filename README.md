# kevinpossendoropala.github.io

Personal website of Kevin Possendoro Pala — physicist (PhD, IF-USP, 2026),
working on relativistic heavy-ion collisions and quark–gluon plasma simulations.

Live at **https://kevinpossendoropala.github.io**

## How it works

This is a plain static site — no build step, no framework.

```
index.html           # home page
publications/        # publications page
talks/               # talks and posters page
cv/                  # curriculum vitae
projects/, repositories/   # redirects from the old site
404.html             # not-found page
assets/css/style.css
assets/js/main.js     # animated header strip
assets/slides/        # talk slides and posters (PDF)
assets/img/           # images (profile photo, etc.)
.nojekyll             # tells GitHub Pages to serve files as-is
```

## Editing

Where to change things:

- **Publications** — `publications/index.html` (selected ones also in `index.html`)
- **Talks** — `talks/index.html`
- **CV** — `cv/index.html`
- **Code / repos** — the "Contributor to" list in `index.html`
- **About text** — the top of `index.html`

Change the file, commit, push. That's it.

## Deploying

Pushing to `master` runs `.github/workflows/deploy.yml`, which publishes the
site to the `gh-pages` branch that GitHub Pages serves. No local tooling needed.

To preview locally:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```
