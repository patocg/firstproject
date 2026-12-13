# CHANGELOG

Todas as mudanças notáveis deste projeto são documentadas aqui.

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/).

---

## [0.5.1] - 2026-12-12

### Corrigido
- Envio pela lista de álbuns: foto sem EXIF com o nome no formato do álbum (`MMAAAA`, ex.: `122026.jpg`, `122026_2.jpg`) agora vai para esse álbum em vez de Sem data; o arquivo é salvo como `mm-aaaa_xxxxxxxx.ext`, sem dia

---

## [0.5.0] - 2026-12-12

### Adicionado
- Botão "Enviar fotos" na lista de álbuns (`components/album/AlbumUploadButton.js`), visível só para o dono e para convidados com `canUploadPhotos`
- O álbum de cada foto sai da data da imagem: EXIF (`DateTimeOriginal` ou `CreateDate`), depois nome no padrão `dd-mm-aaaa`, depois Sem data; o álbum do mês nasce na primeira foto enviada
- Arquivos enviados por esse botão são renomeados para `dd-mm-aaaa_hhmmss_xxxx.ext` (ou `_SEM-DATA_xxxxxxxx.ext`) para não sobrescrever fotos com o mesmo nome
- Resumo no fim do envio: quantas fotos foram para cada álbum e quais falharam

### Segurança
- `upload-url` e `add-photo` só aceitam caminhos `albuns/<MMAAAA ou SEM-DATA>/<arquivo>`, com a pasta igual ao álbum e `takenDate` em `AAAA-MM-DD` (`lib/albumKeys.js`); o caminho padrão antigo `album/<timestamp>-<nome>` deixou de existir

### Sem mudança
- O botão "Enviar fotos" de dentro de cada álbum continua como estava

---

## [0.4.0] - 2026-12-08

### Alterado
- Home repaginada como portfólio, no visual técnico escuro aprovado no mockup `docs/mockups/home-aprovado-2026-12-08.html`: header com acesso ao álbum, hero, Experiência, Projetos, Jnths Tecnologia com Clientes e parceiros, Stack, No GitHub, faixa do álbum e contato
- Tela de entrada do álbum (`/auth/signin`) no mesmo visual; o login Google e o retorno para `/album` seguem iguais
- Estilos em `styles/globals.css`, escopados em `.site`, sem tocar nas páginas internas do álbum
- Fontes Inter e JetBrains Mono servidas pelo próprio site (`@fontsource`), sem mudar a CSP

### Adicionado
- `lib/github.js`: números reais do GitHub na home (revalida a cada hora); com `GITHUB_TOKEN` entram repositórios privados e o mapa de contribuições
- Conteúdo da home centralizado em `data/portfolio.js` e logos de clientes em `public/clients/`

### Removido
- Seções antigas (`AboutSection`, `SkillSection`, `StatsSection`, `AlbumSection`, `ProjectsModal`) e os testes delas

### Testes
- Novos testes da home, da tela de entrada, de `lib/github.js` (incluindo API fora do ar, limite de requisições e token inválido) e de paridade com o mockup

---

## [0.3.0] – 2026-04-04

### Segurança
- Controle de acesso granular nas APIs `add-photo`, `upload-url` e `delete`: autenticação obrigatória (401) e verificação de permissões granulares (`canUploadPhotos`, `canDeletePhotos`) via DynamoDB
- `OWNER_EMAIL` centralizado em `process.env.OWNER_EMAIL` em todos os handlers — nenhum e-mail hardcoded no código

### Corrigido
- `whitelist/list`: substituído scan único por loop de paginação com `LastEvaluatedKey` — garante retorno de todos os registros independente do volume
- `list-albums`: removido dead code inalcançável no bloco `catch`
- `list`: corrigido prefixo S3 de `album/` para `albuns/`

### Testes
- 75 testes passando em 14 suites
- Novos testes de API: `AddPhoto`, `UploadUrl`, `Delete`, `WhitelistCheck` (8 casos cada)
- Novos testes de lib: `listPhotosByAlbum` com paginação e soft delete
- Novos testes de segurança: `NoSecrets` e `NoHardcoded`
- `.env.test` criado com valores fake — sem hardcode em `jest.setup.js`

---

## [0.2.0] – 2026-03-03

### Adicionado
- Matriz de permissões granulares: `canViewAlbums`, `canUploadPhotos`, `canDeletePhotos`, `canEditProfile`, `isActive`
- Painel administrativo para o owner
- Documentação de permissões (`docs/PERMISSIONS.md`, `docs/ADMIN_PAINEL.md`)
- README.md reestruturado com roadmap e guia de contribuição
- CONTRIBUTING.md
- ROADMAP.md v3.0

### Corrigido
- Declaração duplicada de `isOwner` em `albumCode`
- Paginação no DynamoDB Scan/Query

### Segurança
- Security headers HTTP reforçados (CSP, HSTS, X-Frame-Options)
- Rate limiting nas rotas de autenticação

---

## [0.1.0] – 2026-01-01

### Adicionado
- Autenticação via Google OAuth (NextAuth v4)
- Whitelist de acesso armazenada no DynamoDB
- Upload de fotos para AWS S3 com presigned URLs
- Galeria de álbuns integrada ao DynamoDB
- Portfólio visual: HeroSection, AboutSection, SkillsSection, StatsSection, ProjectsSection
- Refatoração para componentes isolados
- Primeiros testes com Jest + React Testing Library
- AWS SDK v3 (DynamoDB + S3)
- Deploy contínuo na Vercel

---

[0.3.0]: https://github.com/patocg/firstproject/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/patocg/firstproject/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/patocg/firstproject/releases/tag/v0.1.0
