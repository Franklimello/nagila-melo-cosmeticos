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

O rosa é a cor de identidade e ação. O branco é a base da interface. Tons neutros levemente rosados devem organizar fundos, bordas e textos sem deixar o sistema visualmente carregado.

2. Princípios obrigatórios

Priorizar clareza e usabilidade acima de efeitos visuais.

Usar o rosa forte apenas em ações importantes, seleção e identidade.

Manter bastante espaço em branco.

Não criar textos importantes com baixo contraste.

Não usar mais de uma ação primária por seção.

Manter componentes, espaçamentos e estados consistentes em todo o sistema.

Toda tela deve funcionar em celular, tablet e desktop.

Toda interação deve possuir estados de foco, carregamento, sucesso, vazio e erro quando aplicável.

3. Paleta de cores

3.1 Cor primária — rosa

Token

Cor

Uso recomendado

pink-50

#FFF1F6

Fundos suaves, badges e áreas selecionadas

pink-100

#FFE4EE

Hover em elementos muito claros

pink-200

#FFC9DC

Bordas decorativas e elementos desabilitados

pink-300

#FFA3C2

Ícones e detalhes secundários

pink-400

#FB6F9F

Destaques e gráficos

pink-500

#EC407A

Cor principal da marca

pink-600

#D92F6D

Botão primário e links sobre fundo claro

pink-700

#B91F58

Hover do botão primário

pink-800

#971B4B

Estado pressionado e textos de destaque

pink-900

#7C1B42

Rosa escuro de alto contraste

3.2 Neutros

Token

Cor

Uso recomendado

white

#FFFFFF

Fundo principal, cards e modais

rose-gray-50

#FCF9FA

Fundo geral da aplicação

rose-gray-100

#F7F1F3

Seções alternadas e skeletons

rose-gray-200

#EADFE3

Bordas e divisores

rose-gray-300

#D6C7CC

Bordas de campos desabilitados

rose-gray-500

#786970

Texto secundário

rose-gray-700

#493E43

Texto de apoio com maior contraste

rose-gray-900

#241E21

Títulos e texto principal

3.3 Cores semânticas

Finalidade

Fundo

Cor principal

Texto escuro

Sucesso

#ECFDF3

#16A34A

#166534

Aviso

#FFFBEB

#D97706

#92400E

Erro

#FEF2F2

#DC2626

#991B1B

Informação

#EFF6FF

#2563EB

#1E40AF

As cores semânticas não devem ser substituídas pelo rosa. Erros precisam parecer erros; sucesso precisa parecer sucesso.

3.4 Combinações principais

Fundo da página: rose-gray-50.

Superfícies e cards: white.

Texto principal: rose-gray-900.

Texto secundário: rose-gray-500.

Bordas: rose-gray-200.

Ação primária: pink-600.

Hover primário: pink-700.

Área selecionada: fundo pink-50, texto pink-800 e borda pink-200.

4. Tipografia

4.1 Fontes

Fonte principal: Inter

Usar em toda a aplicação: navegação, formulários, botões, tabelas, cards, títulos e textos. É legível em telas pequenas e adequada para sistemas web.

font-family: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

Fonte opcional para destaque: Playfair Display

Pode ser usada somente em títulos grandes de landing pages, banners institucionais ou campanhas. Não usar em painéis administrativos, tabelas, formulários ou botões.

font-family: "Playfair Display", Georgia, serif;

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

campos e botões: 10px;

cards: 16px;

modais e painéis: 20px;

badges: 9999px;

imagens internas devem acompanhar o raio do componente pai.

Bordas

padrão: 1px solid #EADFE3;

foco: 2px solid #D92F6D;

erro: 1px solid #DC2626.

Sombras

--shadow-sm: 0 1px 2px rgb(36 30 33 / 0.06);
--shadow-md: 0 8px 24px rgb(124 27 66 / 0.08);
--shadow-lg: 0 20px 50px rgb(124 27 66 / 0.12);

Usar sombras com moderação. Cards comuns podem usar apenas borda. Reservar shadow-lg para modais e menus flutuantes.

7. Componentes

7.1 Botão primário

fundo: pink-600;

texto: branco;

altura padrão: 44px;

padding horizontal: 20px;

peso: 600;

hover: pink-700;

pressionado: pink-800;

foco: anel externo rosa com contraste;

desabilitado: opacidade reduzida e cursor bloqueado;

carregando: manter a largura, exibir spinner e impedir novo clique.

7.2 Botão secundário

fundo: branco;

texto: pink-700;

borda: pink-200;

hover: fundo pink-50;

não competir visualmente com o botão primário.

7.3 Botão destrutivo

Usar vermelho, nunca rosa. A exclusão deve exigir confirmação quando não puder ser desfeita.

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

fundo branco;

borda rose-gray-200;

raio de 16px;

padding de 24px no desktop e 16px no mobile;

título, conteúdo e ações devem possuir hierarquia clara;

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
  --color-primary-50: #fff1f6;
  --color-primary-100: #ffe4ee;
  --color-primary-200: #ffc9dc;
  --color-primary-300: #ffa3c2;
  --color-primary-400: #fb6f9f;
  --color-primary-500: #ec407a;
  --color-primary-600: #d92f6d;
  --color-primary-700: #b91f58;
  --color-primary-800: #971b4b;
  --color-primary-900: #7c1b42;

  --color-background: #fcf9fa;
  --color-surface: #ffffff;
  --color-border: #eadfe3;
  --color-text: #241e21;
  --color-text-secondary: #786970;

  --color-success: #16a34a;
  --color-warning: #d97706;
  --color-danger: #dc2626;
  --color-info: #2563eb;

  --radius-control: 10px;
  --radius-card: 16px;
  --radius-modal: 20px;

  --shadow-sm: 0 1px 2px rgb(36 30 33 / 0.06);
  --shadow-md: 0 8px 24px rgb(124 27 66 / 0.08);
  --shadow-lg: 0 20px 50px rgb(124 27 66 / 0.12);

  --font-sans: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-display: "Playfair Display", Georgia, serif;
}

14. Configuração sugerida para Tailwind CSS

Quando a versão do Tailwind usada no projeto aceitar configuração por tema, mapear os tokens anteriores para nomes semânticos:

const colors = {
  primary: {
    50: "#FFF1F6",
    100: "#FFE4EE",
    200: "#FFC9DC",
    300: "#FFA3C2",
    400: "#FB6F9F",
    500: "#EC407A",
    600: "#D92F6D",
    700: "#B91F58",
    800: "#971B4B",
    900: "#7C1B42",
  },
  background: "#FCF9FA",
  surface: "#FFFFFF",
  border: "#EADFE3",
  foreground: "#241E21",
  muted: "#786970",
};

Os componentes devem consumir tokens semânticos, como primary, background e foreground, em vez de espalhar valores hexadecimais pelo código.

15. Regras para agentes de IA

Ao criar ou modificar uma tela, o agente deve:

ler este documento antes de escrever código;

reutilizar componentes existentes antes de criar novos;

não alterar a paleta ou a tipografia sem autorização;

não adicionar gradientes, glassmorphism ou animações chamativas sem necessidade definida;

não usar rosa em mensagens de erro, aviso ou sucesso;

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

A identidade deve ser rosa e branca, mas nunca excessivamente infantil ou saturada. O resultado esperado é uma interface limpa, elegante, acolhedora e profissional, com alto contraste, componentes consistentes e excelente experiência em dispositivos móveis.