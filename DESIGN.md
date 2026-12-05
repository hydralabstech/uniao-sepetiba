# DESIGN.md — G.R.E.S. União de Sepetiba (Rebranding 2026/2027)

## Direção Visual (Impeccable — Modo Persuade / Experience)
- **Identidade:** Escola de Samba de Sepetiba (Azul Real & Branco Pavilhão), unindo a força cinematográfica do Hero em camada escura (referência `hydralabs.tech/mateam/`) com o ritmo editorial de alto contraste de uma grande agremiação (referência `salgueiro.com.br/`).
- **Estratégia de cor:** Comprometida em blocos (azul-marinho noturno `#050922` / azul real `#0A1466` alternando com branco pérola `#F6F8FC`), sem textos cinzas sobre superfícies coloridas (secundários tintados em `#DCE7FF`).

## Tokens Principais
| Token | Valor | Uso |
|---|---|---|
| `--navy-950` | `#050922` | Fundo cinematográfico do Hero, Corte Real, Bateria e Sócio |
| `--navy-900` | `#08103d` | Cards elevados em seções escuras |
| `--royal-800` | `#0a1466` | Bloco de destaque Carnaval 2027 e filtro cromático do vídeo |
| `--royal-700` | `#0d1b8f` | Azul oficial da escola em CTAs claros e destaques |
| `--surface-light` | `#f6f8fc` | Superfície editorial clara (Nossa História, Patrocinadores, FAQ) |
| `--ice-200` | `#dce7ff` | Texto secundário sobre fundos escuros/azuis |
| `--gold-400` | `#e7c86e` | Acento de coroa/pavilhão e foco de teclado (`:focus-visible`) |

## Tipografia
- **Display:** `Barlow Condensed` (600–800), caixa alta monumental, tracking `-0.02em`, `text-wrap: balance`.
- **Corpo:** `Source Sans 3` (400–700), medida confortável (`58ch–64ch`), `font-variant-numeric: tabular-nums` em datas e tempos de áudio.

## Arquitetura do Hero
1. `<video autoplay muted loop playsinline>` pronto para receber vídeo oficial em `./assets/hero-avenida.mp4` com poster e fallback animado no pavilhão oficial (`pavilhao-escola.jpeg`).
2. Filtro cromático nas cores da escola (`.hero-color-filter` com gradiente azul real + `mix-blend-mode: multiply` + scrim direcional).
3. Parallax em camadas com `translate3d` acionado por scroll e ponteiro.
4. Partículas em `<canvas>` 2D (DPR limitado a 2, pausa fora da viewport e quando aba oculta, único dono de `requestAnimationFrame`).
5. Controle acessível `Pausar fundo animado` (WCAG 2.2.2) e respeito em tempo real a `prefers-reduced-motion: reduce` (WCAG 2.3.3 / C39).

## Regras de Qualidade Aplicadas (Craft Floor)
- Zero kickers/eyebrows acima de títulos.
- Zero emojis usados como ícones de interface (apenas SVG inline consistente).
- Zero texto gradiente ou bordas unilaterais em cards arredondados.
- Browser surfaces customizadas (`::selection`, `scrollbar`, `:focus-visible`, `text-underline-offset`).
- Estados completos: menu mobile com `Escape`, carrossel com teclado, player de áudio com tratamento de erro, formulário com validação acessível (`aria-invalid` / `role="alert"`) e FAQ com busca e estado vazio.
