# rkfshakti.github.io

Portfolio site. The files in the repository root are the built site that GitHub Pages serves.
Edit the source in `site-src/`, not the built files.

## Where things are (inside `site-src/`)

| What | File |
| --- | --- |
| Page order (one line per section) | `src/routes/index.tsx` |
| Sections | `src/components/` |
| Open-source work, security fixes, certifications | `src/content/work.ts` |
| Contact links | `src/content/site.ts` |
| All styling | `src/styles.css` |
| ghfind score fetch | `scripts/ghfind.mjs`, saved to `src/content/ghfind.json` |
| Photos and logos | `public/img/` |
| Social preview image source | `og/og-image.html` |
| Browser checks | `tests/site-check.cjs` |

Each build tries to fetch the latest ghfind score and keeps the saved one if that fails.
The live score changes only after a rebuild and publish.

## Update the site

```
cd site-src
npm ci --ignore-scripts
npm run build
rm -rf ../assets ../img
cp -R .output/public/assets .output/public/img .output/public/index.html .output/public/favicon.svg .output/public/og-image.png .output/public/robots.txt ..
```

`npm run build` runs the score fetch first. Commit and push to `main` to publish.

## Check the site

Serve the build in one terminal:

```
cd site-src
python3 -m http.server 4173 --bind 127.0.0.1 --directory .output/public
```

Then, in another:

```
cd site-src
npm install --no-save playwright-core axe-core
node tests/site-check.cjs                                # local build
node tests/site-check.cjs https://rkfshakti.github.io/   # live site
```

The first version of the source was generated with Lovable, then edited and redesigned here.
