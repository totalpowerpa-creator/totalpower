# TotalPower Electrical Services

The company website uses Next.js for static generation. The pages render as HTML and can be deployed from this repository with Vercel's Next.js preset.

## Local development

Use Node.js 24.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Run `npm run build` to generate the static website in `out/`.

Edit migrated page content and metadata in the JSON files in `content/`, shared navigation in `app/layout.jsx`, and styles in `app/style.css`. Photos are stored in `public/photos/`. The contact page links to the business phone and email. The previous WordPress form and widgets require their own replacement integrations if added later.
