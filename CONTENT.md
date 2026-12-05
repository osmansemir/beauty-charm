# Editing the Beauty Charm site

All text, photos, prices and contact details live in a few small files. You
never need to touch the page layouts to change content.

| What | File |
| --- | --- |
| Email, phone, WhatsApp, Instagram, domain | `src/config/site.ts` |
| Photos (portfolio, hero strip, featured, portrait) | `src/data/images.ts` + files in `public/images/` |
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

1. Export each photo as JPG, about **1280–1600 px on the long side**. Avoid
   screenshots and photos with stickers or text on them.
2. Put it in `public/images/`, e.g. `public/images/sara-wedding.jpg`.
3. Run `npm run thumbs`. This makes a small WebP copy in
   `public/images/thumbs/` that the grids load on phones (needs ImageMagick;
   commit the new thumbnail too).
4. Add an entry to the `images` list in `src/data/images.ts`:

   ```ts
   {
     id: "bridal-sara",                       // unique, no spaces
     src: "/images/sara-wedding.jpg",
     alt: "Soft bridal glam with a pink lip",  // describe the look
     category: "bridal",                      // bridal, glam, editorial, events, natural
     width: 1200, height: 1600,               // the file's real pixel size
     featured: true,                          // optional: show on home page
     hero: true,                              // optional: show in the top strip
   },
   ```

   To find a file's size: `magick identify public/images/sara-wedding.jpg`.

A category with no photos (currently **Bridal**) is hidden from the portfolio
filters automatically and appears as soon as it has one photo.

The portrait on the Home and About pages is the `meryem` entry
(`public/images/meryem.png`). To change it, replace the file (then run
`npm run thumbs`) or point `portraitImageId` in `src/data/about.ts` at another
image. `hidden: true` keeps a photo out of the portfolio grids.

Files in `public/images/` that are not listed in `images.ts` are not shown, but
they are still uploaded with the site, so delete ones you don't need.

Services choose their card photo with `coverImageId`, so if you delete an image
that a service uses, update `coverImageId` in `src/data/services.ts` as well.
If one is missing, the page shows an "Unknown image id" error in the browser.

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
- [ ] Bridal photos added
- [ ] `ogImage` in `site.ts` is the photo you want shown when the site is shared
- [ ] Placeholder testimonials replaced or left hidden
- [ ] `npm run build` and `npm run lint` pass
- [ ] Lighthouse (mobile) ≥ 90 in every category

## Running and deploying

```sh
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # production build in dist/
```

The site is static and deploys to **Cloudflare** (settings in `wrangler.jsonc`).

**From your computer:** run `npx wrangler login` once, then `npm run deploy`.
This builds the site and uploads `dist/`. The first deploy prints the address
(`beauty-charm.<your-account>.workers.dev`).

**Automatically on every push:** in the Cloudflare dashboard go to
*Workers & Pages → Create → Import a repository*, pick this repo and keep the
suggested settings (build command `npm run build`, deploy command
`npx wrangler deploy`).

Links like `/services/bridal` work when opened directly, because
`wrangler.jsonc` sends unknown addresses to the app. Cache rules are in
`public/_headers`. To use your own domain, add it under the project's
*Settings → Domains & Routes*, then update `url` in `site.ts`, `sitemap.xml`
and `robots.txt`.
