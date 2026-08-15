---
name: review-codebase
description: Revisa código, alterações locais, commits ou pull requests para identificar bugs, regressões, vulnerabilidades, incompatibilidades e testes ausentes. Usar quando o usuário pedir revisão de código, validação de alterações, análise antes de commit ou avaliação de qualidade sem solicitar implementação direta.
---

# Revisar código com evidências

## Preparar a revisão

1. Confirmar o alvo: arquivos, diff local, commit, branch ou pull request.
2. Ler as instruções do repositório e os arquivos relevantes de configuração.
3. Detectar linguagem, framework, gerenciador de pacotes e comandos de validação existentes.
4. Preservar alterações não relacionadas já presentes no diretório de trabalho.
5. Entender os contratos afetados, incluindo chamadores, consumidores, tipos, banco de dados e APIs.

## Examinar

Priorizar problemas que possam alterar comportamento ou causar falhas:

- lógica incorreta, estados impossíveis e condições de corrida;
- regressões e quebra de compatibilidade;
- autenticação, autorização, validação e exposição de dados;
- tratamento de erro, repetição, timeout e idempotência;
- consultas ineficientes, vazamentos de recursos e gargalos evidentes;
- migrações, contratos ou configurações inconsistentes;
- testes ausentes para comportamentos críticos modificados.

Executar testes, análise estática ou compilação somente quando forem seguros e relevantes. Não transformar uma revisão em uma refatoração ampla.

## Classificar achados

Usar estas prioridades:

- **Crítico:** perda de dados, vulnerabilidade explorável, indisponibilidade ou quebra inevitável.
- **Alto:** bug provável em fluxo importante ou regressão significativa.
- **Médio:** problema real com impacto limitado ou dependente de condição específica.
- **Baixo:** melhoria válida, mas sem risco funcional imediato.

Para cada achado, informar:

1. prioridade;
2. arquivo e localização;
3. comportamento observado;
4. cenário em que falha;
5. correção recomendada.

Não relatar preferências puramente estéticas, problemas sem evidência ou hipóteses apresentadas como fatos.

## Entregar

Apresentar primeiro os achados, em ordem de gravidade. Depois listar dúvidas ou premissas e concluir com um resumo curto dos riscos e das validações executadas.

Quando não houver problemas relevantes, dizer isso explicitamente e mencionar qualquer limitação da revisão. Não editar arquivos quando o pedido for somente revisar.
