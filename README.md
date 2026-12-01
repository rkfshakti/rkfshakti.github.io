# rkfshakti.github.io

Portfolio site. The files in the repository root are the built site that GitHub Pages serves.
Edit the source in `site-src/`, not the built files.

## Update the site

```
cd site-src
npm ci --ignore-scripts
npm run build
cp -R .output/public/assets .output/public/index.html .output/public/favicon.svg .output/public/og-image.png .output/public/robots.txt ..
```

Asset file names change with each build, so delete the old files in the root `assets/` folder before copying.
Commit and push to `main` to publish.

The first version of the source was generated with Lovable, then edited here.
