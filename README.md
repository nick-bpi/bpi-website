# BPI website

Astro static site. Light theme, following BPI Brand Guidelines v2.0.

    npm install
    npm run dev       # work on it
    npm run build     # finished site in dist/
    npm run preview   # view the finished site

## Changing text and status
All text is in `src/content/`. No design code there.

- `site.json`: main button label, log-in link, form address, company details, draft notes on or off, and `social` (the footer icons). Each is `{ "name": "LinkedIn", "url": "" }`. While `url` is empty the icon shows dimmed and is not clickable; paste the profile address in to turn it into a link. Names available: LinkedIn, Instagram, Facebook, X. Remove a line to drop that icon
- `home.json`, `features.json`, `about.json`, `faqs.json`: page text
- `home.json` > `closing`: the call to action above the footer on every page. `checks` lists the channels and questions shown on its card; the price comes from `pricing.json`. The address a visitor types is carried into the demo form
- `pricing.json`: the pricing page. `plan.price` is the launch price shown large, `plan.fullPrice` the standard price shown struck through. To end the launch offer, set `price` to the standard figure and delete `badge`, `fullPrice`, `save` and `offerLine`. The channel grid, the four tools and the "instead of separate tools" table read from `channels.json` and `features.json`, so they stay right on their own when a channel goes from `soon` to `launch`
- `how.json`: the How it works page. The numbers in its pictures come from `sample.json`, the channels from `channels.json`
- `help.json`: the help center. Groups with `"source"` reuse the questions from `faqs.json` or `pricing.json`; the others hold their own `items`
- The header links and the Resources dropdown are the `nav` list in `src/layouts/Base.astro`
- `channels.json`: the 12 channels. `status` is `launch`, `soon` or `hidden`
- `legal.json`: add `{ "heading": "...", "paragraphs": ["..."] }` to `sections`. A page with no text is hidden from search
- `customers.json`: the moving customer logos under the intro. Put each logo file (SVG or transparent PNG) in `public/customers/` and add `{ "name": "Business name", "file": "logo.svg" }` to `logos`. Only real customers who gave permission. While the list is empty, made-up demo logos (`demoLogos`) show in draft mode only, and the section is hidden on the live site. Delete `public/customers/demo` before launch
- `testimonials.json`: customer quotes on the home page. Add up to three to `items`: `{ "quote": "", "name": "", "role": "Owner, Business", "logo": "file.svg" }` (`logo` is optional). Only real quotes with written permission. While `items` is empty, made-up `demoItems` show in draft mode only
- `blog/`: one Markdown file per article. The file name becomes the address. At the top: `title`, `description`, `topic` (Get found, Look after customers, Bring people in), `channel` (picks the picture), `order` (1 is the large one), and optionally `date: 2027-01-15`
- `sample.json`: the made-up business shown in the product demo

Colors are at the top of `src/styles/global.css`.

## Wording
BPI is for any business, not one industry. Write "business" and "customers", never "restaurant", "guests" or "menu", and keep sample names and examples neutral.

## Before launch
1. Main button is "Book a demo". Tell Nick and Manav, because the brief suggested "Get started"
2. `formEndpoint` set, and one real test request received
3. Company details, legal texts and About story added
4. Original logo PNG and small icon from Nick. Put the PNG in `scripts/` and run `npm run logo -- scripts/<file>`, then replace `public/favicon.svg`
5. Launch features confirmed, and log-in link working
6. Blog articles read and approved by BPI
7. `showDraftNotes` set to `false`
8. Pricing terms confirmed: how many businesses get $199 and whether they keep it, contract length, setup fee, extra locations, sales tax
9. Social profile addresses filled into `social` in `site.json`, or the unused icons removed
10. Any DNS change on breakpointintel.com agreed with Manav first, because email runs on it
