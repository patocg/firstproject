import { render, screen } from "@testing-library/react";
import { useSession } from "next-auth/react";
import Home, { getStaticProps } from "../../pages/index";
import { getGithubStats } from "../../lib/github";

jest.mock("next-auth/react", () => ({ useSession: jest.fn() }));
jest.mock("../../lib/github", () => ({ getGithubStats: jest.fn() }));

beforeEach(() =>
  useSession.mockReturnValue({ data: null, status: "unauthenticated" }),
);
afterEach(() => jest.clearAllMocks());

describe("getStaticProps", () => {
  it("passa os dados do GitHub e revalida a cada hora", async () => {
    getGithubStats.mockResolvedValue({ repos: 1 });
    const r = await getStaticProps();
    expect(r.props.github).toEqual({ repos: 1 });
    expect(r.revalidate).toBe(3600);
  });

  it("se a coleta lançar erro, a página sai mesmo assim com github null", async () => {
    getGithubStats.mockRejectedValue(new Error("boom"));
    const r = await getStaticProps();
    expect(r.props.github).toBeNull();
  });
});

describe("Home, paridade com o mockup aprovado (docs/mockups/home-aprovado-2026-12-08.html)", () => {
  it("tem as seções na ordem do mockup", () => {
    render(<Home github={null} />);
    const h2 = screen
      .getAllByRole("heading", { level: 2 })
      .map((h) => h.textContent);
    expect(h2).toEqual([
      "Experiência",
      "Projetos",
      "Jnths Tecnologia",
      "Stack",
      "No GitHub",
      "Álbum da família",
      "Vamos conversar?",
    ]);
  });

  it("tem header com botão do álbum e rodapé", () => {
    render(<Home github={null} />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toHaveTextContent(
      /jonathas cunha · jnths tecnologia/i,
    );
    expect(
      screen.getAllByRole("link", { name: /álbum da família|entrar no álbum/i })
        .length,
    ).toBe(2);
  });

  it("as âncoras da navegação existem na página", () => {
    const { container } = render(<Home github={null} />);
    ["experiencia", "projetos", "servicos", "contato"].forEach((id) =>
      expect(container.querySelector(`#${id}`)).not.toBeNull(),
    );
  });
});
