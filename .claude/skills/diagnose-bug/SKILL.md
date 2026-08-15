---
name: diagnose-bug
description: Investiga falhas de software de forma reproduzível, encontra a causa raiz e propõe ou implementa uma correção mínima com teste de regressão. Usar quando o usuário relatar erro, comportamento inesperado, falha intermitente, log, stack trace ou funcionalidade que deixou de funcionar.
---

# Diagnosticar antes de corrigir

## Delimitar o problema

1. Registrar comportamento esperado e observado.
2. Identificar ambiente, versão, entrada, frequência e impacto.
3. Ler instruções, arquitetura e código do fluxo afetado.
4. Preservar logs e evidências relevantes sem expor segredos ou dados pessoais.
5. Pedir somente informações que alterem materialmente a investigação.

## Reproduzir

Buscar a menor reprodução confiável. Usar testes existentes, ambiente local ou comandos seguros do projeto. Não realizar experimentos destrutivos em produção.

Quando a reprodução não for possível, separar fatos observados de hipóteses e indicar a evidência necessária para confirmar cada hipótese.

## Investigar

1. Seguir o fluxo da entrada até a falha.
2. Comparar caminhos que funcionam e que falham.
3. Verificar mudanças recentes, contratos, estado, concorrência e dependências.
4. Instrumentar temporariamente apenas quando necessário, evitando registrar conteúdo sensível.
5. Confirmar a causa raiz antes de propor mudanças amplas.

Não mascarar o problema com repetição infinita, captura genérica de exceção, valor padrão silencioso ou desativação de validação.

## Corrigir

Se o usuário pediu implementação:

- aplicar a menor correção que trate a causa;
- manter padrões e contratos do projeto;
- criar teste que falhe antes e passe depois;
- remover instrumentação temporária;
- verificar efeitos colaterais e fluxos relacionados.

Se o pedido foi somente diagnóstico, não editar arquivos.

## Verificar e entregar

Executar testes direcionados e validações relacionadas. Informar causa raiz, evidências, correção, teste de regressão e qualquer risco ou limitação restante. Nunca declarar resolvido sem uma verificação compatível com o problema.
