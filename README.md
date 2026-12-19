# VEZLIVO Business Website Starter

A lightweight, accessible business website starter in plain HTML, CSS and vanilla JavaScript. No build step and no dependencies — useful for small businesses that need a fast services page with a working enquiry flow.

Maintained by VEZLIVO Technologies (primary maintainer: Prem Shankar, @vezlivotechnologies-ops).

## Features

- Semantic, responsive one-page layout: hero, services, about and contact sections
- Accessible form labels, focus states and reduced-motion support
- Enquiry form that opens WhatsApp with a pre-filled message (no backend needed)
- Small, dependency-free codebase that is easy to fork and customise

## Quick start

1. Clone or download this repository.
2. Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages, Netlify, Cloudflare Pages, nginx).
3. Replace the placeholder copy in `index.html` with your business name, services and about text.
4. In `script.js`, set `WHATSAPP_NUMBER` to your business WhatsApp number in international format, digits only (for example `919876543210`).
5. Adjust colours and spacing via the CSS variables at the top of `styles.css`.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive, accessible styling
- `script.js` — enquiry form validation and WhatsApp hand-off

## Privacy note

The form does not send data to a server. It only builds a `wa.me` link in the visitor's browser; the visitor chooses whether to send the message in WhatsApp.

## Contributing

Issues and pull requests are welcome. Please keep changes dependency-free and accessible.

## License

MIT — see [LICENSE](LICENSE).
