# Social Media Studio

## Início rápido

Abra este repositório no Codex Web, começando pela raiz. Cole um briefing do Social Media Studio ou peça uma skill pelo nome. Os recursos de Web e de Social Media estão no mesmo repositório, cada um em sua pasta em `.agents/skills/`. O AGENTS.md descreve quando usar cada conjunto.

Exemplo de briefing:

> Use `batch-content-plan` para estruturar um mês de conteúdo para uma confecção de jeans, com foco em cotação no atacado. Crie as legendas de dois posts com `caption-writer`. Escreva a sequência de um carrossel com `carousel-writer` e exporte uma prévia com `instagram-carousel-skill`. Identifique material fictício, inclua CTAs e textos alternativos e envie a prévia apenas para revisão neste ambiente.

## Skills e versões

Foram incorporadas 25 skills. Cada diretório contém a licença de origem em `LICENSE.upstream`. As fontes dos renderizadores incluem suas respectivas licenças OFL.

| Origem | Commit fixado | Skills |
| --- | --- | --- |
| [Marketing Skills](https://github.com/coreyhaines31/marketingskills/tree/7f27586ad939437a79600c5643278073cdbc089d) | `7f27586ad939437a79600c5643278073cdbc089d` | `social`, `copywriting`, `copy-editing`, `content-strategy`, `ad-creative`, `ads`, `image`, `analytics` |
| [Social Media Skills](https://github.com/social-media-skills/skills/tree/f28cef2b7067ec64e79c9d85421c022c06659e03) | `f28cef2b7067ec64e79c9d85421c022c06659e03` | `content-calendar`, `batch-content-plan`, `hook-writer`, `caption-writer`, `carousel-writer`, `story-writer`, `reels-script`, `tiktok-script`, `linkedin-post-writer`, `thread-writer`, `campaign-and-launch-planning`, `seasonal-and-moment-marketing` |
| [Instagram Carousel Skill](https://github.com/social-media-skills/instagram-carousel-skill/tree/00722be062e804f8ff3ea4b031ebf139116b81e4) | `00722be062e804f8ff3ea4b031ebf139116b81e4` | `instagram-carousel-skill` |
| [Instagram Skill](https://github.com/social-media-skills/instagram-skill/tree/840fad350ba6ac948f6536e5e4130856f6e0065a) | `840fad350ba6ac948f6536e5e4130856f6e0065a` | `instagram-skill` |
| [Instagram Skills — Samalyxx](https://github.com/samalyxx/instagram-skills/tree/ac86281ffc60c5b557b6d2948ada7269ad944e85) | `ac86281ffc60c5b557b6d2948ada7269ad944e85` | `instagram-community-manager`, `instagram-profile-optimizer`, `instagram-safety-review` |

A coleção Samalyxx declara MIT no README e fornece um aviso de licença resumido, preservado junto a cada skill. Referências a outras skills ou ferramentas de cada coleção são opcionais, conforme o trabalho e a disponibilidade do ambiente.

## Escolha por entrega

| Entrega | Fluxo sugerido |
| --- | --- |
| Campanha mensal | `social` para objetivos e canais, `batch-content-plan` para distribuição, `content-calendar` para datas e `campaign-and-launch-planning` quando houver lançamento. |
| Carrossel | `carousel-writer` para sequência, `caption-writer` para legenda e `instagram-carousel-skill` para renderização. |
| Post, Story ou Reel | `caption-writer`, `story-writer` ou `reels-script` conforme o formato. Use `instagram-skill` para produção visual e prévia. |
| Criativo publicitário | `ad-creative` para variações de conceito e `ads` para estrutura da campanha. Registre orçamento e objetivo fornecidos no briefing. |
| Perfil e comunidade | `instagram-profile-optimizer` para revisão do perfil, `instagram-community-manager` para orientar respostas e `instagram-safety-review` para revisar rascunhos antes da aprovação. |
| Relatório | `analytics` com métricas fornecidas pelo cliente ou exportadas com autorização. |

## Renderização e formatos

Execute os comandos no ambiente remoto, depois de conferir as entradas e as dependências:

```sh
python3 .agents/skills/instagram-skill/scripts/render_slides.py post.json --out preview/post
python3 .agents/skills/instagram-carousel-skill/scripts/render_carousel.py carousel.json --out preview/carousel
```

- **JPEG:** é a saída direta desses renderizadores. O manifesto guarda dimensões, nomes de arquivos e texto alternativo.
- **PNG:** use a saída de contato dos renderizadores para revisão. Para uma peça em PNG, exporte o layout original em HTML com Playwright/Chromium ou salve o raster com Pillow.
- **SVG:** exporte o arquivo vetorial original quando a peça for construída em SVG. Preserve o vetor como fonte.
- **MP4:** para um Reel com vídeo local, use o fluxo de `instagram-skill` com FFmpeg. Consulte as referências da skill para enquadramento e especificações do arquivo.
- **Imagens geradas, upload, métricas de conta e agendamento:** use as integrações disponíveis apenas com autorização para a conta e finalidade. Para trabalhar offline, use os ativos do cliente e métricas exportadas.

Python e Pillow atendem a renderização local. Playwright e Chromium são necessários apenas para fluxos de captura de HTML. FFmpeg é necessário para processar vídeo. A configuração dessas dependências pertence ao ambiente remoto de cada projeto.
