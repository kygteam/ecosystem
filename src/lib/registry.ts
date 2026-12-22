/** The parts of kyg-hub's `data/app-registry.json` the site reads. */
export interface Release {
  version: string;
  pub_date: string;
  notes: string;
}

export interface RegistryApp {
  metadata: { display_name: string; status: string };
  latest_release: Release;
  releases?: Release[];
  distribution: { download_url: string };
}

export interface Registry {
  apps: Record<string, RegistryApp>;
}

/** Read the registry, or return null when it can't be read. Never throws. */
export async function fetchRegistry(url: string, timeoutMs = 8000): Promise<Registry | null> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs), cache: 'no-cache' });
    if (!res.ok) return null;
    const data = (await res.json()) as Registry;
    return data && typeof data.apps === 'object' ? data : null;
  } catch {
    return null;
  }
}

/**
 * Release notes are plain text: an optional opening line, then one point per line
 * starting with "•" or "-". Returns the opening text and the points.
 */
export function parseNotes(notes: string): { intro: string[]; points: string[] } {
  const intro: string[] = [];
  const points: string[] = [];
  for (const raw of notes.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const point = line.match(/^[•\-*]\s*(.+)$/);
    if (point) points.push(point[1]);
    else intro.push(line);
  }
  return { intro, points };
}

/** Releases newest first, without the latest one. */
export function olderReleases(app: RegistryApp): Release[] {
  const latest = app.latest_release?.version;
  return (app.releases ?? []).filter((r) => r.version !== latest);
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

let buildCopy: Promise<Registry | null> | undefined;

/** The registry as it was when the site was built: read once per build, shared by every page. */
export function registryAtBuild(url: string): Promise<Registry | null> {
  buildCopy ??= fetchRegistry(url, 15000);
  return buildCopy;
}
