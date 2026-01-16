function calculateScore(repos, stars, followers, langCount) {
  return Math.min(
    100,
    repos * 1.5 + stars * 0.1 + followers * 0.5 + langCount * 5
  ).toFixed(0);
}

function detectPersona(repos, stars, followers) {
  if (stars > 500 && followers > 200) return "Open Source Contributor 🚀";
  if (repos > 30) return "Solo Project Builder 🛠️";
  if (followers > 100) return "Community Influencer 🌍";
  return "Early-Stage Developer 🌱";
}

function improvementTips(repos, stars) {
  if (repos < 10) return "Build more projects to improve visibility.";
  if (stars < 50) return "Focus on documentation and README quality.";
  return "Great consistency across repositories.";
}
