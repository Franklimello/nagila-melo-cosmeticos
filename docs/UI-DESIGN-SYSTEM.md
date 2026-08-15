UI Design System

Este documento define o padrão visual e as regras de interface do projeto. Ele deve ser seguido por desenvolvedores, designers, agentes de IA e revisores durante a criação ou alteração do frontend.

1. Objetivo visual

A interface deve transmitir:

modernidade;

confiança;

simplicidade;

leveza;

boa organização;

facilidade de uso.

O dourado é a cor de identidade e destaque (links, hover, seleção). A tinta escura é a cor de ação primária (botões). O branco quente é a base da interface. Tons neutros quentes devem organizar fundos, bordas e textos sem deixar o sistema visualmente carregado. A identidade é editorial: tipografia serifada em títulos, cantos retos, pouca sombra.

2. Princípios obrigatórios

Priorizar clareza e usabilidade acima de efeitos visuais.

Usar o dourado de destaque apenas em seleção, hover e identidade — a ação primária (botões) usa a tinta escura, não o dourado.

Manter bastante espaço em branco.

Não criar textos importantes com baixo contraste.

Não usar mais de uma ação primária por seção.

Manter componentes, espaçamentos e estados consistentes em todo o sistema.

Toda tela deve funcionar em celular, tablet e desktop.

Toda interação deve possuir estados de foco, carregamento, sucesso, vazio e erro quando aplicável.

3. Paleta de cores

3.1 Cor de destaque — dourado (escala primary)

Esta escala é usada em hover, links, seleção e identidade — não é a cor de preenchimento dos botões primários (ver 3.4).

Token

Cor

Uso recomendado

primary-50

oklch(97% 0.02 75)

Fundos suaves, badges e áreas selecionadas

primary-100

oklch(94% 0.03 75)

Hover em elementos muito claros

primary-200

oklch(88% 0.05 75)

Bordas decorativas e elementos desabilitados

primary-300

oklch(78% 0.07 75)

Ícones e detalhes secundários

primary-400

oklch(65% 0.09 75)

Destaques e gráficos

primary-500

oklch(55% 0.10 75)

Cor de destaque intermediária

primary-600

oklch(45% 0.09 75)

Dourado de identidade — links e estado ativo sobre fundo claro

primary-700

oklch(38% 0.08 75)

Hover sobre elementos dourados

primary-800

oklch(30% 0.07 75)

Estado pressionado e textos de destaque

primary-900

oklch(22% 0.05 75)

Dourado escuro de alto contraste

3.2 Neutros

Token

Cor

Uso recomendado

card

oklch(99% 0.005 80)

Fundo principal, cards e modais

rose-gray-50

oklch(98% 0.01 80)

Fundo geral da aplicação

rose-gray-100

oklch(96% 0.015 75)

Seções alternadas e skeletons

rose-gray-200

oklch(90% 0.015 75)

Bordas e divisores

rose-gray-300

oklch(82% 0.015 72)

Bordas de campos desabilitados

rose-gray-500

oklch(45% 0.01 60)

Texto secundário

rose-gray-700

oklch(32% 0.01 60)

Texto de apoio com maior contraste

rose-gray-900

oklch(20% 0.01 60)

Títulos, texto principal e tinta dos botões primários

3.3 Cores semânticas

Finalidade

Fundo

Cor principal

Texto escuro

Sucesso

oklch(92% 0.06 150)

oklch(45% 0.12 150)

oklch(35% 0.09 150)

Aviso

oklch(92% 0.06 85)

oklch(50% 0.13 75)

oklch(40% 0.09 75)

Erro

oklch(93% 0.05 25)

oklch(57% 0.22 25)

oklch(35% 0.18 25)

Informação

oklch(93% 0.04 250)

oklch(50% 0.15 250)

oklch(40% 0.12 250)

As cores semânticas não devem ser substituídas pelo dourado de destaque. Erros precisam parecer erros; sucesso precisa parecer sucesso. O aviso reaproveita a mesma faixa de matiz do dourado (75) porque é assim que o handoff de design definiu o status "a caminho" nos pedidos — mesmo assim, mantenha aviso e destaque semanticamente distintos no restante da interface.

3.4 Combinações principais

Fundo da página: rose-gray-50.

Superfícies e cards: card (oklch(99% 0.005 80), quase branco).

Texto principal: rose-gray-900.

Texto secundário: rose-gray-500.

Bordas: rose-gray-200.

Ação primária (preenchimento de botão): rose-gray-900 (tinta escura) com texto rose-gray-50 — não o dourado. O dourado (primary-600) é reservado para links, hover e seleção.

