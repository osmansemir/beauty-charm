<div align="center">

<!-- Logo: to change it, replace docs/readme/logo-light.png and logo-dark.png,
     or point both paths below at the new file (an SVG works too). -->
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/readme/logo-dark.png">
  <img src="docs/readme/logo-light.png" alt="Beauty Charm monogram" height="150">
</picture>

# Beauty Charm

**The portfolio and booking site of Meryem Osman, makeup artist in Dubai.**

Bridal, special-event and editorial makeup, with a luxury-beauty finish.

[**Visit the site**](https://beauty-charm.vercel.app) · [Instagram](https://instagram.com/glam_by_the_queen) · [Edit the content](CONTENT.md)

<br>

<img src="docs/readme/home.jpg" alt="Home page: a strip of portfolio photos above the heading Makeup Artist, Dubai" width="100%">

</div>

## About

Beauty Charm lets clients browse Meryem's work, see what each service includes, and start a booking on WhatsApp with the message already written.

It is a static site. There is no backend or database, and enquiries go straight to WhatsApp or email, so nothing a visitor types is stored.

## What's inside

- **Portfolio** with category filters you can link to (`/portfolio?category=glam`) and a full-screen viewer that works with arrow keys and swipes.
- **Service pages** with duration, price, what's included, recent work and a booking button.
- **Enquiry form** that opens WhatsApp or an email with the details filled in.
- **Fast photos**: small WebP versions in the grids, full size only when opened.
- **Accessible by design**: keyboard focus styles, described photos and support for reduced motion.
- **Ready to share**: a title, description and preview image for every page.

<div align="center">
<br>
<img src="docs/readme/portfolio.jpg" alt="Portfolio page with category filters and a photo grid" width="100%">
<br><br>
<img src="docs/readme/mobile.jpg" alt="The home, portfolio and bridal pages on a phone" width="100%">
</div>

## Getting started

You need [Node.js](https://nodejs.org) 22.12 or newer.

```sh
git clone https://github.com/osmansemir/beauty-charm.git
cd beauty-charm
npm install
npm run dev
```

Then open <http://localhost:5173>. The dev server also prints a network address, so you can check the site on your phone over the same Wi-Fi.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local site with live reload |
| `npm run build` | Checks types and builds the site into `dist/` |
| `npm run preview` | Serves the finished build locally |
| `npm run lint` | Checks the code with ESLint |
| `npm run thumbs` | Makes the small WebP photos (needs [ImageMagick](https://imagemagick.org) 7) |
| `npm run preview:cf` | Builds and runs the site in Cloudflare's local environment |
| `npm run deploy` | Builds the site and uploads it to Cloudflare |

## Editing the content

Text, photos, services and contact details live in a few small files, separate from the page layouts.

| To change | Edit |
| --- | --- |
| Contact details, social links, domain | [`src/config/site.ts`](src/config/site.ts) |
| Photos | [`src/data/images.ts`](src/data/images.ts) and `public/images/` |
| Services and prices | [`src/data/services.ts`](src/data/services.ts) |
| Bio and credentials | [`src/data/about.ts`](src/data/about.ts) |
| Booking steps and FAQs | [`src/data/faqs.ts`](src/data/faqs.ts) |
| Client reviews | [`src/data/testimonials.ts`](src/data/testimonials.ts) |

[CONTENT.md](CONTENT.md) has step-by-step instructions, including how to add a photo, and the launch checklist.

## Project structure

```text
src/
├── config/        Contact details and navigation
├── data/          Photos, services, bio, FAQs and reviews
├── pages/         One file per page
├── components/    Header, gallery, lightbox, cards and other shared parts
└── index.css      Brand colours and fonts
public/images/     Full-size photos, with small versions in thumbs/
scripts/           Thumbnail maker
docs/readme/       Images used on this page
```

## Design

<img src="docs/readme/palette.svg" alt="Brand colours: blush, blush soft, rose, ink and cream" width="100%">

Headings are set in **Lora**, body text in **Nunito** and the handwritten accents in **Ms Madi**. Colours and fonts are defined as theme tokens at the top of [`src/index.css`](src/index.css).

**Built with** [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org), [Vite 7](https://vite.dev), [Tailwind CSS 4](https://tailwindcss.com), [React Router 7](https://reactrouter.com) and [Lucide](https://lucide.dev) icons.

## Deployment

The live site is hosted on **Vercel**, which publishes the `main` branch. The repository is also set up for **Cloudflare** through [`wrangler.jsonc`](wrangler.jsonc). [CONTENT.md](CONTENT.md#running-and-deploying) explains the Cloudflare steps.

## Rights

The photos, the logo and the Beauty Charm name are not free to reuse. Please ask before using them.

---

<div align="center">
<sub>Made for Meryem Osman · Based in Dubai, available across the UAE</sub>
</div>
