# Agent Skills de design

O projeto contém 30 Agent Skills de nove fontes oficiais em `.agents/skills/`. Cada pasta contém seu `SKILL.md` e os arquivos auxiliares aplicáveis. O catálogo usa cópias regulares versionadas no Git. As revisões foram consultadas nos branches padrão oficiais em 5 de dezembro de 2026.

## Escolha da skill

Abra uma nova sessão do Codex na raiz deste checkout e indique a skill no prompt. Por exemplo, escreva `Use $impeccable audit para avaliar a hierarquia e a responsividade desta interface`. Para regras de escolha no contexto do projeto, veja [AGENTS.md](AGENTS.md).

| Skill no Codex | Quando usar | Versão e origem |
| --- | --- | --- |
| `$ui-ux-pro-max` | Pesquisar padrões, tipografia, acessibilidade, paletas e decisões de sistema de design. | CLI 2.5.0 do commit. MIT. [d13dcbe](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/commit/d13dcbe5d2ebc8c31b9bc140614fe3ca55e2634f) |
| `$design-taste-frontend` | Criar sites institucionais com uma direção visual consistente e verificar responsividade, conteúdo e motion no navegador. | 2.5.1. MIT e créditos próprios dos assets. [952435f](https://github.com/Leonxlnx/taste-skill/commit/952435f63acece7d2fcb4b4d3c1786c1c43603e0) |
| `$frontend-design` | Alternativa de direção visual para novas interfaces ou redesign, com foco em tipografia e composição. | Apache 2.0. [c82f95b](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design) |
| `$web-design-guidelines` | Auditoria de UX e acessibilidade do frontend implementado. Usa uma cópia versionada da referência Vercel disponível no repositório. | 1.1.0, MIT. [5a37a63](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/web-design-guidelines) |
| `$hallmark` | Definir a direção visual de um site novo, escolher um tema, revisar com Sloplint e capturar exemplos. | 2.0.0. MIT. [04977e1](https://github.com/Nutlope/hallmark/commit/04977e15f3dfd6ee4b74c887dac3eb52665d6c92) |
| `$impeccable` | Projetar, fazer auditoria ou refinar uma interface. O detector pode rodar sob demanda. | 4.13.1, engine 0.1.35. Apache-2.0. [fd00b34](https://github.com/pbakaus/impeccable/commit/fd00b34ef636a3b69b82e500b18370664dc9274e) |
| `$ask-emil`, `$animate`, `$choreograph`, `$gestures`, `$fix-layout-shift` e outros | Escolher um módulo focado em motion, sistemas de interação, desempenho, gestos ou plataforma. | 21 módulos, sem versão numérica declarada. MIT. [f2a50de](https://github.com/emilkowalski/skills/commit/f2a50de0df80919bea4a498af1c7d2b38bce5ebf) |
| `$archify` e `$archify-pr` | Explicar a arquitetura ou as alterações de um PR com diagramas interativos e evidência do código. | Pacote 3.3.4, metadados 3.3. Apache-2.0, com avisos de licenças históricas e de terceiros. [a6bc02e](https://github.com/tt-a1i/archify/commit/a6bc02e150bc12c9394433d16fb063d03a046769) |
| `$diagram-design` | Projetar diagramas com identidade visual e exportar SVG, PNG ou PDF. | Plugin 2.6.192, metadados 2.6. MIT, com avisos de terceiros. [8a6398c](https://github.com/cathrynlavery/diagram-design/commit/8a6398c954b61fd98e0a7cfbd4f384ec10e1b7d6) |
| `$frontend-slides` | Criar apresentações HTML ou converter decks do PowerPoint. | Manifesto 2.1.0. MIT. [9906a34](https://github.com/zarazhangrui/frontend-slides/commit/9906a34d640d2111f724544cbc50f7f130569ae1) |
| `$design-sem-cara-de-ia` | **Opcional.** Quando solicitada, ajuda a definir a identidade visual antes do layout e a revisar sites, templates e peças gráficas. | 1.0.0, em português. MIT. [79d71d1](https://github.com/scillapinheiro/design-without-ai-look/commit/79d71d11e78ff03a7a498da3da35fedd4494832c) |
| `$higgsfield-websites` | **Opcional.** Criação de sites, apps e jogos na plataforma Higgsfield. A execução depende da CLI e da autenticação no serviço. O estúdio usa [prévia local antes de publicar](PREVIA-WEB.md). | 0.14.0, MIT. [2700040](https://github.com/higgsfield-ai/skills/tree/27000402070db19d958789d05b3b52b6f4718d7c/higgsfield-websites) |

Taste, Hallmark, Impeccable e UI/UX Pro Max têm sobreposição em layout, tipografia e acabamento. Escolha uma direção principal e use outra skill para resolver uma questão específica. As regras do Taste sobre composição e motion podem divergir de um tema do Hallmark ou de uma auditoria do Impeccable. Ao solicitar `$design-sem-cara-de-ia` explicitamente, você pode usá-la como direção principal ou para revisar uma direção já escolhida. A seleção automática das demais skills continua disponível. Em uma interface existente, siga o briefing, a marca e as restrições de acessibilidade antes de adotar uma regra estética externa. Quando houver dúvida entre os módulos de Emil, use `$ask-emil`. Archify e Diagram Design podem começar com a mesma descrição, mas o primeiro privilegia a exploração interativa e o segundo, a comunicação visual e a exportação estática. Frontend Slides é voltada a apresentações.

## Instalação e manutenção

O método oficial do UI/UX Pro Max foi executado a partir do código do commit, com `uipro init --ai codex --offline`. O projeto inclui a skill principal com suas referências. O mesmo instalador oferece seis skills independentes, que ficam disponíveis no upstream. Taste, Hallmark, Emil, Archify e Diagram Design foram instalados pelo CLI oficial indicado pelos autores, Vercel Skills 1.10.1, com `--agent codex --copy` e checkouts fixados. O Impeccable foi copiado pelo método manual oficial da distribuição para Codex. Frontend Slides usa os mesmos arquivos da skill autônoma fornecida pelo autor. Design sem cara de IA segue a cópia manual documentada para outras ferramentas, com uma única variante de idioma, a portuguesa, e a licença MIT original.

As licenças foram incluídas junto de cada skill. A instalação manteve os dados, referências, scripts, templates e avisos aplicáveis. O [catálogo de procedência](tools/design-skills/sources.json) registra os commits completos e todas as pastas. Para atualizar, revise as instruções e a licença no novo commit, compare os scripts e as dependências, aplique as adaptações locais necessárias e valide antes de atualizar o catálogo.

Foram feitas as seguintes adaptações no checkout.

- **Taste** tem o comando de encerramento fora do frontmatter ativo. O corpo do `SKILL.md` e o script `gate.mjs` foram preservados.
- **Hallmark** guarda versão e argumento de uso em `metadata`. O verificador de referências lê a versão nesse formato.
- **Emil** usa `agents/openai.yaml` para exigir invocação explícita de `ask-emil`, `learn-taste`, `pick-ui-library`, `prototype` e `review-animations`, conforme a intenção declarada no upstream.
- **Diagram Design** e **Frontend Slides** aceitam o Chromium do Cloud via `CODEX_CHROMIUM_EXECUTABLE`. Nesse modo, servem o HTML por loopback, usando uma porta efêmera. Frontend Slides usa o Playwright fixado no projeto e fecha a exportação sem abrir um visualizador.

## Uso e verificação no Cloud

A [suíte de verificação do ambiente web](tools/web-dev/README.md) documenta as ferramentas e reproduz os builds e testes de navegador da preparação do Cloud.

As skills de orientação funcionam com os arquivos incluídos. Para carregar a configuração opcional dos scripts visuais, rode na raiz do repositório.

```bash
source tools/design-skills/cloud-env.sh
npm --prefix tools/design-skills ci --ignore-scripts
python3 tools/design-skills/validate.py
```

O Cloud usado aqui já incluía Python 3.12.14, PyYAML 6.0.3, Playwright Python 1.62.0, python-pptx 1.0.2, Node 24.22.3, Chromium 156.0.8078.79 e ffmpeg. Se faltarem os pacotes Python em outra instância do Cloud, instale-os em um ambiente virtual do projeto com `python3 -m venv .venv` e `.venv/bin/python -m pip install -r tools/design-skills/requirements.txt`. O lockfile npm fixa Playwright 1.65.2 e Puppeteer Core 26.0.0 em uma pasta de ferramentas independente. A configuração direciona caches ao checkout, desativa a telemetria do Impeccable e as consultas de atualização do Archify. O adaptador Chromium para scripts headless destina-se a fixtures locais confiáveis.

```bash
python3 .agents/skills/ui-ux-pro-max/scripts/search.py 'portfólio editorial' --design-system
node .agents/skills/hallmark/scripts/refcheck.mjs --errors
.agents/skills/impeccable/scripts/impeccable detect --list-rules
node .agents/skills/archify/bin/archify.mjs doctor
python3 .agents/skills/diagram-design/scripts/self_check.py .agents/skills/diagram-design/assets/example-flowchart.html
```

O launcher do Impeccable verifica o SHA-256 contra o manifesto incluído antes de instalar a engine oficial no cache local. O detector padrão funciona localmente. Fluxos opcionais de geração externa, imagens remotas, conta Impeccable, plugins/marketplaces, servidores MCP, publicação e armazenamento de sessões exigem sua própria configuração. Preserve os créditos e termos dos assets quando os reaproveitar.

## Hooks revisados

| Hook | Função e efeito da ativação |
| --- | --- |
| Taste `Stop` | Executa o gate no encerramento. Lê o estado da construção, roda verificações locais e pode pedir uma rodada de correção quando encontra falhas. O upstream inclui o exemplo Claude no YAML e o script tem uma opção própria para Codex. |
| Hallmark `lint-hook.mjs` | O instalador opcional para Claude Code registra o cheque após edição e executa a verificação estática do Hallmark em arquivos elegíveis. |
| Impeccable `PostToolUse` e `Stop` | Verifica edições e faz a checagem final. Pode baixar a engine verificada se faltar cache. A instalação nativa do Codex pede confiança em `/hooks`. |

A configuração ativa contém zero hooks. Os comandos de instalação e scripts revisados foram executados com os scripts de ciclo de vida do npm desativados. Os módulos que publicam, anexam conteúdo externo ou exigem credenciais ficaram fora dos testes. Qualquer ativação de hook deve ser discutida e aprovada separadamente.

## Resultados desta validação

- As 30 skills passaram no validador oficial Agent Skills e apareceram na listagem da ferramenta Vercel para o agente Codex. O teste direto via Codex App Server ficou bloqueado pelo estado local em sistema de arquivos somente leitura.
- UI/UX Pro Max gerou um sistema de design com os dados locais e passou em 279 testes upstream. Emil passou na validação de todos os módulos e na verificação sintática de `shifts.cjs`. O fluxo de vídeo e as integrações por plataforma exigem um projeto real.
- Hallmark passou nos 33 testes oficiais exercitados, inclusive as regressões com Puppeteer e Chromium. O verificador aprovou 101 arquivos de referência.
- Taste executou o checker em 1440 e 390 px. O exemplo original falhou ao carregar Google Fonts pela rede do Cloud. Uma cópia de teste sem a dependência da fonte remota registrou zero falhas e 25 avisos no modo rápido. A suíte completa de demos tropeçou na limpeza de um link temporário no Linux e não foi validada integralmente.
- Impeccable carregou a engine 0.1.35, listou 62 regras e detectou problemas em uma fixture local conhecida.
- Archify passou no `doctor`, na validação e na geração do diagrama de exemplo. `archify-pr` validou um manifesto com branches em um Git descartável. O navegador renderizou o diagrama via HTTP local. O gate visual nativo usa `file://`, bloqueado nesta instância, e por isso o comando `finalize` não passou por todas as etapas.
- Diagram Design passou em `self_check.py` e `verify_geometry.py` na fixture oficial e exportou SVG, PNG e PDF com o Chromium do Cloud. O CDN do Chromium empacotado pelo Playwright retornou HTTP 403.
- Frontend Slides extraiu o conteúdo de um PPTX de teste e exportou um PDF de duas páginas com o Chromium local. O script de deploy distribui conteúdo externamente e fica disponível apenas para uso autorizado.
- Design sem cara de IA usa instruções em Markdown, sem scripts executáveis, hooks ou dependências no pacote. O `SKILL.md` e a licença foram comparados com a versão oficial. A revisão visual se aplica ao trabalho de design quando a skill é usada.
