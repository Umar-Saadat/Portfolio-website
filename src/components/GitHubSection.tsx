import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Github, RefreshCw, Star } from 'lucide-react';
import { PROFILE_INFO } from '../config/profile';
import {
  extractRepoLanguages,
  formatShortDate,
  prepareGitHubRepos,
  type GitHubRepoItem,
  type RepoSortMode,
} from '../utils/portfolioLogic';

export function GitHubSection() {
  const [repos, setRepos] = useState<GitHubRepoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortMode, setSortMode] = useState<RepoSortMode>('updated');
  const [languageFilter, setLanguageFilter] = useState<string>('all');
  const prefersReduced = useReducedMotion();

  const fetchRepositories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `https://api.github.com/users/${PROFILE_INFO.githubUsername}/repos?sort=updated&per_page=15`,
        {
          headers: {
            Accept: 'application/vnd.github+json',
          },
        }
      );

      if (!response.ok) {
        if (response.status === 403) {
          throw new Error(
            'GitHub public API rate limit reached for this network. You can inspect repositories directly on GitHub.'
          );
        }
        throw new Error(
          `Unable to retrieve public repositories right now (HTTP ${response.status}).`
        );
      }

      const data = (await response.json()) as GitHubRepoItem[];
      setRepos(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not load public GitHub repositories.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchRepositories();
  }, [fetchRepositories]);

  const languages = extractRepoLanguages(repos);
  const displayedRepos = prepareGitHubRepos(
    repos,
    sortMode,
    languageFilter
  ).slice(0, 9);

  return (
    <section
      id="github"
      aria-labelledby="github-heading"
      className="relative scroll-mt-20 border-t border-white/[0.09] py-24 sm:scroll-mt-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-8 border-b border-white/[0.09] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#35D6C3]">
              05. Open Source &amp; Public Repositories
            </p>
            <h2
              id="github-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F5F7F5] sm:text-5xl"
            >
              Code, Experiments &amp; Open Source.
            </h2>
          </div>

          <a
            href={PROFILE_INFO.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 border border-white/[0.15] bg-[#101619] px-5 py-2.5 text-sm font-semibold text-[#F5F7F5] transition-colors hover:border-[#B6FF4A] hover:text-[#B6FF4A] whitespace-nowrap self-start lg:self-auto"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            View GitHub Profile
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Controls (shown once real repos load) */}
        {!loading && !error && repos.length > 0 && (
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-1.5 border border-white/[0.09] bg-[#101619] p-1">
              <button
                type="button"
                onClick={() => setLanguageFilter('all')}
                className={`min-h-[34px] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  languageFilter === 'all'
                    ? 'bg-[#B6FF4A] text-[#080B0D]'
                    : 'text-[#929C9A] hover:text-[#F5F7F5]'
                }`}
              >
                All Languages
              </button>
              {languages.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguageFilter(lang)}
                  className={`min-h-[34px] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    languageFilter === lang
                      ? 'bg-[#B6FF4A] text-[#080B0D]'
                      : 'text-[#929C9A] hover:text-[#F5F7F5]'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 border border-white/[0.09] bg-[#101619] p-1 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setSortMode('updated')}
                className={`min-h-[34px] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  sortMode === 'updated'
                    ? 'bg-[#121A1D] text-[#35D6C3]'
                    : 'text-[#929C9A] hover:text-[#F5F7F5]'
                }`}
              >
                Recently Updated
              </button>
              <button
                type="button"
                onClick={() => setSortMode('stars')}
                className={`min-h-[34px] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  sortMode === 'stars'
                    ? 'bg-[#121A1D] text-[#35D6C3]'
                    : 'text-[#929C9A] hover:text-[#F5F7F5]'
                }`}
              >
                Most Starred
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div
            aria-live="polite"
            aria-busy="true"
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-48 animate-pulse border border-white/[0.08] bg-[#121A1D]/60 p-6"
              >
                <div className="h-4 w-2/3 bg-white/10" />
                <div className="mt-4 h-3 w-full bg-white/[0.06]" />
                <div className="mt-2 h-3 w-4/5 bg-white/[0.06]" />
                <div className="mt-10 h-3 w-1/2 bg-white/[0.05]" />
              </div>
            ))}
          </div>
        )}

        {/* Honest Error State */}
        {!loading && error && (
          <div
            role="alert"
            className="border border-white/[0.12] bg-[#121A1D] p-8"
          >
            <p className="font-display text-lg font-semibold text-[#F5F7F5]">
              Live GitHub Sync Unavailable
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#929C9A]">
              {error}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => void fetchRepositories()}
                className="inline-flex min-h-[42px] items-center gap-2 border border-white/[0.15] bg-[#101619] px-4 py-2 text-xs font-semibold text-[#F5F7F5] transition-colors hover:border-[#B6FF4A] hover:text-[#B6FF4A] cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry Fetch
              </button>
              <a
                href={PROFILE_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 bg-[#B6FF4A] px-5 py-2 text-xs font-semibold text-[#080B0D] transition-colors hover:bg-[#c8ff75]"
              >
                Open GitHub Directly
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* Live Repository Cards */}
        {!loading && !error && displayedRepos.length > 0 && (
          <div
            data-testid="github-repos-grid"
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {displayedRepos.map((repo, idx) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.38,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between border border-white/[0.09] bg-[#121A1D] p-6 transition-colors duration-200 hover:border-[#35D6C3]/55"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-[#F5F7F5] transition-colors group-hover:text-[#B6FF4A] break-words">
                      {repo.name}
                    </h3>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-[#929C9A] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B6FF4A]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#929C9A]">
                    {repo.description?.trim()
                      ? repo.description
                      : 'Public source repository available to inspect on GitHub.'}
                  </p>
                </div>

                {/* Clean unboxed repository metadata */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-4 font-mono text-xs text-[#929C9A]">
                  <span className="flex items-center gap-3">
                    <span className="text-[#35D6C3]">
                      {repo.language ?? 'Code'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums text-[#F5F7F5]">
                      <Star className="h-3 w-3 text-[#B6FF4A]" aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                  </span>
                  <span className="tabular-nums">
                    Updated {formatShortDate(repo.pushed_at || repo.updated_at)}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {!loading && !error && displayedRepos.length === 0 && (
          <div className="border border-white/[0.09] bg-[#121A1D] p-8 text-sm text-[#929C9A]">
            No public repositories matched the selected language filter.
          </div>
        )}
      </div>
    </section>
  );
}
