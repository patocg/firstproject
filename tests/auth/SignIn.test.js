import { render, screen, fireEvent } from "@testing-library/react";
import { signIn } from "next-auth/react";
import SignIn from "../../pages/auth/signin";

jest.mock("next-auth/react", () => ({ signIn: jest.fn() }));

describe("Tela de entrada do álbum", () => {
  afterEach(() => jest.clearAllMocks());

  it("mostra o título, o aviso de área privada e o link de volta", () => {
    render(<SignIn />);
    expect(
      screen.getByRole("heading", { name: "Álbum da família" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /área privada\. entre com a conta google que foi convidada/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/não está na lista\? peça o convite ao jonathas\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /voltar ao site/i }),
    ).toHaveAttribute("href", "/");
  });

  it("o botão faz login Google e volta para /album, como hoje", () => {
    render(<SignIn />);
    fireEvent.click(screen.getByRole("button", { name: /entrar com google/i }));
    expect(signIn).toHaveBeenCalledWith("google", { callbackUrl: "/album" });
  });
});
