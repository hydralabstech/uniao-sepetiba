<p align="center">
  <img src="./assets/logo-escola.jpeg" alt="Brasão oficial do G.R.E.S. União de Sepetiba" width="128" />
</p>

<h1 align="center">G.R.E.S. União de Sepetiba</h1>

<p align="center">
  <strong>Orgulho de ser Sepetiba. Samba no azul e branco.</strong><br />
  Site institucional estático do Grêmio Recreativo Escola de Samba União de Sepetiba (Sepetiba, Rio de Janeiro, RJ).
</p>

<p align="center">
  <a href="#sobre-o-projeto">Sobre</a> •
  <a href="#páginas-e-funcionalidades">Páginas</a> •
  <a href="#estrutura-do-repositório">Estrutura</a> •
  <a href="#stack-e-identidade-visual">Stack e Visual</a> •
  <a href="#como-executar-localmente">Como Executar</a> •
  <a href="#limitações-e-pendências-conhecidas">Pendências</a>
</p>

---

## Sobre o Projeto

Este repositório contém o código-fonte do site institucional do **G.R.E.S. União de Sepetiba**, escola de samba fundada em **2 de fevereiro de 2024**, com sede em Sepetiba (Zona Oeste do Rio de Janeiro) e filiada à **LIGA-BERJ**.

O portal reúne a história da agremiação, a apresentação da Corte Real e da Diretoria, o enredo **Sabejé** para o **Carnaval 2027**, o áudio da **Bateria Pegada de Marujo**, os planos do programa de sócios, uma central de dúvidas pesquisável e os documentos legais (Política de Privacidade e Termos de Uso).

O projeto foi construído em **HTML5, CSS3 e JavaScript puro (Vanilla JS)**, sem frameworks e sem etapa de build, priorizando carregamento direto, manutenção simples, acessibilidade e independência de hospedagem externa para imagens, áudio e documentos.

> [!NOTE]
> Este é um **site estático** (frontend puro). Todos os 45 arquivos de imagem, o vídeo do hero, o áudio do samba-enredo e o PDF da sinopse de 2027 estão versionados localmente neste repositório. Os formulários operam localmente no navegador e não enviam dados para um servidor próprio.

---

## Páginas e Funcionalidades

O site é composto por **9 páginas HTML** integradas por uma única folha de estilos ([`styles.css`](./styles.css)) e um script principal ([`app.js`](./app.js)):

| Página | Arquivo | O que apresenta |
| --- | --- | --- |
| **Início** | [`index.html`](./index.html) | Hero em tela cheia com vídeo, carrossel da Corte Real, resumo da história, destaque do Carnaval 2027 (*Sabejé*), player da Bateria Pegada de Marujo, carrossel de apoios/patrocinadores e pré-cadastro rápido. |
| **Nossa História** | [`nossa-historia.html`](./nossa-historia.html) | Origem da agremiação, fundação em 02/02/2024, batismo com a Acadêmicos de Santa Cruz, consolidação, histórico de carnavais e impacto na comunidade. |
| **Diretoria** | [`diretoria.html`](./diretoria.html) | Presidência, Diretoria Executiva, equipe de Carnaval, Segmentos Oficiais, Área Musical, Destaques, Coração da Escola e Diretores de Bateria. |
| **Carnaval 2027** | [`carnaval2027.html`](./carnaval2027.html) | Enredo **Sabejé**, sinopse oficial, link para o PDF completo ([`sabeje-sinopse-carnaval-2027.pdf`](./documents/sabeje-sinopse-carnaval-2027.pdf)), Time de Carnaval e player do samba-enredo. |
| **Seja Sócio** | [`socio.html`](./socio.html) | Comparativo dos 3 planos (**Sócio-Torcedor** a R$ 50/mês, **Contribuinte** a R$ 150/mês e **Patrimonial** a R$ 500/mês), ficha completa de inscrição e emissão de comprovante local. |
| **Perguntas Frequentes** | [`faq.html`](./faq.html) | Central com 16 perguntas reais sobre desfiles, ensaios, planos de sócio, projetos sociais, eventos e Carnaval 2027, com busca instantânea. |
| **Imprensa** | [`imprensa.html`](./imprensa.html) | Página informativa da Central de Imprensa (em preparação para futuros releases, fotos em alta resolução e manual de marca) com acesso aos canais oficiais. |
| **Política de Privacidade** | [`privacidade.html`](./privacidade.html) | Diretrizes de privacidade e tratamento de dados pessoais alinhadas à LGPD (Lei nº 13.709/2018). |
| **Termos de Uso** | [`termos-de-uso.html`](./termos-de-uso.html) | Condições gerais de uso do site, propriedade intelectual, uso da marca e regras dos formulários. |

### Recursos interativos implementados em `app.js`

