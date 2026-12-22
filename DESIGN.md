# Design System — Portfólio de Editor de Vídeo

Documento de referência visual, estrutural e técnica para o desenvolvimento do portfólio. Baseado diretamente nas respostas do briefing do cliente.

---

## 1. Direção Criativa & Posicionamento

* **Conceito:** Dark mode urbano, direto e sem ostentação — estética inspirada em cinema / ilha de edição, com presença forte, alto contraste e ritmo fluido.
* **Público-alvo prioritário:** Marcas e empresas (comerciais, institucionais), agências e produtoras.
* **Referência visual:** [landonorris.com](https://landonorris.com/) (alto contraste, fluidez e impacto visual).
* **Objetivo principal (CTA):** Levar o cliente a **mandar DM no Instagram**.
* **Princípio-guia:** A interface deve ser limpa e majoritariamente monocromática para que os vídeos e thumbnails brilhem como protagonistas.

### O que evitar (Anti-padrões)
* Estética "playboy", ostentação ou corporativo engessado / excessivamente elegante.
* Poluição visual com detalhes técnicos decorativos (ex.: timecodes `00:45`, badges de `60 FPS`, excesso de tags/overlays de câmera).
* Excesso de bordas e linhas divisórias finas entre cards e seções.
* Layouts apertados ou sobrecarregados de informação por dobra.

> **Nota do Briefing:** Na pergunta *"Em 3 palavras, qual sensação quem entra no teu site deve ter?"*, a resposta foi enviada incompleta como `"Primeira"`. Vale confirmar rapidamente com o cliente as 3 palavras completas caso queira refinar a copy da Hero.

---

## 2. Sistema de Cores

### Regra de Proporção `85 / 10 / 5`
* **85% — Monocromático escuro:** Preto suave (`#141414`), cinza base (`#222222`) e tipografia branca/cinza para deixar os vídeos em destaque.
* **10% — Blocos de contraste:** Alternância de fundos e superfícies elevadas para separar seções e cards sem depender de linhas.
* **5% — Amarelo de identidade (`#f6b94e`):** Uso cirúrgico em CTAs principais (DM no Instagram), filtros ativos, detalhes de hover e traços de destaque. O tom `#7b4e00` atua como contorno, sombra ou estado pressionado.

### Tokens de Cor

| Token | Valor | Função / Uso |
| :--- | :--- | :--- |
| `--bg-deep` | `#141414` | Fundo profundo (Hero, Seção 9:16, Rodapé) |
| `--bg-primary` | `#222222` | Fundo principal (Seção 16:9, Sobre, `body`) |
| `--bg-surface` | `#2c2c2c` | Superfície de cards, modais e containers |
| `--bg-elevated` | `#363636` | Superfícies elevadas, tags neutras e estados hover |
| `--text-primary` | `#f5f5f5` | Títulos e texto principal |
| `--text-secondary` | `#b8b8b8` | Subtítulos, descrições e textos de apoio |
| `--text-muted` | `#8a8a8a` | Metadados discretos e legendas |
| `--accent` | `#f6b94e` | Amarelo principal (CTAs, destaques pontuais) |
| `--accent-hover` | `#ffca6b` | Estado hover do amarelo principal |
| `--accent-stroke` | `#7b4e00` | Contorno, borda de botões primários e estado ativo |
| `--accent-soft` | `rgba(246, 185, 78, 0.12)` | Fundo suave para badges/estados selecionados |
| `--accent-contrast` | `#141414` | Cor de texto sobre fundo `--accent` |

---

## 3. Tipografia (`Moderna / Graffiti`)

Fontes oficiais auto-hospedadas em `src/assets/fonts/` (todas com suporte completo a acentos do português), combinando tipografia geométrica moderna limpa com acentos de grafite reais:

* **Display Moderno (`--font-display`):** `MADE TOMMY` (`ExtraBold 800` / `Black 900`) — títulos monumentais em caixa alta, seções e cards.
* **Display Outline (`--font-display-outline`):** `MADE TOMMY Outline` (`Black Outline 900`) — linha *outline* na faixa cinética e sombra fantasma na Hero.
* **Corpo & UI (`--font-body`):** `MADE TOMMY` (`Regular 400`, `Medium 500`, `Bold 700`) — leitura limpa em parágrafos, botões e metadados no dark mode.
* **Grafite Principal (`--font-graffiti`):** `Aerosoldier Drip` (fallback `Aerosoldier Basic`) — palavras de impacto com gotas de spray (`REAL!`, `CORTE?`).
* **Grafite Street Secundário (`--font-graffiti-alt`):** `Slopdogz` — faixa cinética sobreposta e selo estilo fita rasgada na seção Sobre.
* **Spray de Parede (`--font-spray`):** `Spray Letters` — marca d'água sutil de fundo na Hero.
* **Anotações Manuscritas (`--font-tag`):** `Griffiths` — chamadas manuais junto às setas rabiscadas (`"dá o play"`).
* **Diretriz de texto:** Copy enxuta e direta — exibir apenas cliente, o que foi feito, softwares e resultados, evitando poluição técnica.

### Escala Tipográfica

| Token | Tamanho | Uso |
| :--- | :--- | :--- |
| `--text-hero` | `clamp(2.5rem, 6vw, 5rem)` | Título principal da Hero |
| `--text-h2` | `clamp(1.75rem, 3.5vw, 2.75rem)` | Títulos de seção |
| `--text-h3` | `clamp(1.15rem, 1.8vw, 1.4rem)` | Títulos de cards e subtítulos de destaque |
| `--text-body` | `1rem` | Texto corrido e descrições |
| `--text-small` | `0.875rem` | Labels, tags de software e metadados |

---

## 4. Geometria, Espaçamento & Grid

* **Cantos (Meio-termo / levemente arredondados):**
  * `--radius-sm: 6px` — Botões, badges e tags (faixa recomendada: `6px`–`8px`).
  * `--radius-md: 10px` — Cards de vídeo e containers (faixa recomendada: `8px`–`12px`).
  * `--radius-lg: 14px` — Modais / lightbox e container do showreel.
  * Evitar cantos totalmente retos (`0px`) ou formato pílula exagerado (`9999px`).
* **Densidade arejada:** Poucos projetos grandes por tela e amplo respiro vertical entre blocos.
  * `--section-py: clamp(4rem, 8vw, 7rem)`
  * `--container-max: 1240px`
  * `--grid-gap: 1.5rem`
* **Divisão de seções por contraste de blocos:** Alternância contínua entre `#141414` e `#222222` (sem linhas divisórias).
* **Proporção real dos vídeos (50% / 50%):**
  * **Horizontais (`16:9`):** Grid de **2 colunas** no desktop, com foco em comerciais e institucionais.
  * **Verticais (`9:16`):** Faixa separada com **3 ou 4 colunas** no desktop, mantendo a proporção vertical nativa sem espremer em `16:9`.

---

## 5. Motion & Interações

* **Ritmo:** Fluido e suave — sensação de câmera deslizando.
* **Curva padrão:** `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease-smooth`).
* **Durações:** `--dur-fast: 220ms` (hovers, botões, micro-interações) e `--dur-smooth: 550ms` (entradas de seção, modais).
* **Transições de página e scroll:** `fade` + `translateY` leve na entrada de blocos; parallax sutil na Hero.
* **Hover nos cards de projeto:** **Preview em vídeo silencioso automático**.
  * *Recomendação técnica:* Usar cortes leves comprimidos (`.mp4` / `.webm`) de 3 a 5 segundos com `muted loop playsInline`, carregados sob demanda no hover/interseção para preservar performance em conexões móveis.
