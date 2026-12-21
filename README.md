# LB Holdings website

Source for the LB Holdings website, covering LB Dynamics, Opium AI, and their co-founders, Lawson Wren and Brody Hill.

The site is plain HTML and CSS with no client-side JavaScript, cookies, analytics, or third-party requests. GitHub Pages serves the `docs/` folder.

## Working on it

Requires Node.js 20 or newer. There are no packages to install.

```sh
node build.mjs          # rebuild docs/
node check.mjs          # metadata, links, structured data, sitemap, privacy and secret checks
node serve.mjs          # preview at http://127.0.0.1:8099
node check.mjs --live   # also request every public URL after deploying
```

| File | Purpose |
| --- | --- |
| `site.config.mjs` | Public URL, Search Console verification, dates, public profile links |
| `src/content.mjs` | All page text |
| `src/site.css` | Styles |
| `build.mjs` | Templates, structured data, sitemap, robots.txt |
| `docs/` | Generated output. Do not edit by hand |

When page text changes, update `modified` in `site.config.mjs` so the sitemap and structured data report it.

## Deployment

Pushing to `main` publishes `docs/`. The Pages source is set to the `main` branch, `/docs` folder.

## Scope

This repository holds public website content only. Code, models, datasets, research, and credentials from any other project do not belong here.

## License

The [Archivo](https://github.com/Omnibus-Type/Archivo) typeface is used under the SIL Open Font License; see `src/assets/archivo-LICENSE.txt`. All other content is the property of its author.
