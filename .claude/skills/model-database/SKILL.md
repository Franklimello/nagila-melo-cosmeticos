---
name: model-database
description: Modela, revisa e evolui bancos SQL ou NoSQL, incluindo entidades, relações, restrições, índices, consultas e migrações seguras. Usar quando o usuário pedir modelagem de dados, criação de tabelas, schema Prisma ou ORM, melhoria de consultas, migração ou análise de integridade.
---

# Modelar dados com integridade

## Compreender o domínio

1. Ler modelos, migrações, consultas e regras de negócio existentes.
2. Identificar entidades, ciclo de vida, propriedade dos dados e limites de consistência.
3. Distinguir requisitos confirmados de suposições.
4. Detectar banco, ORM, convenções de nomes e estratégia de migração já usados.
5. Considerar volume, crescimento, padrões de leitura e escrita e necessidade de auditoria.

## Projetar

Definir conforme o tipo de banco:

- identificadores e chaves naturais ou substitutas;
- atributos, tipos, nulabilidade e valores padrão;
- relações, cardinalidade e ações de exclusão;
- unicidade, checks e integridade referencial;
- índices orientados às consultas reais;
- timestamps, auditoria, soft delete e retenção quando necessários;
- isolamento por organização ou usuário;
- estratégia para concorrência e transações.

Evitar normalização ou desnormalização sem relacioná-la a um caso de uso concreto.

## Planejar evolução

Para mudanças em dados existentes:

1. avaliar compatibilidade com versões atuais da aplicação;
2. separar expansão, preenchimento e remoção quando necessário;
3. planejar backfill, duração, locks e reversão;
4. manter leitura e escrita compatíveis durante o rollout;
5. prever validação de integridade antes e depois.

Não executar migrações em produção, apagar colunas ou dados, redefinir banco ou aplicar comandos destrutivos sem autorização explícita e alvo confirmado.

## Verificar

Validar modelos e migrações com as ferramentas existentes. Revisar consultas críticas, planos ou índices quando houver evidência disponível. Adicionar testes para restrições e transações importantes.

## Entregar

Apresentar entidades e relações, justificativas, índices, riscos, plano de migração e rollback. Ao implementar, listar comandos gerados, mas não presumir autorização para executá-los em produção.
