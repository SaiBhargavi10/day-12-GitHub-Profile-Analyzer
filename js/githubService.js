const API = "https://api.github.com/users";

async function fetchUser(username) {
  const res = await fetch(`${API}/${username}`);
  if (!res.ok) throw new Error("GitHub user not found");
  return res.json();
}

async function fetchRepos(username) {
  const res = await fetch(`${API}/${username}/repos?per_page=100`);
  if (!res.ok) throw new Error("Unable to fetch repositories");
  return res.json();
}
