# CA-X · Self-hosted apps

[English site](https://ca-x.github.io/en/) · [中文首页](https://ca-x.github.io/) · [中文 README](README.md)

CA-X’s bilingual app directory. Select an app name or screenshot for an overview and a full-size view of its interface. The **Website** link opens the product site in your current language.

| App | Purpose | Overview | Product site |
| --- | --- | --- | --- |
| Lune | Home cinema | [About Lune](https://ca-x.github.io/en/lune/) | [Lune website](https://ca-x.github.io/lune-web/en/) |
| Yunn | Personal music player | [About Yunn](https://ca-x.github.io/en/yunn/) | [Yunn website](https://ca-x.github.io/yunn-web/en/) |
| MoleAPI | API workbench | [About MoleAPI](https://ca-x.github.io/en/moleapi/) | [MoleAPI website](https://ca-x.github.io/moleapi-web/en/) |
| Bitbit | Personal cloud storage | [About Bitbit](https://ca-x.github.io/en/bitbit/) | [Bitbit website](https://ca-x.github.io/bitbit-web/en/) |
| MingHub | EasyTier network console | [About MingHub](https://ca-x.github.io/en/minghub/) | [MingHub website](https://ca-x.github.io/minghub-web/en/) |
| Anser | Notification hub | [About Anser](https://ca-x.github.io/en/anser-app/) | [Anser website](https://ca-x.github.io/anser/?lang=en) |

## Run locally

Use Node.js 22.23.4 or later (24 LTS recommended) and npm. From the site root, run:

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal. The home pages are `/` (Chinese) and `/en/` (English). Overviews live at `/<slug>/` and `/en/<slug>/`. Switching languages keeps the current app in view.

## Build and test

- `npm test` runs Astro’s type checker, builds the static site and tests the output for pages, localized links, SEO, images and the sitemap. It needs no browser and does not contact product sites.
- `npm run build` builds only, writing to `dist/`. Run `npm run preview` to serve that output locally.
- Run the browser tests separately after building. If you already have a compatible Chromium, set `CHROMIUM_PATH` to its executable and skip the install step.

```sh
npx playwright install chromium --only-shell
npm run test:browser
```

Playwright starts a temporary local preview and checks both color schemes, viewport sizes, enlarged text, keyboard navigation, links with JavaScript disabled and axe accessibility rules.

## Content and artwork

`src/catalog.ts` holds localized copy, screenshots, product status and links. `src/pages/` uses the same catalog to generate static pages and `sitemap.xml`. Product links use `/<slug>-web/` and `/<slug>-web/en/` on the current host. Anser uses `/anser/?lang=zh-CN` and `/anser/?lang=en` instead. The local preview does not include those separate sites. Screenshots live in `src/assets/`, with icons and illustrations in `public/`. The site uses no client-side scripts, hosted font services or analytics.

Lune’s demo library includes imagery from [NASA](https://images.nasa.gov/). The Latin subset of Manrope is served locally under the [SIL Open Font License 1.1](public/Manrope-LICENSE.txt).
