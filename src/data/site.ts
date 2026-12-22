/** Settings shared by every page. Change a link here and it changes everywhere. */
export const site = {
  name: 'Kyogo Apps',
  /** The one invite to the Kyogo Island Discord, for people who are not members yet. */
  discordInvite: 'https://discord.gg/bfdmZCNmMp',
  /** Community pages (rules, roles, about) stay on GitBook. */
  communityUrl: 'https://docs.kyogo.space/',
  /** Read by the browser on every visit, so a release shows up without rebuilding the site. */
  registryUrl: 'https://raw.githubusercontent.com/kygteam/kyg-hub/main/data/app-registry.json',
};

/** Prefix a path with the site's base (`/ecosystem/`). */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
