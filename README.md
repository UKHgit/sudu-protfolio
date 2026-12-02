# Sadali Sanjana — Portfolio

Static portfolio site for Sadali Sanjana, Union Assurance Advisor.

## Structure

- `index.html` — the whole site (HTML, CSS and JS in one file)
- `assets/` — images used by the site
- `netlify.toml` — Netlify publish config (publishes the repo root)

## Local preview

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Deploy

Netlify publishes the repository root (see `netlify.toml`). Pushing to the
`main` branch of https://github.com/UKHgit/sudu-protfolio triggers a deploy.

## Pushing updates

Double-click `push.bat` (or run it from a terminal) to commit all changes and
push them to GitHub:

```bat
push.bat "Describe your change"
```

Without an argument it uses a default message.
