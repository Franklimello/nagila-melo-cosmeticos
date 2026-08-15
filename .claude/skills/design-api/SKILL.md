---
name: design-api
description: Projeta ou revisa APIs REST, GraphQL, RPC, webhooks e integrações, cobrindo contratos, validação, autenticação, erros, paginação, idempotência e evolução. Usar quando o usuário pedir endpoints, integração entre sistemas, especificação de API ou revisão de contrato de comunicação.
---

# Projetar APIs consistentes

## Entender o contexto

1. Ler arquitetura, convenções e APIs existentes no projeto.
2. Identificar consumidores, casos de uso, dados, permissões e restrições operacionais.
3. Detectar o estilo adotado: REST, GraphQL, RPC, eventos ou webhook.
4. Reutilizar padrões existentes quando forem adequados.
5. Não inventar requisitos de negócio; registrar premissas quando faltarem informações.

## Definir o contrato

Especificar, conforme aplicável:

- operação, rota ou tópico;
- objetivo e atores autorizados;
- parâmetros, corpo e tipos;
- validações e limites;
- resposta de sucesso;
- modelo de erro consistente;
- autenticação e autorização por recurso;
- paginação, filtro e ordenação;
- idempotência, repetição e concorrência;
- versionamento e compatibilidade;
- exemplos mínimos de requisição e resposta.

Para webhooks e eventos, incluir assinatura, prevenção de replay, tentativas, ordenação e deduplicação.

## Avaliar implementação

Considerar:

- transações e consistência dos dados;
- índices e custo das consultas;
- rate limiting, timeout e cancelamento;
- cache e invalidação;
- observabilidade sem registrar segredos;
- documentação e testes de contrato;
- impacto em clientes existentes.

Aplicar padrões do framework detectado sem tornar a proposta dependente de uma tecnologia quando não for necessário.

## Entregar

Apresentar uma tabela compacta das operações, seguida dos esquemas, regras de segurança, erros e exemplos. Separar claramente decisões confirmadas, premissas e pontos que exigem escolha do usuário.

Implementar somente quando solicitado. Ao implementar, adicionar validação, autorização e testes relevantes; não criar apenas a rota nominal.
