// Conteúdo da home, conforme o mockup aprovado em docs/mockups/home-aprovado-2026-12-08.html

export const GITHUB_USER = "patocg";

export const nav = [
  { href: "/#experiencia", label: "Experiência" },
  { href: "/#projetos", label: "Projetos" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/#contato", label: "Contato" },
];

export const experience = [
  {
    when: "2018 · hoje",
    title:
      "SysAdmin, DevOps e Supervisor de Inteligência de Dados, Grupo Valebrum",
    text:
      "Desde 2018 no Grupo Valebrum, hoje como SysAdmin, DevOps e Supervisor de Inteligência de Dados do Grupo. " +
      "Responsável pela infraestrutura multi-site: rede entre unidades com MikroTik e WireGuard, virtualização (ESXi e Proxmox), " +
      "Active Directory, backup em camadas, monitoramento com Zabbix e Grafana e a intranet corporativa com CI/CD.",
  },
  {
    when: "2025 · hoje",
    title: "Jnths Inovações e Soluções em TI",
    text: "Atendimento a empresas e pessoas: suporte, segurança, resposta a incidente e laudo técnico.",
  },
  {
    when: "formando",
    title: "Formando em Engenharia de Software, Unigran",
    text: "Graduação com estágio aplicado em projetos reais de infraestrutura e desenvolvimento.",
  },
];

export const projects = [
  {
    kind: "Infra",
    status: "em produção",
    title: "Rede multi-site com failover",
    text: "Unidades interligadas por fibra e túneis WireGuard, com failover automático e scripts de monitoramento no roteador.",
    tags: ["MikroTik", "WireGuard", "RouterOS"],
  },
  {
    kind: "Software",
    status: "em produção",
    title: "Intranet corporativa",
    text: "Plataforma interna com painéis de indicadores, gestão de tarefas e integração com RH e Active Directory, entregue com CI/CD e agentes de IA.",
    tags: ["Python", "PostgreSQL", "GitHub Actions"],
  },
  {
    kind: "Observabilidade",
    status: "em produção",
    title: "Monitoramento central",
    text: "Zabbix e Grafana com itens customizados para links, discos, backups e serviços críticos.",
    tags: ["Zabbix", "Grafana"],
  },
  {
    kind: "Acesso remoto",
    status: "em produção",
    title: "Portal de acesso remoto",
    text: "Guacamole na AWS com SSO no AD e túneis WireGuard até as unidades.",
    tags: ["AWS", "Guacamole", "LDAP"],
  },
  {
    kind: "Pessoal",
    status: "no ar",
    title: "Area 67",
    text: "Servidor de SCUM, site e comunidade próprios da Area 67: rankings, estatísticas dos jogadores e a página da comunidade.",
    tags: ["Servidor SCUM", "Site", "Comunidade"],
  },
  {
    kind: "Pessoal",
    status: "este site",
    title: "jnths.com.br",
    text: "Portfólio profissional e pessoal, com o álbum da família em área privada: login Google, lista de convidados, upload direto no S3 e 75 testes automatizados.",
    tags: ["Next.js", "S3", "DynamoDB", "Vercel"],
  },
];

export const services = [
  {
    title: "Infraestrutura e redes",
    text: "Projeto e manutenção de rede, Wi-Fi, VPN e servidores para pequenas empresas.",
  },
  {
    title: "Segurança e incidentes",
    text: "Análise e limpeza de malware, endurecimento de estações e laudo técnico.",
  },
  {
    title: "Automação e sistemas",
    text: "Rotinas, integrações e pequenos sistemas sob medida.",
  },
];

// logo: arquivo em /public/clients; sem logo, o card mostra as iniciais
export const clients = [
  {
    name: "Spirito Santo",
    detail: "spiritosanto.com.br",
    href: "https://spiritosanto.com.br",
    logo: "/clients/spirito-santo.png",
    cover: true,
  },
  {
    name: "Grupo Valebrum",
    detail: "grupovalebrum.com.br",
    href: "https://grupovalebrum.com.br",
    logo: "/clients/grupo-valebrum.svg",
  },
  {
    name: "RhAgil",
    detail: "rhagil.app.br",
    href: "https://rhagil.app.br",
    logo: "/clients/rhagil.png",
    cover: true,
  },
  {
    name: "Studio Sorriso",
    detail: "odontologia",
    logo: "/clients/studio-sorriso.jpg",
    cover: true,
  },
  {
    name: "kcunha.adv",
    detail: "Instagram @kcunha.adv",
    href: "https://www.instagram.com/kcunha.adv/",
    initials: "KC",
  },
];

export const stack = [
  {
    group: "Infra",
    items: [
      "MikroTik / RouterOS",
      "Proxmox e VMware ESXi",
      "Samba AD",
      "WireGuard",
    ],
  },
  {
    group: "Cloud e DevOps",
    items: [
      "AWS (EC2, S3, DynamoDB)",
      "Docker e Incus",
      "GitHub Actions",
      "Vercel",
    ],
  },
  {
    group: "Desenvolvimento",
    items: ["Python e Flask", "Next.js e React", "PostgreSQL", "JavaScript"],
  },
  {
    group: "Observabilidade e backup",
    items: ["Zabbix e Grafana", "Veeam e Duplicati", "rsync GFS"],
  },
];

export const contacts = [
  {
    label: "LinkedIn",
    detail: "/in/jonathas-lima-cunha",
    href: "https://linkedin.com/in/jonathas-lima-cunha-60070839/",
  },
  { label: "GitHub", detail: "@patocg", href: "https://github.com/patocg" },
  {
    label: "E-mail",
    detail: "jnthslc@gmail.com",
    href: "mailto:jnthslc@gmail.com",
  },
  {
    label: "Instagram",
    detail: "@jonathas.cunha",
    href: "https://www.instagram.com/jonathas.cunha/",
  },
  {
    label: "Facebook",
    detail: "jonathas.cunha",
    href: "https://www.facebook.com/jonathas.cunha/",
  },
];
