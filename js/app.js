const analyzeBtn = document.getElementById("analyzeBtn");
const status = document.getElementById("status");
const dashboard = document.getElementById("dashboard");
const insightPanel = document.getElementById("insightPanel");

analyzeBtn.onclick = async () => {
  try {
    status.textContent = "Analyzing GitHub profiles...";

    const u1 = document.getElementById("userOne").value.trim();
    const u2 = document.getElementById("userTwo").value.trim();

    const userA = await fetchUser(u1);
    const reposA = await fetchRepos(u1);
    const analysisA = analyzeRepos(reposA);

    const scoreA = calculateScore(
      analysisA.repoCount,
      analysisA.stars,
      userA.followers,
      Object.keys(analysisA.languages).length
    );

    const personaA = detectPersona(
      analysisA.repoCount,
      analysisA.stars,
      userA.followers
    );

    renderProfile(
      document.getElementById("profileOne"),
      userA,
      analysisA,
      scoreA,
      personaA
    );

    let insightText = improvementTips(
      analysisA.repoCount,
      analysisA.stars
    );

    if (u2) {
      const userB = await fetchUser(u2);
      const reposB = await fetchRepos(u2);
      const analysisB = analyzeRepos(reposB);

      const scoreB = calculateScore(
        analysisB.repoCount,
        analysisB.stars,
        userB.followers,
        Object.keys(analysisB.languages).length
      );

      renderProfile(
        document.getElementById("profileTwo"),
        userB,
        analysisB,
        scoreB,
        detectPersona(
          analysisB.repoCount,
          analysisB.stars,
          userB.followers
        )
      );

      insightText +=
        scoreA > scoreB
          ? ` ${userA.login} shows stronger GitHub activity overall.`
          : ` ${userB.login} appears more active on GitHub.`;
    }

    dashboard.classList.remove("hidden");
    insightPanel.textContent = insightText;
    insightPanel.classList.remove("hidden");
    status.textContent = "";

  } catch (e) {
    status.textContent = e.message;
  }
};
