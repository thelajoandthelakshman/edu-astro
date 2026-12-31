# Edu-Astro

One landing page for three live Vedic astrology courses, built with [Astro](https://astro.build).

## Run it

```
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`.

## Change the content

All text and prices are in `src/data/`:

- `site.json`: introduction, teacher, student quotes, shared questions
- `stars.json`: positions of the twinkling stars, generated with the sky image, so leave it as it is
- `courses.json`: everything specific to one course
- `bundles.json`: which courses can be bought together, and the price. `null` means the price is not confirmed.

The Nakshatra 1 + 2 price is also written in one answer in `courses.json`, so change it in both places.

A value that starts with `TODO:` shows on the page as a dashed placeholder. Replace the whole value when the real content is ready.

Set `draft` to `false` in `site.json` before launch. This removes the draft notice and lets search engines list the page.

The header shows a stand-in Moon and the site name until there is a logo. Put the logo file in `public/` and set `logo` in `site.json` to its path, such as `/logo.svg`.

## Not done yet

- Phone layout, which follows once desktop is final
- ClassPlus checkout: the button in the bundle step is a placeholder (`src/lib/page.js`)
- Teacher photo and intro videos: these are placeholders in `src/components/CoursePanel.astro`