* **Acessibilidade:** Respeitar `@media (prefers-reduced-motion: reduce)` desativando parallax e deslocamentos longos.

---

## 6. Tokens CSS Base

```css
:root {
  /* Cores de base (monocromático escuro) */
  --bg-deep: #141414;
  --bg-primary: #222222;
  --bg-surface: #2c2c2c;
  --bg-elevated: #363636;

  /* Texto */
  --text-primary: #f5f5f5;
  --text-secondary: #b8b8b8;
  --text-muted: #8a8a8a;

  /* Identidade (uso pontual) */
  --accent: #f6b94e;
  --accent-hover: #ffca6b;
  --accent-stroke: #7b4e00;
  --accent-soft: rgba(246, 185, 78, 0.12);
  --accent-contrast: #141414;

  /* Tipografia */
  --font-display: 'Syne', 'Bricolage Grotesque', sans-serif;
  --font-body: 'Space Grotesk', 'Plus Jakarta Sans', system-ui, sans-serif;

  /* Escala tipográfica */
  --text-hero: clamp(2.5rem, 6vw, 5rem);
  --text-h2: clamp(1.75rem, 3.5vw, 2.75rem);
  --text-h3: clamp(1.15rem, 1.8vw, 1.4rem);
  --text-body: 1rem;
  --text-small: 0.875rem;

  /* Geometria (meio-termo) */
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;

  /* Espaçamento arejado */
  --section-py: clamp(4rem, 8vw, 7rem);
  --container-max: 1240px;
  --grid-gap: 1.5rem;

  /* Motion fluido e suave */
  --ease-smooth: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast: 220ms;
  --dur-smooth: 550ms;
}

body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-body);
}

.btn-primary {
  background-color: var(--accent);
  color: var(--accent-contrast);
  border: 2px solid var(--accent-stroke);
  border-radius: var(--radius-sm);
  font-weight: 700;
  transition: transform var(--dur-fast) var(--ease-smooth),
              background-color var(--dur-fast) var(--ease-smooth);
}

.btn-primary:hover {
  background-color: var(--accent-hover);
  transform: translateY(-2px);
}
```

