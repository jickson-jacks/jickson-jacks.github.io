export async function fetchGitHub(profileUrl, fallback = {}) {
  const user = (profileUrl || '').replace(/\/$/, '').split('/').pop()
  if (!user) return { ...fallback, live: false }
  try {
    const [u, r] = await Promise.all([
      fetch(`https://api.github.com/users/${user}`).then((x) => { if (!x.ok) throw 0; return x.json() }),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100`).then((x) => (x.ok ? x.json() : [])),
    ])
    return { repos: u.public_repos, followers: u.followers, following: u.following,
      stars: r.reduce((s, x) => s + x.stargazers_count, 0),
      langs: Object.entries(r.reduce((m, x) => (x.language ? ((m[x.language] = (m[x.language] || 0) + 1), m) : m), {})).sort((a, b) => b[1] - a[1]).slice(0, 4),
      live: true, user }
  } catch { return { ...fallback, live: false } }
}
