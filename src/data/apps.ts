import type { ImageMetadata } from 'astro';
import kyofiveIcon from '../assets/apps/kyofive-tools/icon.png';
import dockIcon from '../assets/apps/kyogo-dock/icon.png';
import kfOverview from '../assets/apps/kyofive-tools/overview.png';
import kfServers from '../assets/apps/kyofive-tools/servers.png';
import kfCaches from '../assets/apps/kyofive-tools/caches.png';
import kfSpeed from '../assets/apps/kyofive-tools/speed.png';
import kfDns from '../assets/apps/kyofive-tools/dns.png';
import kfStorage from '../assets/apps/kyofive-tools/storage.png';
import dockDashboard from '../assets/apps/kyogo-dock/dashboard.png';
import dockFxServers from '../assets/apps/kyogo-dock/fx-servers.png';
import dockSettings from '../assets/apps/kyogo-dock/settings.png';


/** How an App appears on the island map: KyoFive guides players in like a lighthouse, Kyogo Dock is the harbour. */
export type Landmark = 'lighthouse' | 'harbour' | 'house';

/**
 * The Apps the site shows, in this order. An App appears only when it is listed here:
 * the registry in kyg-hub supplies its version, release notes, status and Discord link,
 * and this file supplies everything a visitor reads about it.
 */
export interface App {
  /** Key of the App in kyg-hub's `data/app-registry.json`. */
  registryId: string;
  /** URL segment: `/apps/<slug>/` and `/docs/<slug>/`. */
  slug: string;
  name: string;
  /** Its building on the island map of the home page. */
  landmark: Landmark;
  icon: ImageMetadata;
  /** One line, shown on the App's berth on the home page. */
  tagline: string;
  pitch: string;
  highlights: { title: string; text: string }[];
  /** Screens to show; the first is the App's main picture. Leave `image` out until it exists. */
  screenshots: { title: string; caption: string; image?: ImageMetadata }[];
  guides: { label: string; slug: string }[];
  /** Used when the registry can't be read at build time. */
  fallback: { status: string; downloadUrl: string };
}

export const apps: App[] = [
  {
    registryId: 'kyofive_tools_v2',
    slug: 'kyofive-tools',
    name: 'KyoFive Tools',
    landmark: 'lighthouse',
    icon: kyofiveIcon,
    tagline: 'Join FiveM servers faster, and fix what stops you from playing.',
    pitch:
      'KyoFive Tools sits next to FiveM on your PC. Pick a server from the Kyogo list and press Play: KyoFive swaps in that server’s own cache, so switching servers doesn’t download everything again. When something goes wrong, it tells you what happened and how to fix it.',
    highlights: [
      {
        title: 'One cache per server',
        text: 'Each server keeps its own cache. Swap between servers in seconds, export a cache to share, or download a ready-made one for a faster first join.',
      },
      {
        title: 'Find the best connection',
        text: 'Check which address of a server gives you the lowest ping, spot a DNS block from your provider, and switch DNS in one click.',
      },
      {
        title: 'See what went wrong',
        text: 'After you play, Game Sessions shows how your PC, internet and the server did, with a plain explanation of any problem.',
      },
      {
        title: 'Keep the game healthy',
        text: 'Repair checks your page file, GPU and microphone settings, Storage Cleaner frees space, and Graphics Presets change your settings without starting the game.',
      },
    ],
    screenshots: [
      { title: 'System Overview', caption: 'Your PC and connection, drawn as your own island.', image: kfOverview },
      { title: 'Servers', caption: 'The Kyogo server list, with favorites, player peaks and ready-made caches.', image: kfServers },
      { title: 'Speed Test', caption: 'A voyage to the test server and back, with a verdict for FiveM.', image: kfSpeed },
      { title: 'Caches', caption: 'Every server’s cache and its size, with one-click swap.', image: kfCaches },
      { title: 'DNS Manager', caption: 'Each DNS is a lighthouse: the faster it answers, the closer it stands.', image: kfDns },
      { title: 'Storage Cleaner', caption: 'What you can clean washes up on the beach.', image: kfStorage },
    ],
    guides: [
      { label: 'Overview', slug: 'overview' },
      { label: 'Getting started', slug: 'getting-started' },
    ],
    fallback: {
      status: 'active',
      downloadUrl: 'https://discord.com/channels/1356249888802734132/1507068457676439622',
    },
  },
  {
    registryId: 'kyogo_dock',
    slug: 'kyogo-dock',
    name: 'Kyogo Dock',
    landmark: 'harbour',
    icon: dockIcon,
    tagline: 'Run web projects and your own FiveM servers from one folder.',
    pitch:
      'Kyogo Dock is a portable local server for Windows. Unzip one folder and run Apache with PHP, MariaDB and your FiveM or RedM servers from a single window. Every web project gets its own .test address, and every game server gets txAdmin, a database and one-click swapping.',
    highlights: [
      {
        title: 'Unzip and run',
        text: 'Everything lives in one folder, with nothing installed in Windows. Move the folder to another PC and it still works.',
      },
      {
        title: 'Web projects at .test',
        text: 'Put a folder in www and open it at its own address, such as shop.test. phpMyAdmin is ready at localhost.',
      },
      {
        title: 'FiveM and RedM servers',
        text: 'Create a server from a txAdmin template with its own database, or add a server folder you already have. Swap the running server in one click.',
      },
      {
        title: 'Pick your versions',
        text: 'Download other versions of PHP, MariaDB, FXServer, Node.js and Python from Settings, and switch between them.',
      },
    ],
    screenshots: [
      { title: 'Dashboard', caption: 'A berth for each service, with its versions and address.', image: dockDashboard },
      { title: 'FX Servers', caption: 'Your FiveM and RedM servers. txAdmin runs the active one.', image: dockFxServers },
      { title: 'Settings', caption: 'Start with Windows, restart a service that stops, and use the tools in any terminal.', image: dockSettings },
    ],
    guides: [
      { label: 'Overview', slug: 'overview' },
      { label: 'Getting started', slug: 'getting-started' },
      { label: 'Run a local FiveM server', slug: 'local-fivem-server' },
    ],
    fallback: { status: 'beta', downloadUrl: 'https://discord.gg/bfdmZCNmMp' },
  },
];
