// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://kygteam.github.io',
  base: '/ecosystem',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Kyogo Docs',
      description: 'Guides for the apps of the Kyogo Development Team.',
      favicon: '/favicon.png',
      customCss: [
        '@fontsource/fredoka/600',
        '@fontsource/atkinson-hyperlegible/400.css',
        '@fontsource/atkinson-hyperlegible/700.css',
        './src/styles/starlight.css',
      ],
      social: [
        { icon: 'discord', label: 'Kyogo Island on Discord', href: 'https://discord.gg/bfdmZCNmMp' },
      ],
      sidebar: [
        { label: 'Back to the apps', link: '/' },
        {
          label: 'KyoFive Tools',
          items: [
            { label: 'Overview', slug: 'docs/kyofive-tools/overview' },
            { label: 'Getting started', slug: 'docs/kyofive-tools/getting-started' },
          ],
        },
        {
          label: 'Kyogo Dock',
          items: [
            { label: 'Overview', slug: 'docs/kyogo-dock/overview' },
            { label: 'Getting started', slug: 'docs/kyogo-dock/getting-started' },
            { label: 'Run a local FiveM server', slug: 'docs/kyogo-dock/local-fivem-server' },
          ],
        },
        { label: 'Community guides', link: 'https://docs.kyogo.space/', attrs: { target: '_blank' } },
      ],
    }),
  ],
});
