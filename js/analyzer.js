function analyzeRepos(repos) {
  let stars = 0;
  let languages = {};
  let topRepos = [];

  repos.forEach(repo => {
    stars += repo.stargazers_count;

    if (repo.language) {
      languages[repo.language] = (languages[repo.language] || 0) + 1;
    }

    topRepos.push({
      name: repo.name,
      stars: repo.stargazers_count
    });
  });

  topRepos.sort((a, b) => b.stars - a.stars);

  return {
    repoCount: repos.length,
    stars,
    languages,
    topRepos: topRepos.slice(0, 5)
  };
}
