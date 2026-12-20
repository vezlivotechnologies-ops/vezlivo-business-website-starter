# VEZLIVO Business Website Starter

**Live demo:** https://vezlivotechnologies-ops.github.io/vezlivo-business-website-starter/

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
3. Replace the placeholder copy in `index.html` with your business name, services and about text. See `config.example.js` for the list of values to change.
4. In `script.js`, set `WHATSAPP_NUMBER` to your business WhatsApp number in international format, digits only (for example `919876543210`).
5. Adjust colours and spacing via the CSS variables at the top of `styles.css`.

## Customise — what to change where

| Change | File |
| --- | --- |
| Business name, page title, services, about text | `index.html` |
| WhatsApp number for enquiries | `script.js` (`WHATSAPP_NUMBER`) |
| Colours and spacing | `styles.css` (CSS variables at the top) |
| Checklist of your own values | `config.example.js` (reference only) |

## Accessibility & mobile checklist

- Keep the form labels and `aria-label`s when you edit the copy.
- Check keyboard focus is visible on links, inputs and the button.
- Test at a narrow mobile width (around 360px) — text should not overflow.
- Keep colour contrast readable when you change the CSS variables.
- `prefers-reduced-motion` is respected; avoid adding auto-playing motion.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive, accessible styling
- `script.js` — enquiry form validation and WhatsApp hand-off
- `config.example.js` — example values to copy into the files above

## Privacy note

The form does not send data to a server. It only builds a `wa.me` link in the visitor's browser; the visitor chooses whether to send the message in WhatsApp.

---

## हिंदी में — आसान शुरुआत

यह छोटे व्यवसायों (दुकान, सर्विस, स्टार्टअप) के लिए एक हल्की, तेज़ वेबसाइट का स्टार्टर है। इसमें कोई बिल्ड स्टेप या लाइब्रेरी नहीं है — सिर्फ़ HTML, CSS और JavaScript है।

**लाइव डेमो:** https://vezlivotechnologies-ops.github.io/vezlivo-business-website-starter/

1. इस रिपॉज़िटरी को डाउनलोड या क्लोन करें।
2. `index.html` ब्राउज़र में खोलें, या किसी भी स्टैटिक होस्टिंग (GitHub Pages, Netlify, Cloudflare Pages) पर डालें।
3. `index.html` में अपना बिज़नेस नाम, सर्विसेज़ और जानकारी लिखें।
4. `script.js` में `WHATSAPP_NUMBER` की जगह अपना WhatsApp नंबर अंतरराष्ट्रीय फॉर्मेट में लिखें, सिर्फ़ अंक (जैसे `919876543210`)।
5. रंग बदलने के लिए `styles.css` के ऊपर दिए CSS variables बदलें।

एनक्वायरी फॉर्म कोई डेटा सर्वर पर नहीं भेजता — यह सिर्फ़ WhatsApp का लिंक बनाता है, और संदेश भेजना विज़िटर के हाथ में रहता है।

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Please keep changes dependency-free and accessible.

## License

MIT — see [LICENSE](LICENSE).
