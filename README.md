# dennisdt.com

Personal site of Dennis Tran: AI agents, consulting and software. Static, built with [Astro](https://astro.build).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm test         # checks the build: links, canonicals, structured data, sitemap
```

- `src/data`: the agents and their hours, products, services, prices, quotes and the sample call. Edit these to change the content.
- `src/scripts/swarm.ts`: the 226,481 grains (WebGL2, no dependencies). Any element with `data-scene` is a stage. CSS decides where it sits; the shader decides what the grains draw there.
- `src/styles/global.css`: colors for the three tones. A section picks one with `data-tone`.
- `src/assets/still`: pictures of every scene, for browsers that can't run the shader.
- `src/assets/fonts`: subsets of Mona Sans and Hubot Sans by GitHub, under the SIL Open Font License included there.

When Telvana's call count changes, update `GRAINS` in `swarm.ts` and the number on the home page.

Pushing to `main` deploys to GitHub Pages.
