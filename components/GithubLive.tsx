// Activité GitHub récente, lue côté serveur et remise à jour toutes les heures.
import {GITHUB_USER} from '@/data/content';

type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
};

const rel = new Intl.RelativeTimeFormat('fr', {numeric: 'auto'});
function ago(iso: string) {
  const s = (Date.parse(iso) - Date.now()) / 1000;
  const steps: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60],
  ];
  for (const [u, n] of steps) if (Math.abs(s) >= n) return rel.format(Math.round(s / n), u);
  return 'à l’instant';
}

async function getRepos(): Promise<Repo[] | null> {
  try {
    const headers: HeadersInit = {Accept: 'application/vnd.github+json', 'User-Agent': 'samybengriche-site'};
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const r = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=12`, {
      headers,
      next: {revalidate: 3600},
    });
    if (!r.ok) return null;
    const all = (await r.json()) as Repo[];
    return all.filter((x) => !x.fork).slice(0, 6);
  } catch {
    return null;
  }
}

export default async function GithubLive() {
  const repos = await getRepos();
  const checked = new Date().toLocaleString('fr-FR', {timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'long'});
  return (
    <div className="gh">
      <p className="gh-note">
        <span className="live-dot" aria-hidden="true" />
        Lu sur GitHub le {checked}, remis à jour toutes les heures
      </p>
      {repos ? (
        <ol className="gh-list">
          {repos.map((r) => (
            <li key={r.name}>
              <a href={r.homepage || r.html_url} target="_blank" rel="noreferrer">
                <span className="gh-name">{r.name}</span>
                {r.description && <span className="gh-desc">{r.description}</span>}
                <span className="gh-meta">
                  {r.language && <span className="gh-lang">{r.language}</span>}
                  <span>mis à jour {ago(r.pushed_at)}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      ) : (
        <p className="gh-fallback">
          GitHub ne répond pas pour l’instant. Les dépôts sont sur{' '}
          <a href={`https://github.com/${GITHUB_USER}`}>github.com/{GITHUB_USER}</a>.
        </p>
      )}
    </div>
  );
}
