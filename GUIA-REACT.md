# Aprendendo React na prática com Cardnuv

## Aula 1 — Rodar a aplicação

Instale Node.js 22 LTS compatível (22.12+), abra a pasta do projeto no VS Code e o terminal integrado (`Ctrl+` + crase). Execute `node -v`, `npm -v`, `npm install`, `npm run dev`. Abra o endereço impresso. Não use a extensão Live Server para este projeto: o Vite transforma JSX e resolve imports.

## Aula 2 — O que mudou em relação ao HTML original?

React não é uma nova linguagem, mas uma biblioteca JavaScript de interfaces. JSX é uma sintaxe para descrever a interface dentro do JavaScript. HTML continua existindo: `index.html` carrega `src/main.jsx`, que renderiza `App` dentro de `#root`.

Antes, `abrirCarta()` procurava `.envelope` no DOM e alterava sua classe. Em `CardPreview.jsx`, o estado `open` controla a interface:

```jsx
const [open, setOpen] = useState(false);

<button onClick={() => setOpen(!open)}>
  {open ? 'Fechar envelope' : 'Abrir cartão'}
</button>
```

Esse exemplo simplifica o código real (no editor, o cartão começa aberto; no link recebido, fechado). Em React, a mudança no estado faz a interface ser atualizada automaticamente. `class` passa a ser `className`, `for` vira `htmlFor` e eventos como `onclick` usam `onClick` com uma função.

**Prática:** em `CardPreview.jsx`, mude o texto do botão de abertura e observe o Vite atualizar o navegador.

## Aula 3 — Componentes e props

Abra `App.jsx`. Observe `CardEditor`, `CardPreview`, `ImageGallery` e `AccessibilityPanel`.

```jsx
<CardPreview card={draft} />
```

`card` é uma prop: o componente recebe dados de outro componente. O estado do rascunho fica no `App`, e a prévia recebe o mesmo objeto que o editor atualiza. Isso evita manter duas cópias divergentes.

**Prática:** altere a mensagem padrão de aniversário em `src/utils/card.js`. Se houver rascunho salvo, clique em Recomeçar para ver a alteração.

## Aula 4 — Estados e campos controlados

Em `CardEditor.jsx`, o valor do campo destinatário vem de `card.recipient`. Ao digitar, `onChange` comunica a mudança e a prévia se atualiza.

```jsx
<input
  value={card.recipient}
  onChange={event => change('recipient', event.target.value)}
/>
```

A função `change` usa uma atualização funcional e spread (`...old`) para preservar os outros campos.

**Prática:** altere o limite `recipient` em `LIMITS` e confirme o comportamento. Rode `npm test`; se mudar o limite deliberadamente, atualize a expectativa do teste correspondente.

## Aula 5 — Renderizando uma galeria local

`src/utils/illustrations.js` define o catálogo de imagens. `ImageGallery.jsx` usa `.map()` para transformar os itens em botões. Ao escolher uma ilustração, o estado do cartão muda e a prévia se atualiza. As imagens locais não dependem de uma API de rede.

A proporção da moldura vem das dimensões da ilustração ou da foto:

```jsx
style={{ '--ratio': `${width} / ${height}` }}
```

No CSS, `aspect-ratio` e `object-fit: contain` evitam distorções e recortes. **Prática:** acrescente uma ilustração ao catálogo e confira a prévia.

## Aula 6 — Hooks, persistência e acessibilidade

`useState` controla valores reativos; `useEffect` sincroniza com recursos externos ao React, como LocalStorage ou o elemento raiz do documento. `useLocalStorage.js` encapsula a persistência para evitar duplicação de código.

O painel define o tema por `data-theme` e a ampliação por `font-size` do elemento raiz. A maioria das dimensões e fontes usa `rem`, permitindo acompanhar a ampliação. `prefers-reduced-motion` respeita a configuração do sistema.

**Prática:** altere a cor `--primary` do tema claro em `src/styles.css`. Compare os contrastes dos textos e controles. Depois recarregue com tema escuro ativo e confirme a persistência.

## Aula 7 — Compartilhamento sem backend

`makeShareUrl` coloca a mensagem e os dados do cartão no fragmento da URL. `readShareHash` interpreta o fragmento, valida a estrutura e entra no modo destinatário. O destinatário não modifica o rascunho local. Não é criptografia: compartilhe apenas com pessoas autorizadas a ler a mensagem.

**Prática:** preencha os dados, gere o link, abra em janela anônima e teste. Depois altere o rascunho e confirme que o link antigo mantém os dados antigos. Use o site publicado para enviar a outra pessoa.

## Aula 8 — Checklist de qualidade antes do deploy

