# Editing the Beauty Charm site

All text, photos, prices and contact details live in a few small files. You
never need to touch the page layouts to change content.

| What | File |
| --- | --- |
| Email, phone, WhatsApp, Instagram, domain | `src/config/site.ts` |
| Photos (portfolio, hero strip, featured, portrait) | `src/data/images.ts` |
| Portfolio categories | `src/data/portfolio.ts` |
| Services, prices, durations, what's included | `src/data/services.ts` |
| Bio, credentials, campaigns, "Why book with me" | `src/data/about.ts` |
| Booking steps and FAQs | `src/data/faqs.ts` |
| Client reviews | `src/data/testimonials.ts` |

After any change, run `npm run build` to check nothing is broken.

## Contact details

Open `src/config/site.ts` and replace `email`, `phone`, `whatsapp` and
`instagram`. The WhatsApp number is digits only in international format, with
no `+` or spaces: `+971 50 123 4567` becomes `971501234567`.

When you have a domain, set `url` there too, and replace
`https://www.beautycharm.ae` in `public/sitemap.xml` and `public/robots.txt`.

## Adding photos

1. Export each photo as JPG or WebP, about **1600 px on the long side**, under
   ~400 KB.
2. Put it in `public/portfolio/<category>/`, for example
   `public/portfolio/bridal/sara-wedding.jpg`. Categories: `bridal`, `glam`,
   `editorial`, `events`, `natural`.
3. Add an entry to the `images` list in `src/data/images.ts`:

   ```ts
   {
     id: "bridal-sara",                       // unique, no spaces
     src: "/portfolio/bridal/sara-wedding.jpg",
     alt: "Soft bridal glam with a pink lip",  // describe the look
     category: "bridal",
     width: 1200, height: 1600,               // the file's real pixel size
     featured: true,                          // optional: show on home page
     hero: true,                              // optional: show in the top strip
   },
   ```

4. Delete the Unsplash placeholder entries (the ones using `U.a` … `U.e`) once
   each category has real photos. Keep an entry with `id: "portrait"` for your
   own portrait on the About and Home pages.

Services choose their card photo with `coverImageId`, so if you delete an image
that a service uses, update `coverImageId` in `src/data/services.ts` as well.
The build fails with "Unknown image id" if one is missing.

## Services and prices

In `src/data/services.ts`, each service has:

- `priceFrom`: a number in AED (`450` shows "From AED 450"), or `null` for
  "Price on request".
- `duration`, `summary`, `description` (blank line = new paragraph) and
  `includes`.
- `draft: true` hides a service until it is ready. "Makeup Lesson" is hidden
  this way until it's confirmed.

The page address comes from `slug` (`/services/bridal`). If you add a service,
add its address to `public/sitemap.xml`.

## Testimonials

The three reviews in `src/data/testimonials.ts` are **placeholders**. They
appear only when running `npm run dev` (with a "Placeholder" badge) and never on
the live site. Replace them with real reviews, with the client's permission,
and remove `placeholder: true`. The section stays hidden until at least one
real review exists.

## Launch checklist

- [ ] Real email, phone, WhatsApp number and Instagram in `site.ts`
- [ ] Domain set in `site.ts`, `sitemap.xml` and `robots.txt`
- [ ] Prices, durations and FAQ answers marked `TODO` confirmed
- [ ] Unsplash placeholders replaced with your own photos, plus your portrait
- [ ] `ogImage` in `site.ts` points to one of your own photos (1200 × 630)
- [ ] Placeholder testimonials replaced or left hidden
- [ ] `npm run build` and `npm run lint` pass
- [ ] Lighthouse (mobile) ≥ 90 in every category

## Running and deploying

```sh
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # production build in dist/
```

The site is static. Deploy `dist/` to Vercel or Netlify. `vercel.json` and
`public/_redirects` already send every address to the app, so links like
`/services/bridal` work when opened directly.
