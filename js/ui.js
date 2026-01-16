function renderProfile(card, user, analysis, score, persona) {
  card.innerHTML = `
    <h2>${user.login}</h2>
    <p>${user.bio || "No bio available"}</p>

    <div class="score">${score}/100</div>
    <div class="progress">
      <span style="width:${score}%"></span>
    </div>

    <span class="badge">${persona}</span>
    <span class="badge">Repos: ${analysis.repoCount}</span>
    <span class="badge">Stars: ${analysis.stars}</span>

    <h3>Top Repositories</h3>
    ${analysis.topRepos
      .map(r => `<p>${r.name} ⭐ ${r.stars}</p>`)
      .join("")}
  `;
}