Hover do botão primário: rose-gray-700.

Área selecionada / nav ativo: fundo primary-50, texto primary-800 e borda primary-200.

4. Tipografia

4.1 Fontes

Fonte principal (corpo/UI): Jost

Usar em navegação, formulários, botões, tabelas, corpo de texto e legendas. Sem-serifa, leve, com bom letter-spacing — legível em telas pequenas.

font-family: "Jost", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

Fonte de títulos (heading): Cormorant Garamond

Diferente da regra anterior (que reservava a serifada só para landing pages), esta serifada agora carrega TODOS os títulos da aplicação — display, H1–H4, títulos de card, de modal e de página — não só banners de marketing. Não usar em botões, tabelas, formulários ou texto corrido.

font-family: "Cormorant Garamond", Georgia, serif;

4.2 Pesos permitidos

400: textos e descrições;

500: labels, links e itens de navegação;

600: botões, subtítulos e títulos de cards;

700: títulos de página e destaques;

800: somente em grandes chamadas de marketing.

Evitar peso 300, pois pode prejudicar a leitura. Evitar usar 800 e 900 em interfaces operacionais.

4.3 Escala tipográfica

Estilo

Desktop

Mobile

Peso

Altura de linha

Display

48px

36px

700

1.1

H1

36px

30px

700

1.2

H2

30px

24px

700

1.25

H3

24px

20px

600

1.3

H4

20px

18px

600

1.4

Corpo grande

18px

17px

400

1.6

Corpo

16px

16px

400

1.5

Corpo pequeno

14px

14px

400

1.45

Legenda

12px

12px

500

1.4

Textos comuns nunca devem ter menos de 14px. O tamanho de 12px é reservado para legendas, metadados e badges.

5. Espaçamento e layout

Usar uma escala baseada em múltiplos de quatro:

Token

Valor

Exemplo de uso

space-1

4px

Pequeno ajuste interno

space-2

8px

Espaço entre ícone e texto

space-3

12px

Espaço interno compacto

space-4

16px

Espaço padrão entre elementos

space-5

20px

Padding de campos e cards compactos

space-6

24px

Padding padrão de cards

space-8

32px

Separação entre grupos

space-10

40px

Separação entre blocos

space-12

48px

Separação entre seções

space-16

64px

Seções de landing page

Container

largura máxima: 1280px;

centralizado horizontalmente;

padding lateral desktop: 32px;

padding lateral tablet: 24px;

padding lateral mobile: 16px.

Grid responsivo

mobile: 1 coluna;

tablet: 2 colunas quando houver espaço suficiente;

desktop: até 3 ou 4 colunas, dependendo do conteúdo;

usar gap: 24px como padrão entre cards.

6. Bordas, raios e sombras

Raios

Identidade editorial: cantos retos em praticamente todo o sistema.

campos e botões: 0px;

cards: 0px;

modais e painéis: 0px;

badges e avatares: 9999px (exceção deliberada — círculos permanecem, como os ícones circulares de benefícios do handoff de design).

imagens internas devem acompanhar o raio do componente pai.

Bordas

padrão: 1px solid oklch(90% 0.015 75);

foco: 2px solid oklch(45% 0.09 75);

erro: 1px solid oklch(57% 0.22 25).

Sombras

--shadow-sm: 0 1px 2px rgb(32 26 22 / 0.04);
--shadow-md: 0 4px 16px rgb(32 26 22 / 0.06);
--shadow-lg: 0 12px 32px rgb(32 26 22 / 0.09);

Usar sombras com moderação — mais ainda do que antes. A superfície editorial separa conteúdo principalmente por borda, não por sombra. Cards comuns não usam sombra alguma. Reservar shadow-md/lg apenas para camadas flutuantes que precisam de alguma indicação de profundidade (menus, dropdowns, modais).

7. Componentes

7.1 Botão primário

fundo: rose-gray-900 (tinta escura, não o dourado);

texto: rose-gray-50 (branco quente);

altura padrão: 44px;

padding horizontal: 20px;

peso: 600, caixa-alta, letter-spacing generoso (identidade editorial);

hover: rose-gray-700;

pressionado: rose-gray-900 com leve redução de opacidade;

foco: anel externo dourado (primary-600) com contraste;

desabilitado: opacidade reduzida e cursor bloqueado;

carregando: manter a largura, exibir spinner e impedir novo clique.

7.2 Botão secundário

fundo: card (quase branco);

