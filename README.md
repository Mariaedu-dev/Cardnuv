
# ☁️ Cardnuv — Cartões Digitais Acessíveis

> Pequenos gestos, grandes memórias.

![Version](https://img.shields.io/badge/version-2.0.0-6848CF)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?logo=pwa&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages&logoColor=white)

**[🌐 Acessar aplicação](https://mariaedu-dev.github.io/Cardnuv/)** · [Código-fonte](https://github.com/Mariaedu-dev/Cardnuv) · [Histórico de versões](https://github.com/Mariaedu-dev/Cardnuv/tags)

---

## 📖 Sobre o projeto

O **Cardnuv** é uma aplicação web responsiva voltada à criação, personalização e compartilhamento de cartões digitais comemorativos, sem exigir cadastro ou conhecimentos de design.

O projeto surgiu a partir do **Digital Birthday Card**, desenvolvido inicialmente com HTML, CSS e JavaScript, com inspiração em um tutorial do YouTube.

Na versão 2.0, a aplicação foi reconstruída utilizando React, adotando uma arquitetura baseada em componentes reutilizáveis e incorporando recursos de acessibilidade, personalização, persistência local e Progressive Web App (PWA).

A nova versão preserva o conceito original de envelope interativo e confetes, proporcionando uma experiência mais completa, inclusiva e moderna.

## 🎯 Problema e solução

A criação de cartões digitais personalizados pode exigir ferramentas de edição, conhecimentos de design ou a instalação de aplicativos específicos.

O Cardnuv propõe uma alternativa simples e acessível, permitindo que qualquer pessoa crie uma mensagem personalizada em poucos passos:

1. Escolher uma ocasião.
2. Personalizar a mensagem.
3. Selecionar uma ilustração ou adicionar uma foto.
4. Escolher uma paleta de cores.
5. Baixar o cartão ou gerar um link para compartilhamento.

## ✨ Funcionalidades

### Personalização de cartões

- Cartões para aniversários, agradecimentos, conquistas e mensagens de carinho.
- Editor de mensagens personalizadas.
- Prévia em tempo real.
- Quatro paletas de cores.
- Galeria com oito ilustrações vetoriais (SVG).
- Sugestões de ilustrações por ocasião.
- Upload de fotos personalizadas.
- Ajuste proporcional das imagens.
- Envelope interativo com animação de abertura.
- Efeito comemorativo de confetes.
- Estrelas animadas no fundo da aplicação.

### Exportação e compartilhamento

- Download direto do cartão em formato PNG.
- Exportação com resolução de 1080 px de largura e altura dinâmica.
- Geração de links clicáveis para compartilhamento.
- Suporte a computadores, tablets e dispositivos móveis.
- Compartilhamento sem necessidade de cadastro ou backend.

### Acessibilidade digital

- Painel lateral de acessibilidade.
- Ampliação de texto de 100% a 200%.
- Tema claro e escuro.
- Modo de alto contraste.
- Redução de movimentos e animações.
- Integração com VLibras.
- Navegação por teclado e foco visível.
- Rótulos de formulário e mensagens de status.
- Atalho para o conteúdo principal.
- Respeito à configuração `prefers-reduced-motion` do sistema.
- Persistência das preferências de acessibilidade.

### Progressive Web App (PWA)

- Instalação em dispositivos móveis e computadores compatíveis.
- Botão de instalação integrado à interface.
- Web App Manifest.
- Service Worker com cache versionado.
- Suporte ao funcionamento offline após o primeiro acesso online e a ativação do cache.
- Galeria de ilustrações locais independente de APIs externas.

---

## 🛠️ Tecnologias utilizadas

| Categoria | Tecnologias |
| --- | --- |
| Front-end | React, JavaScript ES6+, JSX, HTML5 e CSS3 |
| Design e responsividade | CSS Grid, Flexbox e SVG |
| Ambiente de desenvolvimento | Node.js, npm e Vite |
| Processamento de imagens | Canvas API e File API |
| Persistência de dados | LocalStorage |
| Progressive Web App | Service Worker e Web App Manifest |
| Acessibilidade | VLibras e recursos nativos da Web |
| Testes automatizados | Node.js Test Runner |
| Controle de versão | Git e GitHub |
| CI/CD | GitHub Actions |
| Deploy | GitHub Pages |
| IDE | Visual Studio Code |

## 🏗️ Arquitetura do projeto

A aplicação utiliza uma arquitetura baseada em componentes reutilizáveis, hooks personalizados e funções utilitárias, promovendo a separação de responsabilidades, organização e facilidade de manutenção.

```text
Cardnuv/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── illustrations/
│   ├── icons/
│   ├── favicon.svg
│   └── manifest.webmanifest
├── src/
│   ├── components/
│   │   ├── AccessibilityPanel.jsx
│   │   ├── CardEditor.jsx
│   │   ├── CardPreview.jsx
│   │   ├── ExportButton.jsx
│   │   ├── Icons.jsx
│   │   ├── ImageGallery.jsx
│   │   ├── InstallButton.jsx
│   │   └── StarBackground.jsx
│   ├── hooks/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── scripts/
│   └── pwa.js
├── tests/
├── .gitignore
├── GUIA-REACT.md
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Responsabilidades

| Diretório | Responsabilidade |
| --- | --- |
| `components/` | Componentes reutilizáveis da interface. |
| `hooks/` | Gerenciamento de comportamentos e estados reutilizáveis. |
| `utils/` | Validação, processamento de imagens e exportação. |
| `public/` | Ilustrações, ícones e arquivos estáticos. |
| `scripts/` | Geração do Service Worker durante o build. |
| `tests/` | Testes automatizados. |
| `.github/workflows/` | Automação de testes, build e deploy. |

## ⚙️ Executando localmente

### Pré-requisitos

- Node.js 20.19+ na linha 20, ou 22.12+.
- npm.
- Git.

### Instalação

Clone o repositório:

```bash
git clone https://github.com/Mariaedu-dev/Cardnuv.git
```

Acesse o diretório:

```bash
cd Cardnuv
```

Instale as dependências:

```bash
npm ci
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível, normalmente, em:

http://localhost:5173/

> No Windows, caso o PowerShell bloqueie a execução do npm, utilize `npm.cmd ci` e `npm.cmd run dev`.

### Comandos disponíveis

| Comando | Descrição |
| --- | --- |
| `npm ci` | Instala as dependências conforme o lockfile. |
| `npm run dev` | Inicia o ambiente de desenvolvimento. |
| `npm test` | Executa os testes automatizados. |
| `npm run build` | Gera o build de produção. |
| `npm run preview` | Executa a versão compilada localmente. |

## 🧪 Testes e qualidade de software

A versão 2.0 conta com **14 testes automatizados**, aprovados durante o processo de refinamento da aplicação.

As validações abrangem:

- Regras de negócio dos cartões.
- Validação de dados.
- Geração de links de compartilhamento.
- Solicitação simulada de download.
- Configuração do Web App Manifest.
- Geração do Service Worker.

Para executar os testes:

```bash
npm test
```

Para validar o build:

```bash
npm run build
```

O projeto também possui um [guia de desenvolvimento e validação](GUIA-REACT.md), contendo orientações técnicas e testes manuais.

A compatibilidade do download, a instalação do PWA e os recursos de acessibilidade devem ser avaliados em diferentes navegadores e dispositivos.

## 📱 Instalação como PWA

Para testar a versão de produção localmente:

```bash
npm run build
npm run preview
```

Acesse o endereço informado pelo terminal, normalmente:

http://localhost:4173/

Clique no botão **Instalar app**, disponível na interface, ou utilize a opção de instalação oferecida pelo navegador.

O Service Worker permite armazenar os recursos da aplicação em cache, possibilitando o funcionamento de recursos locais sem conexão com a internet após sua ativação.

O VLibras requer conexão com a internet.

## 🚀 CI/CD e deploy

O Cardnuv utiliza **GitHub Actions** para automatizar o processo de testes, compilação e publicação no GitHub Pages.

```mermaid
flowchart TD
    A[Push na main] --> B[Instalação das dependências]
    B --> C[Testes automatizados]
    C --> D[Build de produção]
    D --> E[Deploy no GitHub Pages]
    E --> F[Aplicação publicada]
```

O workflow está disponível em:

[.github/workflows/deploy.yml](.github/workflows/deploy.yml)

### Ambiente de produção

- **Branch:** `main`
- **Hospedagem:** GitHub Pages
- **Automação:** GitHub Actions
- **Status:** Publicado

**[Acessar Cardnuv](https://mariaedu-dev.github.io/Cardnuv/)**

## 🔒 Privacidade e segurança

O Cardnuv foi desenvolvido com uma arquitetura front-end, sem necessidade de cadastro ou armazenamento de cartões em um servidor.

- Fotos pessoais são processadas localmente no navegador.
- Nenhuma foto é enviada pelo aplicativo a um servidor.
- Rascunhos e preferências são armazenados no LocalStorage, quando disponível.
- Imagens personalizadas são disponibilizadas na exportação PNG, não nos links.
- A galeria utiliza ilustrações vetoriais locais, sem dependência de serviços externos de imagens.

O compartilhamento por link utiliza dados codificados no fragmento da URL (`#card=...`), sem criptografia ou controle de acesso. Portanto, informações sensíveis não devem ser incluídas nos cartões.

O VLibras utiliza um serviço externo para tradução automática em Libras.

### Limitações conhecidas

- Links extensos podem ser truncados por alguns aplicativos de mensagens.
- Alguns navegadores móveis podem exigir o salvamento manual do PNG.
- Fotos pessoais não são incluídas nos links de compartilhamento.
- O projeto possui recursos de acessibilidade, mas não declara certificação de conformidade com WCAG.

---

## 📚 Evolução do projeto

O desenvolvimento do Cardnuv representa uma evolução incremental, partindo de uma aplicação estática para uma solução componentizada e funcional.

| Característica | V1.0 | V2.0 |
| --- | :---: | :---: |
| HTML, CSS e JavaScript | ✅ | ✅ |
| React e JSX | — | ✅ |
| Vite | — | ✅ |
| Envelope interativo | ✅ | ✅ |
| Confetes | ✅ | ✅ |
| Editor personalizado | — | ✅ |
| Galeria de ilustrações | — | ✅ |
| Upload de fotos | — | ✅ |
| Exportação PNG | — | ✅ |
| Compartilhamento por link | — | ✅ |
| Painel de acessibilidade | — | ✅ |
| VLibras | — | ✅ |
| Tema claro e escuro | — | ✅ |
| PWA e Service Worker | — | ✅ |
| Testes automatizados | — | ✅ |
| Pipeline CI/CD | — | ✅ |

### Histórico de versões

| Versão | Descrição | Código-fonte |
| --- | --- | --- |
| v1.0.0 | Digital Birthday Card — versão original. | [Visualizar](https://github.com/Mariaedu-dev/Cardnuv/tree/v1.0.0) |
| v2.0.0 | Cardnuv — reconstrução em React, PWA e acessibilidade. | [Visualizar](https://github.com/Mariaedu-dev/Cardnuv/tree/v2.0.0) |

### Versionamento

O desenvolvimento da segunda versão foi realizado na branch `feature/cardnuv-v2`, posteriormente integrada à `main` por meio de Pull Request e Merge.

As versões foram preservadas utilizando tags Git, mantendo a rastreabilidade e o histórico de evolução do projeto.

## 🗺️ Roadmap

### Implementações concluídas

- [x] Migração para React.
- [x] Refatoração e componentização.
- [x] Interface moderna e responsiva.
- [x] Personalização de cartões.
- [x] Galeria de ilustrações.
- [x] Upload de fotos.
- [x] Exportação em PNG.
- [x] Compartilhamento por link.
- [x] Painel de acessibilidade.
- [x] Integração com VLibras.
- [x] Progressive Web App.
- [x] Testes automatizados.
- [x] Pipeline CI/CD.
- [x] Deploy no GitHub Pages.

### Melhorias futuras

- [ ] Implementar testes end-to-end com Playwright.
- [ ] Realizar auditoria de acessibilidade.
- [ ] Implementar internacionalização (i18n).
- [ ] Ampliar os testes de compatibilidade em dispositivos reais.

## 🎓 Conhecimentos desenvolvidos

- Desenvolvimento de aplicações web com React.
- Arquitetura baseada em componentes.
- Gerenciamento de estados e hooks.
- Manipulação e processamento de imagens.
- Desenvolvimento responsivo.
- Acessibilidade digital.
- Progressive Web Apps.
- Testes automatizados.
- Versionamento com Git e GitHub.
- Gerenciamento de branches, tags e Pull Requests.
- Automação de pipelines CI/CD.
- Deploy de aplicações web.

## 📎 Referências

- [React — Documentação oficial](https://react.dev/learn)
- [Vite — Documentação oficial](https://vite.dev/guide/)
- [Vite — Static Deploy](https://vite.dev/guide/static-deploy)
- [MDN — Progressive Web Apps](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [VLibras — Integração oficial](https://vlibras.gov.br/doc/widget/installation/webpageintegration.html)
- [GitHub Actions — Documentação](https://docs.github.com/en/actions)

O conceito original de envelope interativo e confetes foi inspirado em um tutorial do YouTube. As oito ilustrações vetoriais locais foram criadas para a versão 2.0 do projeto.

## 👩‍💻 Autoria

Desenvolvido por **Maria Eduarda**.

[![GitHub](https://img.shields.io/badge/GitHub-Mariaedu--dev-181717?logo=github)](https://github.com/Mariaedu-dev)

---

**Cardnuv — Pequenos gestos, grandes memórias.**

Projeto de aprendizado contínuo em desenvolvimento front-end, acessibilidade, qualidade de software e engenharia de aplicações web.
