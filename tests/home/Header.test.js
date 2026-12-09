import { render, screen } from "@testing-library/react";
import { useSession } from "next-auth/react";
import Header from "../../components/common/Header";

jest.mock("next-auth/react", () => ({ useSession: jest.fn() }));

describe("Header", () => {
  afterEach(() => jest.clearAllMocks());

  it("mostra o logo e a navegação para as seções da home", () => {
    useSession.mockReturnValue({ data: null, status: "unauthenticated" });
    render(<Header />);

    expect(screen.getByText("jnths")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Experiência" })).toHaveAttribute(
      "href",
      "/#experiencia",
    );
    expect(screen.getByRole("link", { name: "Projetos" })).toHaveAttribute(
      "href",
      "/#projetos",
    );
    expect(screen.getByRole("link", { name: "Serviços" })).toHaveAttribute(
      "href",
      "/#servicos",
    );
    expect(screen.getByRole("link", { name: "Contato" })).toHaveAttribute(
      "href",
      "/#contato",
    );
  });

  it("sem sessão, o botão do álbum leva para a tela de entrada", () => {
    useSession.mockReturnValue({ data: null, status: "unauthenticated" });
    render(<Header />);

    expect(
      screen.getByRole("link", { name: /álbum da família/i }),
    ).toHaveAttribute("href", "/auth/signin");
  });

  it("com sessão, o botão do álbum vai direto para /album", () => {
    useSession.mockReturnValue({
      data: { user: { email: "x@test.com" } },
      status: "authenticated",
    });
    render(<Header />);

    expect(
      screen.getByRole("link", { name: /álbum da família/i }),
    ).toHaveAttribute("href", "/album");
  });

  it("enquanto a sessão carrega, o botão aponta para a tela de entrada", () => {
    useSession.mockReturnValue({ data: undefined, status: "loading" });
    render(<Header />);

    expect(
      screen.getByRole("link", { name: /álbum da família/i }),
    ).toHaveAttribute("href", "/auth/signin");
  });
});
