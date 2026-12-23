# dennisdt.com

Personal site of Dennis Tran. Static, built with [Astro](https://astro.build).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm test         # checks the build: links, canonicals, structured data, sitemap
```

- `src/data`: projects, skills and career. Edit these to change the content.
- `src/scripts/flow.ts`: the live water behind each page title (WebGL2, no dependencies).
- `src/components/drawings`: project illustrations, drawn at build time.
- `src/styles/global.css`: colors for both lamp settings.

Pushing to `main` deploys to GitHub Pages.
