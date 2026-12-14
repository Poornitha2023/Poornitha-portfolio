import { useEffect, useState } from 'react';
import { ExternalLink, GitFork, Github, Star, Users } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
}

const FEATURED_FALLBACK_REPOS = [
  {
    name: 'SS-SPARK',
    url: 'https://github.com/Sai-Reddy-026/SS-SPARK',
    description: 'Collaborative engineering repository featured in portfolio.',
    tag: 'Collaborative Repo',
  },
  {
    name: 'Poornitha2023 GitHub Profile',
    url: PERSONAL_INFO.githubUrl,
    description:
      'Browse repositories, full-stack web builds, Java applications, and machine learning experiments.',
    tag: 'Profile Hub',
  },
];

export function GitHubActivitySection() {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [chartFailed, setChartFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function fetchGitHub() {
      try {
        const [uRes, rRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PERSONAL_INFO.githubUsername}`, {
            signal: controller.signal,
          }),
          fetch(
            `https://api.github.com/users/${PERSONAL_INFO.githubUsername}/repos?sort=updated&per_page=4`,
            { signal: controller.signal }
          ),
        ]);

        if (!active) return;

        if (uRes.ok) {
          const uData = (await uRes.json()) as GitHubUser;
          setUser(uData);
        }
        if (rRes.ok) {
          const rData = (await rRes.json()) as GitHubRepo[];
          if (Array.isArray(rData)) {
            setRepos(rData);
          }
        }
      } catch {
        // Offline or rate-limited: fallback state displays cleanly without fabricated numbers
      }
    }

    fetchGitHub();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return (
    <section id="github" className="relative py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.25em] text-orange-400">
              <Github className="h-4 w-4" />
              <span>OPEN SOURCE &amp; CODE ACTIVITY</span>
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              GitHub Activity
            </h2>
          </div>

          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-blue-400/50 hover:bg-blue-600/20"
          >
            <Github className="h-4 w-4 text-blue-400" />
            <span>github.com/{PERSONAL_INFO.githubUsername}</span>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
          </a>
        </div>

        {/* Profile Stats + Contribution Graph */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Stats Card */}
          <div className="glass-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-4">
            <div className="flex items-center gap-4">
              {user?.avatar_url ? (
                <img
                  src={user.avatar_url}
                  alt={`${PERSONAL_INFO.githubUsername} GitHub avatar`}
                  className="h-14 w-14 rounded-2xl border border-white/15 object-cover"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/15">
                  <Github className="h-7 w-7 text-blue-400" />
                </div>
              )}
              <div>
                <h3 className="text-lg font-bold text-white">@{PERSONAL_INFO.githubUsername}</h3>
                <p className="text-xs text-slate-400">{PERSONAL_INFO.fullName}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <p className="font-display text-2xl text-white">
                  {user ? user.public_repos : '—'}
                </p>
                <p className="font-mono-code text-[10px] uppercase text-slate-400">Repos</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <p className="font-display text-2xl text-white">
                  {user ? user.followers : '—'}
                </p>
                <p className="font-mono-code text-[10px] uppercase text-slate-400">Followers</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <p className="font-display text-2xl text-white">
                  {user ? user.following : '—'}
                </p>
                <p className="font-mono-code text-[10px] uppercase text-slate-400">Following</p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-blue-400" />
                <span>{user ? 'Live GitHub API synced' : 'Direct GitHub link ready'}</span>
              </span>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-400 hover:text-blue-300"
              >
                Open Profile →
              </a>
            </div>
          </div>

          {/* Contribution Graph */}
          <div className="glass-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-8">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-white">Contribution Graph</h3>
              <span className="font-mono-code text-[11px] text-slate-400">
                @{PERSONAL_INFO.githubUsername}
              </span>
            </div>

            <div className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#080c15] p-4">
              {!chartFailed ? (
                <img
                  src={`https://ghchart.rshah.org/3b82f6/${PERSONAL_INFO.githubUsername}`}
                  alt={`${PERSONAL_INFO.githubUsername} GitHub contribution graph`}
                  loading="lazy"
                  onError={() => setChartFailed(true)}
                  className="mx-auto min-w-[600px] brightness-110"
                />
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <Github className="h-8 w-8 text-slate-500" />
                  <p className="mt-2 text-sm text-slate-300">
                    Contribution chart could not be loaded in this network environment.
                  </p>
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:underline"
                  >
                    <span>View full contribution activity on GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Featured Repositories */}
        <div className="mt-8">
          <h3 className="mb-4 text-lg font-bold text-white">Featured Repositories</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Always include SS-SPARK explicitly */}
            <a
              href="https://github.com/Sai-Reddy-026/SS-SPARK"
              target="_blank"
              rel="noopener noreferrer"
              className="group glass-card flex flex-col justify-between rounded-2xl p-5 transition hover:border-orange-500/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded bg-orange-500/15 px-2 py-0.5 font-mono-code text-[10px] font-semibold text-orange-300">
                    FEATURED COLLAB
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-white" />
                </div>
                <h4 className="mt-3 text-base font-bold text-white group-hover:text-orange-200">
                  Sai-Reddy-026 / SS-SPARK
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Featured collaborative project repository on GitHub.
                </p>
              </div>
              <span className="mt-4 font-mono-code text-[11px] text-orange-400">
                Inspect Repository →
              </span>
            </a>

            {repos.length > 0
              ? repos.slice(0, 2).map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group glass-card flex flex-col justify-between rounded-2xl p-5 transition hover:border-blue-500/45"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded bg-blue-500/15 px-2 py-0.5 font-mono-code text-[10px] text-blue-300">
                          {repo.language || 'Repository'}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-white" />
                      </div>
                      <h4 className="mt-3 text-base font-bold text-white group-hover:text-blue-200">
                        {repo.name}
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-xs text-slate-300">
                        {repo.description || 'Public GitHub repository by Yanamala Poornitha.'}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-4 font-mono-code text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-orange-400" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3.5 w-3.5 text-blue-400" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </a>
                ))
              : FEATURED_FALLBACK_REPOS.slice(1).map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group glass-card flex flex-col justify-between rounded-2xl p-5 transition hover:border-blue-500/45"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded bg-blue-500/15 px-2 py-0.5 font-mono-code text-[10px] text-blue-300">
                          {item.tag}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-white" />
                      </div>
                      <h4 className="mt-3 text-base font-bold text-white group-hover:text-blue-200">
                        {item.name}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                    <span className="mt-4 font-mono-code text-[11px] text-blue-400">
                      Explore on GitHub →
                    </span>
                  </a>
                ))}
          </div>
        </div>
      </div>
    </section>
  );
}
