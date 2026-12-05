# Validação do ambiente web no Codex Cloud

Esta suíte reproduz os testes da preparação inicial do ambiente. As fixtures exercitam HTML, CSS e JavaScript sem framework, React com TypeScript e Vite, e React com Next.js. Cada projeto futuro pode escolher sua própria stack.

## Ambiente verificado

| Componente | Versão verificada |
| --- | --- |
| Node.js | 24.22.3 |
| npm / pnpm | 11.19.1 / 11.25.0 |
| Python / Git | 3.12.14 / 2.56.1 |
| Playwright Python / Playwright Test | 1.62.0 / 1.65.2 |
| Chromium do Cloud | 156.0.8078.79 |
| TypeScript / React / Vite / Next.js | 7.0.2 / 19.3.1 / 8.4.1 / 16.5.0 |

Node.js, npm, pnpm, Python, Git e Chromium vêm da imagem do Cloud. As dependências Node das fixtures são restauradas pelos lockfiles da suíte.

## Executar

Rode os comandos na raiz do checkout, em um terminal do Codex Cloud.

```bash
source tools/design-skills/cloud-env.sh
(
  cd tools/web-dev/pnpm-test
  pnpm install --frozen-lockfile --ignore-scripts
  pnpm test
)
(
  cd tools/web-dev/smoke
  npm ci --ignore-scripts
  npm run typecheck
  npm test
  NEXT_TELEMETRY_DISABLED=1 npm run build
  WEB_SMOKE_MODE=production npm test
)
```

A suíte usa o Chromium do sistema e inicia e encerra três servidores HTTP no loopback Cloud, nas portas `4173` (HTML estático), `5173` (Vite) e `3000` (Next.js). Cada execução faz nove testes em 390×844, 768×1024 e 1440×900. Os testes verificam a resposta HTTP, a adaptação da grade, a ausência de rolagem horizontal e a interação com um contador. Os PNGs são gerados em `smoke/results/development/` e `smoke/results/production/`, relativos a esta pasta.

O cache padrão do npm ficava fora da área gravável no ambiente validado. O script de ativação configura os caminhos de cache no workspace para o terminal atual. Consulte o [relatório das Agent Skills](../../DESIGN-SKILLS.md) para as outras dependências e os limites de rede observados no Cloud.

## Resultado

A reinstalação pelos lockfiles, o teste do pnpm, a checagem de TypeScript e os builds de Vite e Next.js passaram. O Chromium passou nos 18 testes e produziu nove PNGs válidos em desenvolvimento e nove em produção. Os testes também foram executados a partir dos arquivos que compõem este pull request.
