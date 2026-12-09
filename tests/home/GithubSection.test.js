import { render, screen } from "@testing-library/react";
import GithubSection from "../../components/sections/GithubSection";

const weeks = Array.from({ length: 26 }, () => [0, 1, 2, 3, 4, 5, 6]);
const full = {
  profileUrl: "https://github.com/patocg",
  repos: 38,
  reposIncludePrivate: true,
  followers: 12,
  languages: ["Python", "JavaScript"],
  contributions: { total: 1234, weeks },
};

describe("GithubSection", () => {
  it("com dados completos mostra os quatro cards e o mapa de contribuições", () => {
    const { container } = render(<GithubSection stats={full} />);
    expect(
      screen.getByRole("heading", { name: "No GitHub" }),
    ).toBeInTheDocument();
    expect(screen.getByText("1.234")).toBeInTheDocument();
    expect(screen.getByText("contribuições no último ano")).toBeInTheDocument();
    expect(screen.getByText("38")).toBeInTheDocument();
    expect(screen.getByText("repositórios")).toBeInTheDocument();
    expect(screen.getByText("Python")).toBeInTheDocument();
    expect(screen.getByText("JavaScript")).toBeInTheDocument();
    expect(container.querySelectorAll(".heat i")).toHaveLength(26 * 7);
  });

  it("sem contribuições, esconde o mapa e o card de contribuições", () => {
    const { container } = render(
      <GithubSection stats={{ ...full, contributions: null }} />,
    );
    expect(screen.queryByText("contribuições no último ano")).toBeNull();
    expect(container.querySelector(".heat")).toBeNull();
    expect(screen.getByText("38")).toBeInTheDocument();
  });

  it("sem dados nenhum, mostra só o link para o perfil", () => {
    render(<GithubSection stats={null} />);
    expect(
      screen.getByRole("link", { name: /ver perfil no github/i }),
    ).toHaveAttribute("href", "https://github.com/patocg");
  });

  it("com uma linguagem só, não inventa a segunda", () => {
    render(<GithubSection stats={{ ...full, languages: ["Python"] }} />);
    expect(screen.queryByText("segunda linguagem")).toBeNull();
  });

  it("sem token, deixa claro que a contagem é só de repositórios públicos", () => {
    render(
      <GithubSection
        stats={{ ...full, reposIncludePrivate: false, repos: 3 }}
      />,
    );
    expect(screen.getByText("repositórios públicos")).toBeInTheDocument();
  });
});