- [ ] `npm install` conclui e cria `package-lock.json`.
- [ ] `npm test` passa; `npm run build` e `npm run preview` funcionam.
- [ ] Editor, prévia, cores e troca de ocasião atualizam corretamente.
- [ ] Campos vazios bloqueiam compartilhamento; foco vai ao primeiro campo inválido.
- [ ] A galeria local funciona offline; teste proporções e fotos inválidas.
- [ ] Tema, alto contraste, fontes de 100% a 200% e redução de movimento funcionam e persistem.
- [ ] Em 320 px e com zoom de 200%, verifique se não há conteúdo inacessível ou rolagem horizontal desnecessária.
- [ ] Use somente Tab, Shift+Tab, Enter e Espaço. Verifique foco e controle de abertura/fechamento.
- [ ] Teste leitor de tela e contraste (por exemplo, Lighthouse/axe); não declare conformidade sem auditoria.
- [ ] Abra link compartilhado em janela anônima; teste mensagem com acentos, emojis e quebras de linha; teste link inválido.
- [ ] Verifique a execução GitHub Actions e teste a URL real em outro dispositivo.

## Aula 9 — Versionamento com commits pequenos

Depois do commit inicial, faça uma mudança por vez:

```bash
 git status
 git add src/utils/card.js
 git commit -m "feat: customize birthday card message"
 git push
```

Observe a diferença antes do commit com `git diff`. Caso esteja trabalhando no repositório antigo, faça a migração em uma branch, revise as alterações e só depois integre à main.

## Desafios de evolução

1. Criar uma nova ocasião com título, mensagem, símbolo e ilustração.
2. Adicionar uma nova paleta com CSS e atualizar a lista de cores.
3. Criar testes end-to-end com Playwright para as funções principais.
4. Criar uma nova paleta de ilustrações e testar a exportação PNG.

Documente os resultados de cada desafio no README. Assim, você terá evidências concretas de aprendizado, e não apenas um código pronto.


## Aula adicional — PWA e acessibilidade (v2 refinada)

- `StarBackground.jsx`: um array de objetos é convertido em elementos com `.map()`. CSS usa variáveis e `@keyframes`. Redução de movimento e alto contraste ocultam as estrelas.
- `InstallButton.jsx` e `useInstallPrompt.js`: um hook encapsula o evento nativo `beforeinstallprompt` e controla a instalação. Quando o evento não está disponível, o botão mostra ajuda.
- `public/manifest.webmanifest`: configura nome, ícones, escopo e modo standalone.
- `scripts/pwa.js`: gera `dist/sw.js` com o cache versionado de arquivos estáticos. Em `main.jsx`, o navegador registra o worker somente em produção.
- `index.html`: integra o VLibras 7 por script oficial assíncrono, separado da raiz React. Tradução automática não substitui revisão humana.

### Checklist manual v2

1. Rodar `npm.cmd install`, `npm.cmd test` e `npm.cmd run dev` (Windows PowerShell). Alterar a ocasião e selecionar uma ilustração local.
2. Selecionar imagem vertical e horizontal, verificar proporção. Testar tema, fontes, teclado e leitor de tela.
3. Ativar/desativar Reduzir animações e Alto contraste; confirmar que estrelas não interferem nos controles.
4. Confirmar VLibras em conexão online, inclusive após alterar o conteúdo do cartão; verificar que não cobre ações essenciais.
5. Encerrar Vite com Ctrl+C, rodar `npm.cmd run build` e `npm.cmd run preview`. Abrir localhost:4173 (ou porta indicada). DevTools > Application > Manifest/Service Workers: confirmar ícones e worker ativado.
6. Clicar Instalar app; confirmar janela standalone. Se o navegador não emitir prompt, usar menu de instalação ou seguir a ajuda.
7. DevTools > Network > Offline, recarregar após ativação: editor, mensagem, ilustrações locais, upload e exportação disponíveis; VLibras indisponível sem internet.
8. Testar em HTTPS depois de publicar no GitHub Pages e em celular. Não declarar conformidade WCAG sem auditoria.

## Aula adicional — Galeria, upload e exportação (v2 refinada)

- `illustrations.js`: catálogo de SVGs locais e seleção por ocasião, usando `map()` no componente.
- `ImageGallery.jsx`: o input `type="file"` usa `useRef` para abrir o seletor nativo; o evento `onChange` recebe o arquivo escolhido.
- `photo.js`: valida tamanho/tipo, decodifica a imagem e usa Canvas para redimensioná-la sem recorte. `URL.revokeObjectURL` libera recursos temporários.
- `exportCard.js`: calcula quebras de linha e dimensões antes de desenhar o cartão em Canvas; `toBlob` gera o PNG.
- `ExportButton.jsx`: usa estado para controlar a geração; `download.js` solicita o download nativo com um link temporário invisível.

**Exercício:** adicione uma nova ilustração em `public/illustrations` e registre seu ID no catálogo. Teste a seleção e o PNG.

**Validação manual:** selecione todas as ilustrações; adicione uma foto vertical e outra horizontal; tente um tipo inválido e um arquivo maior que 12 MB; recarregue e confira a persistência; gere o PNG com 500 caracteres e quebras de linha; abra o arquivo no PC e no celular; confirme que o link não carrega uma foto pessoal; teste o PNG com internet desativada após ativar o PWA.

**Refinamento de compartilhamento:** verifique que existem apenas dois botões, Baixar imagem e Gerar link. O primeiro solicita o download sem criar novos controles; o segundo mostra uma URL sublinhada e clicável. Em localhost, o link ainda não pode ser enviado a outro dispositivo.