texto: primary-700 (dourado);

borda: primary-200;

hover: fundo primary-50;

não competir visualmente com o botão primário.

7.3 Botão destrutivo

Usar vermelho, nunca o dourado de destaque. A exclusão deve exigir confirmação quando não puder ser desfeita.

7.4 Campos de formulário

altura mínima: 44px;

fundo: branco;

borda padrão: rose-gray-200;

texto: rose-gray-900;

placeholder: rose-gray-500;

label sempre visível acima do campo;

mensagem de ajuda abaixo do campo;

mensagem de erro específica, sem depender apenas da cor;

foco com borda pink-600 e anel externo suave;

não usar o placeholder como substituto do label.

7.5 Cards

fundo card (quase branco);

borda rose-gray-200;

raio de 0px (canto reto — a separação vem da borda, não de sombra ou curva);

título em Cormorant Garamond, conteúdo e ações devem possuir hierarquia clara;

padding de 24px no desktop e 16px no mobile;

cards clicáveis precisam de hover, foco e cursor adequados.

7.6 Navegação

item ativo: fundo pink-50, texto pink-800 e ícone pink-600;

item inativo: texto rose-gray-700;

hover: fundo rose-gray-100;

no mobile, priorizar menu inferior para até cinco destinos principais ou menu lateral recolhível para sistemas administrativos.

7.7 Modais

largura adequada ao conteúdo, sem ocupar a tela inteira no desktop;

cabeçalho com título e fechamento;

ações alinhadas à direita no desktop e empilhadas no mobile;

bloquear interação com o conteúdo atrás do modal;

permitir fechamento com Esc, exceto em operações críticas em andamento;

manter o foco preso dentro do modal enquanto estiver aberto.

7.8 Tabelas

cabeçalho com fundo rose-gray-50;

linhas com altura mínima de 48px;

divisores discretos;

números alinhados à direita quando comparáveis;

no mobile, permitir rolagem horizontal ou converter registros em cards;

sempre fornecer estado vazio e estado de carregamento.

7.9 Badges

formato arredondado;

fonte de 12px e peso 600;

usar cores semânticas para status;

não depender apenas da cor: incluir texto ou ícone compreensível.

8. Ícones e imagens

biblioteca recomendada: Lucide React;

tamanho comum: 20px;

tamanho compacto: 16px;

usar traço consistente em toda a aplicação;

não misturar várias bibliotecas de ícones;

ícones sem texto devem possuir aria-label ou texto acessível;

imagens devem ter proporção definida para evitar mudanças no layout durante o carregamento.

9. Estados obrigatórios das telas

Toda funcionalidade que consulta ou modifica dados deve prever:

carregamento inicial;

carregamento de ação;

conteúdo carregado;

lista vazia;

erro recuperável;

erro de validação;

falta de permissão;

ausência de conexão, quando relevante;

sucesso da operação.

Skeletons devem acompanhar aproximadamente a estrutura real do conteúdo. Não usar apenas um spinner central em telas com muitos elementos.

10. Acessibilidade

seguir WCAG 2.2 nível AA;

manter contraste mínimo de 4.5:1 para textos comuns;

manter contraste mínimo de 3:1 para textos grandes e elementos gráficos essenciais;

permitir navegação completa por teclado;

exibir foco visível em todos os elementos interativos;

garantir área de toque mínima de 44 × 44px;

usar HTML semântico antes de adicionar ARIA;

associar labels aos campos;

informar erros de maneira textual;

respeitar prefers-reduced-motion;

não comunicar informação somente por cor.

11. Movimento e transições

duração rápida: 150ms;

duração padrão: 200ms;

duração de painéis e modais: até 300ms;

curva recomendada: ease-out ao entrar e ease-in ao sair;

evitar animações decorativas repetitivas;

não animar propriedades que causem travamento quando transform e opacity forem suficientes.

12. Responsividade

Breakpoints recomendados:

Nome

Largura mínima

sm

640px

md

768px

lg

1024px

xl

1280px

2xl

1536px

Desenvolver com abordagem mobile-first. A interface não deve depender de hover para revelar ações essenciais.

13. Tokens CSS recomendados

