# SOMA — The Body House

A concept website for a fictional massage and bodywork studio, designed by Compass Digital as a portfolio piece. SOMA is not a real business.

**Tagline:** Come Back to Your Body.

## What's here

- `index.html`: the page (hero, philosophy, treatments, experience, styles, therapists, booking, couples, gallery, notes, values, FAQ, footer)
- `style.css`: the SOMA visual system (Gloock / Spectral / Instrument Sans; mineral sand, aubergine and terracotta palette)
- `script.js`: treatment and therapist data, the 11-step booking request flow, a custom calendar, the treatment modal, the gallery lightbox and the FAQ
- `assets/img/`: responsive WebP photography (see `CREDITS.md`)
- `CREDITS.md`: the source, photographer and licence for every image

It is a plain static site: no build step, no frameworks and no dependencies.

## Booking request flow

The booking section collects a **request**, not a reservation. It walks through session type, treatment, an example duration, individual or couples, pressure, focus areas, therapist preference, a preferred date (custom calendar, past dates disabled), a preferred time of day and contact details. It then shows a review and builds a formatted summary that can be sent by WhatsApp or email, or copied.

Nothing is confirmed, synced or paid. The calendar shows no availability.

## Configure contact details

Open `script.js` and fill in the `CONFIG` object at the top:

```js
const CONFIG = {
  studioName: 'SOMA — The Body House',
  whatsappNumber: '',   // international format, digits only, e.g. '94771234567'
  contactEmail: ''      // e.g. 'hello@example.com'
};
```

While a value is empty, its button tells the visitor that the contact route hasn't been set up yet, and Copy Summary still works. After changing `script.js`, bump the `?v=` query on its `<script>` tag in `index.html` so browsers fetch the new file.

## Before using this for a real studio

Replace the illustrative treatment durations, the fictional therapist profiles and the stock photography. Add real prices, opening hours, an address, policies and contact details. None of these are invented on this site.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
