# Sadali Sanjana — Portfolio

Static portfolio site for Sadali Sanjana, Union Assurance Advisor.

## Structure

- `index.html` — the whole site (HTML, CSS and JS in one file)
- `assets/` — images used by the site

## Local preview

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
```

## Contact form

The contact form sends every submission to `sadalisanjana01@gmail.com`.
It tries to POST to `CONTACT_ENDPOINT` first; if that is empty it opens the
visitor's email app with the message pre-filled and ready to send.

To route submissions through a real backend (for example a Cloudflare Worker),
set `CONTACT_ENDPOINT` near the bottom of `index.html` to that URL:

```js
const CONTACT_ENDPOINT = 'https://contact-form.<your-subdomain>.workers.dev';
```
On the backend side, use `sadalisanjana01@gmail.com` as the destination address
so the message lands in your inbox.

## Pushing updates

Double-click `push.bat` (or run it from a terminal) to commit all changes and
push them to GitHub:

```bat
push.bat "Describe your change"
```

Without an argument it uses a default message.
