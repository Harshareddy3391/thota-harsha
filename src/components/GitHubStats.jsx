import React, { useEffect, useState } from 'react';

function GitHubStats() {
  const [stats, setStats] = useState({ followers: 0, public_repos: 0 });
  // Vite exposes env vars via import.meta.env and requires the VITE_ prefix
  const username = import.meta.env.VITE_GITHUB_USERNAME || 'github';

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then((response) => response.json())
      .then((data) => {
        if (!data.message) {
          setStats({ followers: data.followers, public_repos: data.public_repos });
        }
      })
      .catch(() => {});
  }, [username]);

  return (
    <section id="github-stats" className="section-section py-5 bg-soft">
      <div className="container">
        <div className="row g-4 justify-content-center text-center">
          <div className="col-md-4" data-aos="fade-up">
            <div className="github-card p-4 h-100">
              <h3>{stats.public_repos}</h3>
              <p>Public Repositories</p>
            </div>
          </div>
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="80">
            <div className="github-card p-4 h-100">
              <h3>{stats.followers}</h3>
              <p>GitHub Followers</p>
            </div>
          </div>
          <div className="col-md-4" data-aos="fade-up" data-aos-delay="160">
            <div className="github-card p-4 h-100">
              <h3>Active</h3>
              <p>Daily coding, issue tracking, and open source contributions.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GitHubStats;
