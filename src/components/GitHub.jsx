import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork, ExternalLink, ArrowUpRight, FolderGit2 } from "lucide-react";
import { profile } from "../data";

export default function GitHub() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [state, setState] = useState("idle");
  const username = profile.githubUsername;

  useEffect(() => {
    if (!username || username === "YOUR_GITHUB_USERNAME") return undefined;
    let active = true;
    setState("loading");

    Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`).then((res) => {
        if (!res.ok) throw new Error("GitHub user request failed");
        return res.json();
      }),
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`).then((res) => {
        if (!res.ok) throw new Error("GitHub repos request failed");
        return res.json();
      }),
    ])
      .then(([userData, repoList]) => {
        if (!active) return;
        setUser(userData);
        setRepos(Array.isArray(repoList) ? repoList : []);
        setState("success");
      })
      .catch(() => {
        if (active) setState("error");
      });

    return () => {
      active = false;
    };
  }, [username]);

  if (!username || username === "YOUR_GITHUB_USERNAME") {
    return (
      <div className="github-placeholder">
        <Github size={25} />
        <div>
          <strong>Connect your GitHub profile</strong>
          <p>Add your username to <code>.env</code> to show public repositories here.</p>
        </div>
      </div>
    );
  }

  const featuredRepo =
    repos.find((repo) => !repo.fork && repo.description) ||
    repos.find((repo) => !repo.fork) ||
    repos[0] ||
    null;

  const totalStars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
  const totalForks = repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0);
  const repoCount = user?.public_repos ?? repos.length;
  const cardHref = featuredRepo?.html_url || user?.html_url || profile.github;

  return (
    <motion.div
      className="github-showcase"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
    >
      <a
        className="github-glass-card"
        href={cardHref}
        target="_blank"
        rel="noreferrer"
        aria-label={featuredRepo ? `Open ${featuredRepo.name} repository on GitHub` : `Open ${username} GitHub profile`}
      >
        <div className="github-card-header">
          <div className="github-card-identity">
            <span className="github-icon-badge" aria-hidden="true">
              <Github size={20} />
            </span>
            <div className="github-identity-copy">
              <span className="github-username">{username}</span>
              <span className="github-sublabel">
                {state === "loading" && "Syncing GitHub activity…"}
                {state === "success" && featuredRepo && `Latest repository · ${featuredRepo.name}`}
                {state === "success" && !featuredRepo && (user?.bio || "Open-source profile & experiments")}
                {state === "error" && "GitHub Profile"}
                {state === "idle" && "GitHub Profile"}
              </span>
            </div>
          </div>

          <span className="github-card-external" aria-hidden="true">
            <ExternalLink size={17} />
          </span>
        </div>

        {state === "success" && featuredRepo && (
          <div className="github-card-body">
            <p className="github-repo-desc">
              {featuredRepo.description || "Exploring software architecture, clean code, and practical builds."}
            </p>
            {featuredRepo.language && <span className="github-lang-pill">{featuredRepo.language}</span>}
          </div>
        )}

        <div className="github-card-divider" aria-hidden="true" />

        <div className="github-card-footer">
          <div className="github-footer-brand">
            <Github size={15} />
            <span>
              {state === "success"
                ? `${repoCount} public ${repoCount === 1 ? "repository" : "repositories"}`
                : `github.com/${username}`}
            </span>
          </div>

          <div className="github-stats" aria-label="GitHub statistics">
            {state === "success" ? (
              <>
                <span title="Total stars across public repositories">
                  <Star size={14} /> {totalStars}
                </span>
                <span title="Total forks across public repositories">
                  <GitFork size={14} /> {totalForks}
                </span>
                {featuredRepo && (
                  <span className="github-stat-repo" title="Featured repository">
                    <FolderGit2 size={14} /> {featuredRepo.name}
                  </span>
                )}
              </>
            ) : state === "loading" ? (
              <span className="github-stat-muted">Fetching stats…</span>
            ) : (
              <span className="github-stat-muted">Open on GitHub</span>
            )}
          </div>
        </div>
      </a>

      <div className="github-profile-action">
        <a
          className="github-profile-link"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          <span>Visit my GitHub profile</span>
          <ArrowUpRight size={15} />
        </a>
      </div>
    </motion.div>
  );
}
