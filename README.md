# Cardnuv — cartões digitais acessíveis

> Pequenos gestos, grandes memórias. | v2.0.0 — refinamento

Aplicação web para criar e compartilhar cartões comemorativos personalizados. Evolução do projeto [Digital Birthday Card](https://mariaedu-dev.github.io/digital-birthday-card/), inicialmente desenvolvido como exercício de HTML, CSS e JavaScript com inspiração em um tutorial do YouTube. A nova versão preserva o conceito de envelope e confetes, agora com uma arquitetura de componentes em React.

## Problema e solução

Criar uma mensagem comemorativa digital costuma exigir aplicativos de edição, conhecimentos de design ou cadastro. O Cardnuv propõe uma alternativa simples: escolher uma ocasião, escrever uma mensagem, selecionar uma ilustração ou foto e baixar um PNG ou gerar um link para enviar à pessoa homenageada.

## Funcionalidades

- Editor para aniversários, agradecimentos, conquistas e mensagens de carinho.
- Prévia reativa, quatro paletas, envelope interativo e confetes.
- Oito ilustrações vetoriais locais, com sugestões por ocasião. Sem dependência de galeria externa.
- Upload de fotos JPG, PNG ou WebP (até 12 MB), redimensionamento proporcional no navegador e exportação do cartão completo como PNG de 1080 px de largura. Download direto em uma única ação.
- Painel lateral de acessibilidade: ampliação de texto de 100% a 200%, tema claro/escuro, alto contraste e redução de movimento.
- Controles nativos, foco visível, rótulos de formulário, mensagens de status, atalho para o conteúdo e respeito a `prefers-reduced-motion`.
- Persistência local de rascunho e preferências; compartilhamento por URL sem backend ou cadastro.
- PWA instalável com manifesto, ícones e cache versionado do app para uso offline após o primeiro acesso online.
- VLibras oficial (tradução automática, depende de conexão) e fundo decorativo com estrelas, desativado no alto contraste ou redução de movimento.
- Layout responsivo com CSS Grid e Flexbox, testes de lógica e workflow de publicação.

## Stack

React, JavaScript ES Modules, JSX, Vite, CSS, Canvas API, File API, PWA, Service Worker, Web App Manifest, VLibras, LocalStorage, Node.js Test Runner, Git, GitHub Actions e GitHub Pages (publicação configurada, ainda não realizada nesta versão).

## Executar localmente

Requisitos: Node.js 22.12+ (ou 20.19+ conforme Vite), npm e Git. Abra a pasta que contém `package.json` no VS Code:

```bash
npm install
npm run dev
```

Abra o endereço que o terminal exibir (normalmente `http://localhost:5173`). Para interromper: `Ctrl+C`.

```bash
npm test          # testes unitários, sem dependência de rede
npm run build     # gera dist/
npm run preview   # verifica a compilação localmente
```

Após `npm install`, inclua `package-lock.json` no Git. Para instalações reproduzíveis, troque `npm install --no-audit --no-fund` por `npm ci` no workflow depois de versionar o lockfile.

## Instalação como PWA

Para testar no Windows/PowerShell sem modificar a política de segurança:

```powershell
npm.cmd install
npm.cmd test
npm.cmd run build
npm.cmd run preview
```

Abra o endereço local exibido (normalmente `http://localhost:4173`). O botão Instalar app aciona o prompt nativo quando o navegador o disponibiliza; caso contrário, apresenta instruções para instalação pelo menu. O service worker é gerado em `dist/sw.js` apenas no build de produção. Aguarde sua ativação antes de testar o modo offline. O editor, as ilustrações locais, a foto local e a exportação de PNG são projetados para funcionar a partir do cache; o VLibras precisa de internet. Para atualizar um PWA já instalado, feche todas as abas/janelas do app e abra novamente. Se necessário, inspecione Application > Service Workers no DevTools.

## Estrutura

```text
cardnuv/
├── .github/workflows/deploy.yml  # teste, build e deploy automatizados
├── public/                      # arquivos estáticos
│   ├── illustrations/          # oito SVGs criados para esta revisão
│   ├── favicon.svg
│   ├── manifest.webmanifest
│   └── icons/
├── src/
│   ├── components/
│   │   ├── AccessibilityPanel.jsx
│   │   ├── CardEditor.jsx
│   │   ├── CardPreview.jsx
│   │   ├── Icons.jsx
│   │   ├── ImageGallery.jsx
│   │   ├── ExportButton.jsx
│   │   ├── InstallButton.jsx
│   │   └── StarBackground.jsx
│   ├── hooks/                   # useLocalStorage e useInstallPrompt
│   ├── utils/                   # card, illustrations, photo, exportCard e download
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── scripts/pwa.js               # gera sw.js após o build
├── tests/
├── index.html
├── package.json
├── vite.config.js
└── GUIA-REACT.md
```

## Publicação no GitHub Pages

1. Faça um backup ou crie uma branch de migração no repositório original. Se preferir, crie um novo repositório público vazio `cardnuv` no GitHub, sem README inicial.
2. Se criar um novo repositório, execute na raiz do projeto:

```bash
 git init -b main
 git add .
 git commit -m "feat: rebuild digital cards with React and accessibility"
 git remote add origin https://github.com/SEU-USUARIO/cardnuv.git
 git push -u origin main
```

3. Em **Settings > Pages > Build and deployment > Source**, escolha **GitHub Actions**. Se a primeira execução falhar antes dessa configuração, abra **Actions**, selecione o workflow e execute novamente (Run workflow).
4. Aguarde a execução de testes, build e deploy no GitHub. O endereço será mostrado no ambiente `github-pages`; use o link real no README e no LinkedIn. A opção `base: './'` do Vite é compatível com publicação no caminho do repositório.
5. Teste o link publicado antes de divulgá-lo. Links criados em `localhost` só funcionam no computador local.

## Ilustrações e privacidade

A galeria utiliza oito SVGs locais, sem requisições de imagens externas. Links antigos com imagens remotas continuam exibindo a mensagem, mas sem a imagem externa.

O compartilhamento usa o fragmento da URL (`#card=...`), contendo os dados do cartão em JSON codificado. Não há conta, servidor de cartões, criptografia ou controle de acesso. Qualquer pessoa com o link consegue ler a mensagem; evite dados sensíveis. Rascunho e preferências são armazenados no navegador quando LocalStorage está disponível. Para apagar o rascunho, use Recomeçar; para remover todas as preferências armazenadas, limpe os dados do site no navegador.

As ilustrações foram criadas para esta revisão. O projeto não declara conformidade WCAG certificada.

## Fotos e exportação

Escolha Adicionar minha foto e selecione um JPG, PNG ou WebP de até 12 MB. O processamento usa Canvas no navegador, com limite de 1600 px no maior lado; a foto é convertida para JPEG, com fundo branco se houver transparência. O app não envia a foto a um servidor nem a inclui no link. Ela permanece no rascunho local quando houver espaço no LocalStorage. Remova-a em Sem imagem ou Recomeçar. O script externo VLibras continua sendo carregado online.

Preencha o destinatário e a mensagem e clique em **Baixar imagem**. O navegador recebe a solicitação de download do PNG diretamente. O layout exportado reproduz conteúdo, paleta e proporções do cartão, com altura calculada conforme a mensagem. Em alguns navegadores móveis, o arquivo pode abrir em vez de ser salvo automaticamente; nesse caso, use o menu do navegador para salvar. **Gerar link** exibe uma URL sublinhada que abre o cartão em outra aba; copie-a pelo menu de contexto do navegador. Fotos pessoais continuam disponíveis apenas na exportação PNG.

## Validação e limites conhecidos

- 14 testes automatizados passaram, incluindo lógica, solicitação de download simulada, manifesto e geração do service worker. Os testes da integração de imagens foram removidos junto com o serviço externo.
- Instalação npm, build Vite completo, execução visual, download real e VLibras não foram verificadas neste ambiente sem conexão. Não foi gerado lockfile. Faça os testes manuais em `GUIA-REACT.md` antes da publicação.
- Um link com muitos caracteres pode ser truncado por alguns mensageiros; não há encurtador ou persistência no servidor.

## Referências

- [VLibras — integração oficial](https://vlibras.gov.br/doc/widget/installation/webpageintegration.html)
- [MDN — PWAs instaláveis](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable)

- [React — Learn](https://react.dev/learn)
- [Vite — Getting Started](https://vite.dev/guide/)
- [Vite — Static Deploy](https://vite.dev/guide/static-deploy)

## Próximas evoluções

Testes end-to-end com Playwright, auditoria de acessibilidade, internacionalização e testes de exportação em dispositivos reais. A intenção é manter o projeto como aplicação de aprendizado incremental.
