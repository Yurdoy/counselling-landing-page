# Counselling Landing Page

Responsive landing page for a fictional counselling practice.
Built as the "make it your own" project of Scrimba's Responsive Design module.

🔗 **Live:** https://counselling-yurdoy.netlify.app/

![Desktop view of the landing page](screenshots/desktop.png)

<p align="center">
  <img src="screenshots/mobile.png" alt="Mobile view of the landing page" width="300">
</p>

## Features

- **Responsive layout** — single column on mobile, split-screen on desktop (Flexbox, one breakpoint)
- **Accessible form** — visible labels, keyboard-friendly focus styles, screen-reader announcement after submit
- **Built-in validation** — required fields, email format check, and no whitespace-only names
- **Thank-you message** — the form is handled with JavaScript instead of a page reload, so personal data never ends up in the URL
- **Themeable colors** — the whole palette lives in CSS custom properties
- **Mobile-tested** — checked on a real iPhone; inputs sized to prevent iOS auto-zoom
- **Optimized images** — WebP photo, lightweight SVG background

## Built with

- HTML, CSS (Flexbox, custom properties), JavaScript
- Vite
- Netlify

## What I learned

- The `name` attribute is the key for form data — fields without it are never submitted. `id` is for JS lookups and linking labels, `name` is for the data.
- Inputs below 16px trigger auto-zoom in iOS Safari. Testing on a real device caught a bug DevTools didn't show.
- Forms default to the `GET` method, which puts the data into the URL as a query string (`?name=...&email=...`). Fine for search, not for personal data. Here `preventDefault()` stops the submission entirely and JavaScript shows a thank-you message instead.
- Listen for `submit` on the form, not `click` on the button: `submit` fires only after the browser's built-in validation passes, and it also catches pressing Enter in a field.
- `aspect-ratio: 1` makes the image box square; `object-fit: cover` fills that box without distortion by cropping the overflow (like `background-size: cover`, but for an `<img>`).

## Run locally

```bash
git clone https://github.com/<твой-ник>/counselling-landing-page.git
cd counselling-landing-page
npm install
npm run dev
```

## Credits

- Chamomile photo by [Kira Cherkavskaya](https://unsplash.com/@kira_cherkavskaya) on [Unsplash](https://unsplash.com)
- Background waves generated with [Haikei](https://haikei.app)
