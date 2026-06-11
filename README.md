# tina-portfolio

3D artist portfolio built with [Astro](https://astro.build/).

## Develop

```sh
npm install
npm run dev          # http://localhost:4321
```

## Build

```sh
npm run build        # outputs static site to dist/
npm run preview      # serves dist/ locally
```

## Deploy

The `dist/` folder is a plain static site. Sync it to the S3 bucket and
invalidate the CDN:

```sh
aws s3 sync dist/ s3://<bucket-name> --delete
aws cloudfront create-invalidation --distribution-id <id> --paths "/*"
```

URLs match the legacy site (`/index.html`, `/charmodels.html`,
`/assetmodels.html`, `/conceptart.html`, `/showreel.html`, `/about.html`) so
incoming links keep working.