- **Hero animado com controle de movimento:** combina vídeo em loop (`assets/hero-avenida.mp4`), filtro cromático azul, marca d'água do brasão com parallax, partículas em `<canvas>` 2D, botão acessível **Pausar fundo animado** e respeito automático à preferência `prefers-reduced-motion: reduce`.
- **Carrosséis contínuos acessíveis:** faixas de rolagem para a **Corte Real** e para **Apoios e Patrocinadores**, com pausa por interação e navegação por botões e setas do teclado.
- **Player de áudio personalizado:** controles de reprodução, avanço/barra de progresso com atualização de `aria-valuetext` e leitura do arquivo local `assets/audio/samba-enredo.ogg`.
- **Formulário de Sócios com validação completa:** valida nome completo, data de nascimento (faixa de 21 a 100 anos), dígitos verificadores de CPF, RG, telefone com DDD, CEP, número do imóvel (`S/N` ou numérico), UF (27 siglas oficiais) e aceite obrigatório da Política de Privacidade e dos Termos de Uso.
- **Autopreenchimento de endereço via ViaCEP:** ao informar um CEP válido de 8 dígitos em `socio.html`, o site consulta a API pública do [ViaCEP](https://viacep.com.br/) para preencher logradouro, bairro, cidade e UF.
- **Comprovante local com cópia rápida:** gera códigos locais no navegador (`US-2026-XXXX` na Home e `UDS-XXXXXXX` em `socio.html`) com resumo pronto para cópia ou impressão.
- **Busca no FAQ sem sensibilidade a acentos:** normalização Unicode (`NFD`) que encontra termos digitados com ou sem acentuação (por exemplo, `socio`, `criancas` e `inscricao`).
- **Navegação responsiva:** cabeçalho fixo que assume fundo sólido ao rolar e menu mobile com trava de rolagem do corpo da página, fechamento pela tecla `Escape` e fechamento ao clicar fora.

---

## Estrutura do Repositório

```text
uniao-sepetiba/
├── index.html                          # Página inicial (Home)
├── nossa-historia.html                 # História e linha do tempo da escola
├── diretoria.html                      # Diretoria, segmentos e bateria
├── carnaval2027.html                   # Enredo Sabejé, sinopse e áudio
├── socio.html                          # Planos de sócio, ficha e comprovante
├── faq.html                            # Perguntas frequentes com busca
├── imprensa.html                       # Central de Imprensa (em preparação)
├── privacidade.html                    # Política de Privacidade (LGPD)
├── termos-de-uso.html                  # Termos de Uso
├── styles.css                          # Design system, layout responsivo e temas
├── app.js                              # Interações, validações, FAQ e player
├── DESIGN.md                           # Notas iniciais de direção visual
├── README.md                           # Documentação do repositório
├── assets/
│   ├── hero-avenida.mp4                # Vídeo de fundo do hero (placeholder temporário)
│   ├── logo-escola.jpeg                # Brasão oficial usado no topo e favicon
│   ├── audio/
│   │   └── samba-enredo.ogg            # Áudio do samba-enredo
│   └── images/                         # 45 imagens locais (brasão, pavilhão, Corte Real,
│       ├── Diretores-de-bateria/       #   diretoria, história, enredo e apoios)
│       └── Patrocinadores/
└── documents/
    └── sabeje-sinopse-carnaval-2027.pdf # Sinopse oficial do enredo 2027 em PDF
```

---

## Stack e Identidade Visual

### Tecnologias e dependências externas

| Camada | Tecnologia / Origem | Observação |
| --- | --- | --- |
| Marcação | HTML5 semântico | 9 páginas estáticas, sem gerador ou bundler |
| Estilização | CSS3 com Custom Properties | Arquivo único [`styles.css`](./styles.css) |
| Comportamento | JavaScript (ES6+ Vanilla) | Arquivo único [`app.js`](./app.js), carregado com `defer` |
| Tipografia | Google Fonts (`Barlow Condensed` e `Figtree`) | Carregamento externo via CDN com fontes de fallback do sistema |
| Consulta de CEP | ViaCEP (`viacep.com.br`) | Uso opcional no formulário de `socio.html` (requer conexão com a internet) |

### Paleta e tipografia efetivamente aplicadas (`styles.css`)

- **Azul Abissal (`#040720`) e Azul Noturno (`#070C33`):** fundos principais do hero, cabeçalho ao rolar e blocos escuros.
- **Azul Pavilhão (`#0C1896` / `#1122B8`):** blocos de destaque, botões e identidade da agremiação.
- **Turquesa Baía (`#28C2D1`):** acentos visuais, detalhes de destaque e anel de foco (`:focus-visible`).
- **Superfície Clara (`#F4F7FC`) e Branco (`#FFFFFF`):** seções editoriais de leitura e cards de conteúdo.
- **Tipografia:** títulos em `Barlow Condensed` e corpo de texto em `Figtree`.

> [!NOTE]
> O arquivo [`DESIGN.md`](./DESIGN.md) registra as diretrizes iniciais do projeto (quando ainda previa `Source Sans 3` e tons de apoio anteriores). A implementação efetiva de cores e tipografia em produção está definida nas variáveis `:root` de [`styles.css`](./styles.css).

### Acessibilidade

- Link de pulo para o conteúdo principal (`Ir para o conteúdo principal`) em todas as páginas.
- Indicadores de foco visíveis para navegação por teclado (`:focus-visible`).
- Atributos ARIA em menu mobile, accordions, formulários (`aria-invalid`, `role="alert"`), carrossel e player de áudio (`aria-valuetext`).
- Suporte a `prefers-reduced-motion: reduce` e parâmetro de URL `?reduce=1` para testar a interface com animações desativadas.

---

## Como Executar Localmente

### Pré-requisitos

- Navegador moderno atualizado (Chrome, Edge, Firefox ou equivalente).
- **Python 3** (ou qualquer servidor HTTP estático de sua preferência).

Evite abrir os arquivos diretamente via `file://`, pois navegadores aplicam restrições de segurança que podem afetar o carregamento de mídia, consultas ao ViaCEP e navegação relativa.

### Passo a passo (comando verificado com Python 3)

1. Clone o repositório e entre na pasta do projeto:

```bash
git clone https://github.com/hydralabstech/uniao-sepetiba.git
cd uniao-sepetiba
```

2. Inicie um servidor HTTP estático na raiz do repositório:

```bash
python -m http.server 8080
```

3. Abra no navegador:

```text
http://localhost:8080/
```

Para testar o modo de movimento reduzido diretamente na página inicial, acesse:

```text
http://localhost:8080/?reduce=1
```

### Alternativa com Node.js (exemplo não executado neste ambiente)

Caso prefira servir os arquivos com Node.js, um exemplo comum é:

```bash
npx serve .
```

*(Este comando alternativo não foi executado durante a documentação para evitar instalação externa neste ambiente.)*

### Solução rápida de problemas

- **Porta `8080` já em uso:** troque o número da porta no comando, por exemplo `python -m http.server 8081`, e acesse `http://localhost:8081/`.
- **CEP não preenche automaticamente em `socio.html`:** verifique a conexão com a internet e se o domínio `viacep.com.br` está acessível; os campos de endereço continuam editáveis manualmente.
- **Áudio do samba-enredo não toca no Safari ou iOS:** trata-se de uma limitação conhecida detalhada abaixo (ausência de fallback `.mp3`/`.m4a`).

---

## Limitações e Pendências Conhecidas

A versão atual está publicada no repositório como **site estático (aprovada com ressalvas na rodada de regressão de QA)**. Antes de considerar o portal completo para operação definitiva em produção, acompanhe os pontos abertos abaixo:

1. **Formulários sem backend (persistência local):** os formulários da Home (`index.html`) e de Sócios (`socio.html`) não gravam dados em banco nem enviam registros automaticamente à secretaria. O visitante gera o código localmente e copia ou imprime o resumo para atendimento presencial ou envio pelos canais oficiais.
2. **Compatibilidade de áudio em Safari/iOS:** o samba-enredo está disponível apenas em `assets/audio/samba-enredo.ogg`. É necessário adicionar um arquivo fallback `.mp3` ou `.m4a` nas tags `<audio>` de `index.html` e `carnaval2027.html` para reprodução em dispositivos Apple.
3. **Alinhamento editorial sobre ensaios:** existe divergência pendente de definição da diretoria entre o FAQ (que informa ensaios gratuitos) e o card do plano Sócio-Torcedor em `socio.html` (que indica acesso mediante pagamento).
4. **Conteúdos institucionais pendentes da agremiação:**
   - Substituir o placeholder de CNPJ (`XX.XXX.XXX/XXXX-XX`) em [`privacidade.html`](./privacidade.html).
   - Substituir o vídeo temporário do hero (`assets/hero-avenida.mp4`) por filmagem oficial da escola.
   - Publicar a letra oficial do samba-enredo 2027 quando liberada.
   - Popular a Central de Imprensa em [`imprensa.html`](./imprensa.html) com releases, fotos oficiais e manual de marca.

---

## Canais Oficiais e Créditos

- **Instagram:** [@gresuniaodesepetiba](https://www.instagram.com/gresuniaodesepetiba/)
- **YouTube:** [União de Sepetiba TV](https://www.youtube.com/@Uni%C3%A3odeSepetibaTV)
- **TikTok:** [@g.r.e.s.unio.de.s](https://www.tiktok.com/@g.r.e.s.unio.de.s?_r=1&_t=ZS-96HOAADJyFA)

Desenvolvimento indicado no rodapé do site: [Trinary](https://trinarysolutions.com.br/) e [Hydralabs](https://hydralabs.tech/).