:root {
  --color-primary-50: oklch(97% 0.02 75);
  --color-primary-100: oklch(94% 0.03 75);
  --color-primary-200: oklch(88% 0.05 75);
  --color-primary-300: oklch(78% 0.07 75);
  --color-primary-400: oklch(65% 0.09 75);
  --color-primary-500: oklch(55% 0.10 75);
  --color-primary-600: oklch(45% 0.09 75);
  --color-primary-700: oklch(38% 0.08 75);
  --color-primary-800: oklch(30% 0.07 75);
  --color-primary-900: oklch(22% 0.05 75);

  --color-background: oklch(98% 0.01 80);
  --color-surface: oklch(99% 0.005 80);
  --color-border: oklch(90% 0.015 75);
  --color-text: oklch(20% 0.01 60);
  --color-text-secondary: oklch(45% 0.01 60);

  /* Botão primário: tinta escura (mesmo valor de --color-text), não o dourado. */
  --color-action-primary: oklch(20% 0.01 60);

  --color-success: oklch(45% 0.12 150);
  --color-warning: oklch(50% 0.13 75);
  --color-danger: oklch(57% 0.22 25);
  --color-info: oklch(50% 0.15 250);

  --radius-control: 0px;
  --radius-card: 0px;
  --radius-modal: 0px;

  --shadow-sm: 0 1px 2px rgb(32 26 22 / 0.04);
  --shadow-md: 0 4px 16px rgb(32 26 22 / 0.06);
  --shadow-lg: 0 12px 32px rgb(32 26 22 / 0.09);

  --font-sans: "Jost", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-display: "Cormorant Garamond", Georgia, serif;
}

14. Configuração sugerida para Tailwind CSS

Quando a versão do Tailwind usada no projeto aceitar configuração por tema, mapear os tokens anteriores para nomes semânticos:

const colors = {
  primary: {
    50: "oklch(97% 0.02 75)",
    100: "oklch(94% 0.03 75)",
    200: "oklch(88% 0.05 75)",
    300: "oklch(78% 0.07 75)",
    400: "oklch(65% 0.09 75)",
    500: "oklch(55% 0.10 75)",
    600: "oklch(45% 0.09 75)",
    700: "oklch(38% 0.08 75)",
    800: "oklch(30% 0.07 75)",
    900: "oklch(22% 0.05 75)",
  },
  background: "oklch(98% 0.01 80)",
  surface: "oklch(99% 0.005 80)",
  border: "oklch(90% 0.015 75)",
  foreground: "oklch(20% 0.01 60)",
  muted: "oklch(45% 0.01 60)",
};

// O preenchimento do botão primário (ação) usa `foreground`
// (tinta escura), não a escala `primary` — o dourado é reservado
// para links, hover e seleção. Ver §3.4 e §7.1.

Os componentes devem consumir tokens semânticos, como primary, background e foreground, em vez de espalhar valores hexadecimais pelo código.

15. Regras para agentes de IA

Ao criar ou modificar uma tela, o agente deve:

ler este documento antes de escrever código;

reutilizar componentes existentes antes de criar novos;

não alterar a paleta ou a tipografia sem autorização;

não adicionar gradientes, glassmorphism ou animações chamativas sem necessidade definida;

não usar o dourado de destaque em mensagens de erro, aviso ou sucesso;

implementar todos os estados relevantes da interface;

validar a interface em viewport mobile e desktop;

preservar acessibilidade, contraste e navegação por teclado;

usar tokens do tema em vez de cores soltas;

evitar duplicação de estilos e componentes.

16. Checklist de revisão de UI

A tela segue a paleta definida.

Há apenas uma ação primária por seção.

Títulos e textos seguem a hierarquia tipográfica.

Espaçamentos usam a escala do design system.

Campos possuem label, ajuda e erro quando necessário.

Os estados de loading, vazio, erro e sucesso foram implementados.

O foco de teclado está visível.

O contraste é suficiente.

A tela funciona em mobile e desktop.

Botões e áreas clicáveis possuem pelo menos 44 × 44px.

Não existem valores de cor espalhados fora dos tokens do tema.

Componentes existentes foram reutilizados.

17. Direção resumida

A identidade deve ser dourada e branco-quente, editorial — tipografia serifada em títulos, cantos retos, pouca sombra, letter-spacing generoso em caixa-alta nos CTAs — mas nunca exagerada ou espalhafatosa. O resultado esperado é uma interface elegante, luxuosa, acolhedora e profissional, com alto contraste, componentes consistentes e excelente experiência em dispositivos móveis.

18. Histórico

Esta identidade (dourado/oklch, Cormorant Garamond + Jost, cantos retos) substitui a identidade anterior (rosa/branco, Inter + Playfair Display, cantos arredondados 10–20px) a partir do handoff de design `Conta.dc.html` (projeto "Nagilamelo project options" em claude.ai/design), migrada em todo o projeto por decisão explícita do time.