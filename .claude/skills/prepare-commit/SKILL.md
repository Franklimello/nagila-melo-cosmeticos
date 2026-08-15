---
name: prepare-commit
description: Prepara alterações para commit com revisão do diff, separação lógica, validações e mensagem consistente, preservando trabalho não relacionado. Usar quando o usuário pedir organização de mudanças, mensagem de commit, criação de commit ou preparação para pull request.
---

# Preparar commits intencionais

## Inspecionar

1. Ler as instruções do repositório e convenções de commit.
2. Verificar branch, status e diff sem modificar arquivos.
3. Identificar alterações preexistentes, geradas e não relacionadas.
4. Confirmar o escopo que pertence à tarefa atual.
5. Procurar segredos, arquivos temporários, artefatos grandes e configurações locais.

Nunca presumir que todas as alterações do diretório pertencem ao mesmo trabalho.

## Organizar

Propor commits pequenos e coerentes quando houver mudanças independentes. Cada commit deve representar uma intenção compreensível e manter o repositório em estado utilizável quando possível.

Não usar adição indiscriminada de todos os arquivos. Selecionar caminhos explicitamente quando o usuário autorizar a criação do commit.

## Validar

Executar testes, lint, checagem de tipos ou build relevantes conforme o projeto e o tamanho da mudança. Revisar o diff final e confirmar que não há:

- credenciais ou dados pessoais;
- logs de depuração esquecidos;
- arquivos gerados indevidos;
- mudanças acidentais de formatação;
- dependências ou lockfiles inconsistentes.

## Mensagem

Seguir o padrão existente. Na ausência de padrão, usar assunto curto no imperativo e corpo somente quando precisar explicar motivação, impacto ou decisão não óbvia.

Não alegar testes que não foram executados.

## Limites de ação

Preparar e sugerir não significa executar. Não criar commit, alterar histórico, fazer push ou abrir pull request sem solicitação explícita. Nunca usar comandos destrutivos para descartar trabalho existente.

## Entregar

Informar arquivos incluídos, validações realizadas, mensagem proposta ou aplicada e mudanças que ficaram deliberadamente de fora.