---

## 7. Arquitetura de Seções & Componentes

Alternância de blocos planejada para ritmo visual limpo:

| Ordem | Seção | Fundo | Conteúdo & Comportamento |
| :---: | :--- | :--- | :--- |
| 0 | **Header Fixo** | Translúcido / `#141414` | Logo à esquerda, 3 links (`Projetos`, `Sobre`, `Contato`) e botão primário amarelo **`Chamar no Instagram`** à direita. |
| 1 | **Hero** | `#141414` | Frase curta de impacto + Showreel em destaque imediato + CTA principal para DM no Instagram + parallax leve. |
| 2 | **Projetos Horizontais (`16:9`)** | `#222222` | Grid arejado de 2 colunas no desktop voltado a comerciais e institucionais (marcas, agências, produtoras), com preview em vídeo no hover. |
| 3 | **Projetos Verticais (`9:16`)** | `#141414` | Faixa dedicada com 3–4 colunas no desktop em cards verticais nativos, com preview em vídeo no hover. |
| 4 | **Sobre** | `#222222` | Foto pessoal + apresentação curta e direta + lista/ícones dos softwares utilizados. |
| 5 | **CTA Final & Rodapé** | `#141414` | Chamada direta para fechar projeto com botão de destaque para **DM no Instagram**, logo e links secundários discretos. |

### Modal / Lightbox de Projeto
Ao clicar em qualquer card (`16:9` ou `9:16`), abre um modal focado no player em destaque acompanhado dos 5 dados estruturados do projeto:
1. **Cliente / Canal**
2. **O que foi feito** (corte, cor, sound design, motion)
3. **Softwares usados**
4. **Resultados** (views, retenção, etc.)
5. **Link do vídeo original** (YouTube / Vimeo / Drive)

---

## 8. Assets Já Disponíveis

Checklist do material confirmado como pronto no briefing:

- [x] Logo / identidade visual
- [x] Foto pessoal para a seção Sobre
- [x] Showreel pronto
- [x] Thumbnails padronizadas
- [x] Links dos vídeos (YouTube / Vimeo / Drive)
