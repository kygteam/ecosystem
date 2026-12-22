/**
 * Refreshes release details from the registry on every visit, so a new release
 * shows without rebuilding the site. The page already carries the values read
 * at build time; if the registry can't be read, those stay.
 *
 * Marked elements:
 *   [data-live="version|date|status|download|notes|history"][data-app="<registry id>"]
 */
import { site } from '../data/site';
import { fetchRegistry, formatDate, olderReleases, parseNotes, type Release } from '../lib/registry';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

/** Same markup as ReleaseNotes.astro. */
function renderNotes(release: Release): DocumentFragment {
  const frag = document.createDocumentFragment();
  const { intro, points } = parseNotes(release.notes);
  for (const line of intro) frag.append(el('p', line));
  if (points.length) {
    const ul = el('ul');
    for (const p of points) ul.append(el('li', p));
    frag.append(ul);
  }
  return frag;
}

/** Same markup as ReleaseHistory.astro. */
function renderHistory(releases: Release[]): DocumentFragment {
  const frag = document.createDocumentFragment();
  for (const r of releases) {
    const details = el('details');
    const summary = el('summary');
    summary.append(el('span', `Version ${r.version}`));
    const date = formatDate(r.pub_date);
    if (date) summary.append(el('span', date));
    details.append(summary, renderNotes(r));
    frag.append(details);
  }
  return frag;
}

async function refresh() {
  const nodes = document.querySelectorAll<HTMLElement>('[data-live][data-app]');
  if (!nodes.length) return;
  const registry = await fetchRegistry(site.registryUrl);
  if (!registry) return;

  for (const node of nodes) {
    const app = registry.apps[node.dataset.app ?? ''];
    if (!app?.latest_release) continue;
    const latest = app.latest_release;
    switch (node.dataset.live) {
      case 'version':
        node.textContent = latest.version;
        break;
      case 'date':
        node.textContent = formatDate(latest.pub_date);
        break;
      case 'status':
        node.hidden = app.metadata?.status !== 'beta';
        break;
      case 'download':
        if (app.distribution?.download_url && node instanceof HTMLAnchorElement) {
          node.href = app.distribution.download_url;
        }
        break;
      case 'notes':
        node.replaceChildren(renderNotes(latest));
        break;
      case 'history': {
        const older = olderReleases(app);
        node.replaceChildren(renderHistory(older));
        node.closest<HTMLElement>('[data-history-section]')?.toggleAttribute('hidden', older.length === 0);
        break;
      }
    }
  }
}

refresh();
