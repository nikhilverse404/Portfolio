import { useEffect, useState } from "react";
import { Github, Star, GitFork, ExternalLink } from "lucide-react";
import { profile } from "../data";

export default function GitHub() {
  const [repos, setRepos] = useState([]);
  const [state, setState] = useState("idle");
  const username = profile.githubUsername;

  useEffect(() => {
    if (!username || username === "YOUR_GITHUB_USERNAME") return;
    let active = true;
    setState("loading");
    fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=4`)
      .then((response) => {
        if (!response.ok) throw new Error("GitHub request failed");
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setRepos(data);
        setState("success");
      })
      .catch(() => active && setState("error"));
    return () => { active = false; };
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

  return (
    <div className="github-grid">
      {state === "loading" && <p className="muted">Loading public repositories…</p>}
      {state === "error" && <p className="muted">Could not load repositories right now. Your GitHub profile link is still available.</p>}
      {state === "success" && repos.map((repo) => (
        <a className="repo-card" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.id}>
          <div className="repo-title"><Github size={17} /><strong>{repo.name}</strong><ExternalLink size={14} /></div>
          <p>{repo.description || "No description added yet."}</p>
          <div className="repo-meta">
            {repo.language && <span>{repo.language}</span>}
            <span><Star size={13} /> {repo.stargazers_count}</span>
            <span><GitFork size={13} /> {repo.forks_count}</span>
          </div>
        </a>
      ))}
    </div>
  );
}
