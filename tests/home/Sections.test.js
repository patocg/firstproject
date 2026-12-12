import { render, screen, within } from "@testing-library/react";
import { useSession } from "next-auth/react";
import HeroSection from "../../components/sections/HeroSection";
import ExperienceSection from "../../components/sections/ExperienceSection";
import ProjectsSection from "../../components/sections/ProjectsSection";
import ServicesSection from "../../components/sections/ServicesSection";
import StackSection from "../../components/sections/StackSection";
import AlbumBand from "../../components/sections/AlbumBand";
import ContactSection from "../../components/sections/ContactSection";

jest.mock("next-auth/react", () => ({ useSession: jest.fn() }));

beforeEach(() =>
  useSession.mockReturnValue({ data: null, status: "unauthenticated" }),
);

describe("HeroSection", () => {
  it("mostra o nome, a chamada e o texto aprovados", () => {
    render(<HeroSection />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent("Jonathas Cunha.");
    expect(h1).toHaveTextContent(
      "Infraestrutura, DevOps e software que resolve.",
    );
    expect(
      screen.getByText(/gestor de ti responsável pela infraestrutura inteira/i),
    ).toBeInTheDocument();
    expect(screen.getByText("whoami")).toBeInTheDocument();
  });

  it("tem os botões para projetos e contato", () => {
    render(<HeroSection />);
    expect(screen.getByRole("link", { name: "Ver projetos" })).toHaveAttribute(
      "href",
      "#projetos",
    );
    expect(screen.getByRole("link", { name: "Falar comigo" })).toHaveAttribute(
      "href",
      "#contato",
    );
  });

  it("tem o bloco de terminal com a Jnths Tecnologia", () => {
    render(<HeroSection />);
    expect(screen.getByText("uptime --carreira")).toBeInTheDocument();
    expect(
      screen.getByText(/disponível para projetos pela/i),
    ).toBeInTheDocument();
  });
});

describe("ExperienceSection", () => {
  it("lista Valebrum desde 2018 com os três papéis, Jnths e a formação", () => {
    render(<ExperienceSection />);
    expect(
      screen.getByRole("heading", { name: "Experiência" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "SysAdmin, DevOps e Supervisor de Inteligência de Dados, Grupo Valebrum",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("2018 · hoje")).toBeInTheDocument();
    expect(
      screen.getByText(
        /desde 2018 no grupo valebrum, hoje como sysadmin, devops e supervisor de inteligência de dados do grupo\./i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Jnths Inovações e Soluções em TI" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: "Formando em Engenharia de Software, Unigran",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("formando")).toBeInTheDocument();
  });
});

describe("ProjectsSection", () => {
  const titulos = [
    "Rede multi-site com failover",
    "Intranet corporativa",
    "Monitoramento central",
    "Portal de acesso remoto",
    "Area 67",
    "jnths.com.br",
  ];

  it("mostra os seis projetos aprovados, na ordem", () => {
    render(<ProjectsSection />);
    const h3 = screen
      .getAllByRole("heading", { level: 3 })
      .map((h) => h.textContent);
    expect(h3).toEqual(titulos);
  });

  it("Area 67 e jnths.com.br usam os textos aprovados", () => {
    render(<ProjectsSection />);
    expect(
      screen.getByText(
        /servidor de scum, site e comunidade próprios da area 67/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /portfólio profissional e pessoal, com o álbum da família em área privada/i,
      ),
    ).toBeInTheDocument();
  });
});

describe("ServicesSection", () => {
  it("mostra os três serviços", () => {
    render(<ServicesSection />);
    [
      "Infraestrutura e redes",
      "Segurança e incidentes",
      "Automação e sistemas",
    ].forEach((t) =>
      expect(screen.getByRole("heading", { name: t })).toBeInTheDocument(),
    );
  });

  it("mostra Clientes e parceiros com os cinco nomes", () => {
    render(<ServicesSection />);
    const bloco = screen.getByRole("heading", {
      name: "Clientes e parceiros",
    }).parentElement;
    [
      "Spirito Santo",
      "Grupo Valebrum",
      "RhAgil",
      "Studio Sorriso",
      "kcunha.adv",
    ].forEach((n) => expect(within(bloco).getByText(n)).toBeInTheDocument());
  });

  it("usa os logos locais de Spirito Santo, Grupo Valebrum, RhAgil e Studio Sorriso", () => {
    render(<ServicesSection />);
    expect(screen.getByAltText("Spirito Santo")).toHaveAttribute(
      "src",
      "/clients/spirito-santo.png",
    );
    expect(screen.getByAltText("Grupo Valebrum")).toHaveAttribute(
      "src",
      "/clients/grupo-valebrum.svg",
    );
    expect(screen.getByAltText("RhAgil")).toHaveAttribute(
      "src",
      "/clients/rhagil.png",
    );
    expect(screen.getByAltText("Studio Sorriso")).toHaveAttribute(
      "src",
      "/clients/studio-sorriso.jpg",
    );
  });

  it("sem logo, mostra as iniciais", () => {
    render(<ServicesSection />);
    expect(screen.queryByText("RA")).toBeNull();
    expect(screen.getByText("KC")).toBeInTheDocument();
  });

  it("linka para o site de quem tem site e não cria link vazio", () => {
    render(<ServicesSection />);
    expect(
      screen.getByRole("link", { name: /spirito santo/i }),
    ).toHaveAttribute("href", "https://spiritosanto.com.br");
    expect(
      screen.getByRole("link", { name: /grupo valebrum/i }),
    ).toHaveAttribute("href", "https://grupovalebrum.com.br");
    expect(screen.getByRole("link", { name: /rhagil/i })).toHaveAttribute(
      "href",
      "https://rhagil.app.br",
    );
    expect(screen.getByRole("link", { name: /kcunha\.adv/i })).toHaveAttribute(
      "href",
      "https://www.instagram.com/kcunha.adv/",
    );
    expect(screen.queryByRole("link", { name: /studio sorriso/i })).toBeNull();
    screen
      .getAllByRole("link")
      .forEach((a) => expect(a.getAttribute("href")).not.toBe("#"));
  });

  it("links externos abrem em nova aba com noopener", () => {
    render(<ServicesSection />);
    screen.getAllByRole("link").forEach((a) => {
      expect(a).toHaveAttribute("target", "_blank");
      expect(a.getAttribute("rel")).toMatch(/noopener/);
    });
  });
});

describe("StackSection", () => {
  it("mostra os quatro grupos", () => {
    render(<StackSection />);
    [
      "Infra",
      "Cloud e DevOps",
      "Desenvolvimento",
      "Observabilidade e backup",
    ].forEach((g) =>
      expect(screen.getByRole("heading", { name: g })).toBeInTheDocument(),
    );
    expect(screen.getByText("MikroTik / RouterOS")).toBeInTheDocument();
  });
});

describe("AlbumBand", () => {
  it("explica o acesso por convite e leva para a tela de entrada", () => {
    render(<AlbumBand />);
    expect(
      screen.getByRole("heading", { name: "Álbum da família" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/acesso por convite · login google/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Entrar no álbum" }),
    ).toHaveAttribute("href", "/auth/signin");
  });

  it("com sessão, vai direto para /album", () => {
    useSession.mockReturnValue({
      data: { user: { email: "x@test.com" } },
      status: "authenticated",
    });
    render(<AlbumBand />);
    expect(
      screen.getByRole("link", { name: "Entrar no álbum" }),
    ).toHaveAttribute("href", "/album");
  });
});

describe("ContactSection", () => {
  it("lista LinkedIn, GitHub, e-mail, Instagram e Facebook", () => {
    render(<ContactSection />);
    expect(
      screen.getByRole("heading", { name: "Vamos conversar?" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
      "href",
      "https://linkedin.com/in/jonathas-lima-cunha-60070839/",
    );
    expect(screen.getByRole("link", { name: /github/i })).toHaveAttribute(
      "href",
      "https://github.com/patocg",
    );
    expect(
      screen.getByRole("link", { name: /e-mail/i }).getAttribute("href"),
    ).toMatch(/^mailto:jnthslc@/);
    expect(screen.getByRole("link", { name: /instagram/i })).toHaveAttribute(
      "href",
      "https://www.instagram.com/jonathas.cunha/",
    );
    expect(screen.getByRole("link", { name: /facebook/i })).toHaveAttribute(
      "href",
      "https://www.facebook.com/jonathas.cunha/",
    );
  });
});
