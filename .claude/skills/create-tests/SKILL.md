---
name: create-tests
description: Planeja, cria e melhora testes unitários, de integração, contrato e ponta a ponta, priorizando comportamento, riscos e regressões reais. Usar quando o usuário pedir testes, cobertura de uma funcionalidade, reprodução automatizada de bug ou validação antes de release.
---

# Criar testes úteis e estáveis

## Preparar

1. Ler as instruções e o código sob teste.
2. Detectar framework, comandos, padrões, fixtures e convenções existentes.
3. Identificar comportamento público, riscos e fronteiras do sistema.
4. Escolher o nível mais barato que prove o comportamento necessário.
5. Evitar adicionar um novo framework quando o projeto já possui solução adequada.

## Selecionar casos

Cobrir de forma proporcional:

- caminho principal;
- limites e entradas inválidas;
- erros de dependências e timeouts;
- autenticação e autorização;
- estados anteriores que geraram regressão;
- concorrência, idempotência ou transação quando relevantes;
- contratos com banco, API, fila ou sistema de arquivos.

Não buscar porcentagem de cobertura sem considerar o valor dos cenários.

## Implementar

- testar resultados observáveis, não detalhes internos frágeis;
- manter testes determinísticos e independentes;
- controlar relógio, aleatoriedade e identificadores quando necessário;
- evitar rede externa e serviços reais em testes comuns;
- reutilizar helpers existentes sem esconder a intenção do teste;
- dar nomes que descrevam condição e resultado;
- garantir limpeza de dados e recursos.

Não alterar código de produção apenas para fazer um teste passar sem confirmar que a mudança é correta. Se descobrir um bug, informar antes de ampliar o escopo.

## Verificar

Executar primeiro os novos testes, depois a suíte relacionada e, quando viável, os validadores gerais. Confirmar que o teste de regressão realmente falharia sem a correção quando isso puder ser demonstrado com segurança.

## Entregar

Resumir comportamentos cobertos, comandos executados, resultados e lacunas conhecidas. Distinguir testes não executados de testes aprovados.
