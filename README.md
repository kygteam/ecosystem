# Kyogo Apps

The website for the apps of the Kyogo Development Team: <https://kygteam.github.io/ecosystem/>.

Words used here are defined in [GLOSSARY.md](GLOSSARY.md).

## Working on it

```sh
pnpm install
pnpm dev      # http://localhost:4321/ecosystem/
pnpm check    # type check
pnpm build    # static site in dist/
```

Every push to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`). In the repo's **Settings > Pages**, the source must be **GitHub Actions**.

## Where things live

- `src/data/apps.ts`: the Apps the site shows, with their pitch, highlights, screenshots, Guides and landmark on the island map (`lighthouse`, `harbour` or `house`; draw a new one in `src/components/IslandMap.astro`). An App appears only when it’s listed here. The home page showcases the App with the newest release.
- `src/data/site.ts`: the Discord invite, the community guides link and the registry URL.
- `src/content/docs/docs/<app>/`: the Guides, in Markdown. Add a new Guide to the sidebar in `astro.config.mjs` and to the App's `guides` in `apps.ts`.
- `src/assets/apps/<app>/`: App icons and screenshots.

## Versions and release notes

Each App's version, release notes, Beta flag and Discord link come from `apps.<id>` in kyg-hub's `data/app-registry.json`. They're read when the site is built and again in the visitor's browser, so a new `pnpm release` shows up without rebuilding this site. If the registry can't be read, the page keeps what it had at build time.

## Adding a screenshot

Put the image in `src/assets/apps/<app>/`, import it in `src/data/apps.ts` and set it as that screenshot's `image`:

```ts
import serversShot from '../assets/apps/kyofive-tools/servers.png';
// ...
{ title: 'Servers', caption: '...', image: serversShot },
```
