// Coleta os números públicos do GitHub para a seção "No GitHub" da home.
// Roda no servidor (getStaticProps). Nunca lança erro: o que falhar volta como null.
// GITHUB_TOKEN (opcional, sem escopo) libera o mapa de contribuições via GraphQL.

import { GITHUB_USER } from "../data/portfolio";

const API = "https://api.github.com";
const TIMEOUT_MS = 5000;
const WEEKS = 26;

async function getJson(fetchImpl, url, options = {}) {
  const controller =
    typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller
    ? setTimeout(() => controller.abort(), TIMEOUT_MS)
    : null;
  try {
    const res = await fetchImpl(url, {
      ...options,
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "jnths.com.br",
        ...(options.headers || {}),
      },
      signal: controller ? controller.signal : undefined,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function topLanguages(repos) {
  if (!Array.isArray(repos)) return null;
  const count = {};
  repos.forEach((r) => {
    if (r && !r.fork && r.language)
      count[r.language] = (count[r.language] || 0) + 1;
  });
  return Object.entries(count)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([lang]) => lang);
}

async function getContributions(fetchImpl, user, token) {
  if (!token) return null;
  const query = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{contributionCount}}}}}}`;
  const body = await getJson(fetchImpl, `${API}/graphql`, {
    method: "POST",
    headers: {
      Authorization: `bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: user } }),
  });
  const cal = body?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal || !Array.isArray(cal.weeks)) return null;
  const weeks = cal.weeks
    .slice(-WEEKS)
    .map((w) =>
      (w.contributionDays || []).map((d) => d.contributionCount || 0),
    );
  return { total: cal.totalContributions || 0, weeks };
}

export async function getGithubStats({
  user = GITHUB_USER,
  token,
  fetchImpl = globalThis.fetch,
} = {}) {
  // Com token: endpoints autenticados (limite de 5000/h e repositórios privados entram na contagem).
  // Sem token: só dados públicos, sujeitos ao limite de 60/h por IP.
  const auth = token ? { headers: { Authorization: `bearer ${token}` } } : {};
  const profileUrl = token ? `${API}/user` : `${API}/users/${user}`;
  const reposUrl = token
    ? `${API}/user/repos?per_page=100&affiliation=owner&sort=pushed`
    : `${API}/users/${user}/repos?per_page=100&type=owner&sort=pushed`;
  try {
    const [profile, repos, contributions] = await Promise.all([
      getJson(fetchImpl, profileUrl, auth),
      getJson(fetchImpl, reposUrl, auth),
      getContributions(fetchImpl, user, token),
    ]);
    const languages = topLanguages(repos);
    if (!profile && !languages && !contributions) return null;
    const publicRepos = profile?.public_repos ?? null;
    const privateRepos = token ? (profile?.total_private_repos ?? 0) : 0;
    return {
      profileUrl: `https://github.com/${user}`,
      repos: publicRepos == null ? null : publicRepos + privateRepos,
      reposIncludePrivate: Boolean(token && profile),
      followers: profile?.followers ?? null,
      languages: languages || [],
      contributions,
    };
  } catch {
    return null;
  }
}
