# RAS & Co. website

Static Astro site. See PLAN.md for the design and content plan.

    npm install
    npm run dev      # local preview
    npm run check    # type check
    npm run build    # output in dist/

## Before launch
Fill these in `src/content/site.ts`. Each one appears on the site once it is set.

- `url`: the final domain. **Until this is set, every page tells search engines not to index it.** Setting it also turns on canonical links, the sitemap and the share image.
- `arn`: AMFI registration number, shown with the "AMFI-registered Mutual Fund Distributor" line.
- `frn`: ICAI firm registration number.
- `email`
- Office addresses for Navsari, Bardoli and Surat.

Ask the firm to approve the text, especially the service descriptions in `src/content/services.ts` and the "How it starts" steps on the home page.

## Due dates
`src/lib/due-dates.ts` holds the calendar and tables. Review it each April and whenever a rule changes. Government extensions are not picked up automatically.

## Deploy
Hosted on Cloudflare Pages.

    npm run build
    npx wrangler pages deploy --branch main
