# Sol de Dendê — Cozinha da Bahia

Projeto fictício de site institucional para restaurante na Barra, Salvador — BA.
O objetivo é praticar HTML5, CSS3, mobile first, media queries, Flexbox/Grid e um pouco de JavaScript.

## Como abrir

1. Extraia a pasta `sol-de-dende`.
2. Abra a pasta no Visual Studio Code.
3. Abra `index.html` no navegador (ou use a extensão Live Server).
4. As fotos e as fontes são carregadas de serviços externos; é necessária conexão com a internet para visualizá-las.

## Estrutura

```text
sol-de-dende/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    └── icons/
        └── favicon.svg
```

## Identidade visual

- Marca fictícia: Sol de Dendê — Cozinha da Bahia.
- Cores principais: areia (`#f7f0e5`), terracota (`#b94d2c`), verde-folha (`#405b46`), amarelo-sol (`#e4a747`) e cacau (`#2d211b`).
- Títulos: Fraunces.
- Textos e navegação: Manrope.
- As fontes são servidas pelo Google Fonts e suas famílias possuem licenças abertas adequadas a projetos comerciais. Confira os termos atuais antes de utilizar em um projeto de cliente.
- O favicon é um SVG autoral do próprio projeto. Para adicionar novos ícones, o [Lucide](https://lucide.dev/icons) oferece arquivos SVG sob licença ISC (alguns ícones derivados do Feather são MIT).

## Imagens e créditos

As fotografias usadas como demonstração vêm do Pexels e são carregadas diretamente do CDN do serviço:

- Carne de sol — Caio Niceas: https://www.pexels.com/pt-br/foto/delicioso-prato-brasileiro-de-carne-de-sol-com-guarnicao-37017289/
- Moqueca — Kamila Pompeu: https://www.pexels.com/photo/traditional-brazilian-moqueca-spread-on-wooden-table-32252190/
- Caipirinha — Marcelo Verfe: https://www.pexels.com/photo/photo-of-a-caipirinha-drink-and-limes-13059626/
- Cocada — Fahim Shizan: https://www.pexels.com/photo/close-up-of-traditional-brazilian-sweet-cocada-34682283/

O Pexels permite o uso de conteúdo sob sua licença em projetos pessoais e comerciais, sujeito às restrições descritas nos termos. Consulte a licença e a página individual de cada foto antes de publicar. Para um restaurante real, prefira fotografias dos pratos efetivamente servidos.

## Recursos de estudo aplicados

### HTML5
- `header`, `nav`, `main`, `section`, `article` e `footer` para estrutura semântica.
- Hierarquia de títulos `h1`, `h2` e `h3`.
- Links internos por âncoras (`href="#cardapio"`).
- Imagens com `alt`, `width`, `height`, `srcset`, `sizes`, `loading` e `decoding`.
- Botões reais para ações, `aria-label`, `aria-controls`, `aria-expanded` e `aria-pressed`.

### CSS3
- Reset universal com `*`, `margin`, `padding` e `box-sizing`.
- Variáveis globais em `:root` para cores, fontes, largura e sombras.
- Box model, padding, margin, border, border-radius e box-shadow.
- Flexbox no cabeçalho, navegação, filtros e alinhamentos.
- CSS Grid nas grades dos pratos e seções.
- Pseudo-elementos `::after` e `::before` em elementos decorativos.
- Gradientes em cartões ilustrativos.
- `object-fit: cover` para as fotografias.
- Media queries mobile first em 640px, 768px, 1024px e 1280px.
- `:focus-visible` e `prefers-reduced-motion` para acessibilidade.

### JavaScript
- `querySelector` e `querySelectorAll` para selecionar elementos.
- `addEventListener` para eventos de clique e teclado.
- `classList.toggle` para abrir e fechar o menu mobile.
- `dataset` para ler a categoria de cada prato.
- `hidden` para filtrar os cartões do cardápio.
- `aria-expanded` e `aria-pressed` para refletir o estado da interface.

## Observações do protótipo

- O restaurante, a marca, os textos, os produtos, os valores e os dados de visita são fictícios.
- Os preços estão no código apenas para dar realismo ao projeto de portfólio.
- Não há delivery, carrinho ou checkout. O site conduz o visitante ao cardápio e à informação de visita presencial.
- O link do mapa aponta para a região geral da Barra, não para um endereço comercial real.
- A seção de horários informa que o visitante deve consultar os canais antes da visita porque nenhum horário real foi fornecido.
- As fotografias são referências de apresentação e não representam necessariamente os pratos do restaurante fictício.
