import { getGithubStats } from "../../lib/github";

const userOk = { public_repos: 3, total_private_repos: 35, followers: 12 };
const reposOk = [
  { language: "Python", fork: false },
  { language: "Python", fork: false },
  { language: "JavaScript", fork: false },
  { language: "Shell", fork: true },
  { language: "Shell", fork: true },
  { language: "Shell", fork: true },
  { language: null, fork: false },
];
const weeks = Array.from({ length: 53 }, (_, w) => ({
  contributionDays: Array.from({ length: 7 }, (_, d) => ({
    contributionCount: (w + d) % 4,
  })),
}));
const graphOk = {
  data: {
    user: {
      contributionsCollection: {
        contributionCalendar: { totalContributions: 1234, weeks },
      },
    },
  },
};

function resp(body, ok = true, status = 200) {
  return Promise.resolve({ ok, status, json: () => Promise.resolve(body) });
}

function fakeFetch(overrides = {}) {
  return jest.fn((url) => {
    if (url.endsWith("/graphql")) return overrides.graphql ?? resp(graphOk);
    if (url.includes("/repos")) return overrides.repos ?? resp(reposOk);
    return overrides.user ?? resp(userOk);
  });
}

describe("getGithubStats", () => {
  it("monta repositórios, seguidores e linguagens sem contar forks", async () => {
    const stats = await getGithubStats({ fetchImpl: fakeFetch() });
    expect(stats.repos).toBe(3);
    expect(stats.reposIncludePrivate).toBe(false);
    expect(stats.followers).toBe(12);
    expect(stats.languages).toEqual(["Python", "JavaScript"]);
    expect(stats.profileUrl).toBe("https://github.com/patocg");
  });

  it("com token, busca as contribuições e devolve as últimas 26 semanas", async () => {
    const f = fakeFetch();
    const stats = await getGithubStats({ token: "t", fetchImpl: f });
    expect(stats.contributions.total).toBe(1234);
    expect(stats.contributions.weeks).toHaveLength(26);
    expect(stats.contributions.weeks[0]).toHaveLength(7);
    const graphCall = f.mock.calls.find(([u]) => u.endsWith("/graphql"));
    expect(graphCall[1].headers.Authorization).toBe("bearer t");
  });

  it("sem token, não chama o GraphQL e devolve contribuições nulas", async () => {
    const f = fakeFetch();
    const stats = await getGithubStats({ fetchImpl: f });
    expect(f.mock.calls.some(([u]) => u.endsWith("/graphql"))).toBe(false);
    expect(stats.contributions).toBeNull();
  });

  it("GraphQL com erro não derruba o resto", async () => {
    const stats = await getGithubStats({
      token: "t",
      fetchImpl: fakeFetch({
        graphql: resp({ errors: [{ message: "Bad credentials" }] }, false, 401),
      }),
    });
    expect(stats.contributions).toBeNull();
    expect(stats.repos).toBe(38);
  });

  it("API fora do ar (rejeição de rede) devolve null sem lançar erro", async () => {
    const down = jest.fn(() => Promise.reject(new Error("ECONNRESET")));
    await expect(
      getGithubStats({ token: "t", fetchImpl: down }),
    ).resolves.toBeNull();
  });

  it("limite de requisições (403) no perfil mantém o que veio dos repositórios", async () => {
    const stats = await getGithubStats({
      fetchImpl: fakeFetch({ user: resp({}, false, 403) }),
    });
    expect(stats.repos).toBeNull();
    expect(stats.languages).toEqual(["Python", "JavaScript"]);
  });

  it("com token, usa os endpoints autenticados e soma os repositórios privados", async () => {
    const f = fakeFetch();
    const stats = await getGithubStats({ token: "t", fetchImpl: f });
    expect(stats.repos).toBe(38);
    expect(stats.reposIncludePrivate).toBe(true);
    const urls = f.mock.calls.map(([u]) => u);
    expect(urls).toContain("https://api.github.com/user");
    expect(
      urls.some((u) => u.startsWith("https://api.github.com/user/repos")),
    ).toBe(true);
    f.mock.calls
      .filter(([u]) => !u.endsWith("/graphql"))
      .forEach(([, opts]) =>
        expect(opts.headers.Authorization).toBe("bearer t"),
      );
  });

  it("sem token, não manda cabeçalho de autorização", async () => {
    const f = fakeFetch();
    await getGithubStats({ fetchImpl: f });
    f.mock.calls.forEach(([, opts]) =>
      expect(opts.headers.Authorization).toBeUndefined(),
    );
  });
});
