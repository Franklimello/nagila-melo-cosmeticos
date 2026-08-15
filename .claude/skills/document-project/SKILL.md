---
name: document-project
description: Cria ou atualiza documentação técnica baseada no comportamento real do código, incluindo README, guias de execução, arquitetura, APIs, decisões e runbooks. Usar quando o usuário pedir documentação, explicação do projeto, instruções de instalação ou atualização de documentos após mudanças no código.
---

# Documentar a partir da fonte real

## Descobrir

1. Confirmar público, objetivo e tipo de documento solicitado.
2. Ler o código, configurações, scripts e documentação existente relacionados.
3. Detectar comandos reais de instalação, execução, teste, build e deploy.
4. Verificar nomes, portas, variáveis e caminhos diretamente nas fontes do projeto.
5. Tratar o código e a configuração atual como fonte principal; sinalizar divergências encontradas.

## Escrever

Produzir documentação clara e executável:

- começar pelo objetivo e pelo caminho mais comum;
- usar comandos que existam no projeto;
- explicar pré-requisitos e variáveis sem revelar valores secretos;
- separar desenvolvimento, teste e produção;
- incluir exemplos pequenos e verificáveis;
- usar links relativos para arquivos do repositório;
- registrar limitações e decisões não óbvias;
- evitar repetir detalhes triviais que o código já torna evidente.

Para documentação de API, manter contratos e exemplos alinhados à implementação. Para arquitetura, mostrar componentes e relações relevantes sem inventar infraestrutura.

## Atualizar

Preservar estrutura e tom existentes quando forem adequados. Alterar apenas as partes afetadas. Remover conteúdo obsoleto somente após confirmar que não descreve um fluxo ainda suportado.

Nunca incluir tokens, senhas, chaves, dados pessoais ou conteúdo de arquivos secretos. Usar placeholders claramente identificados.

## Verificar

1. Conferir comandos e referências contra o projeto.
2. Verificar links e nomes de arquivos quando possível.
3. Confirmar que exemplos não sugerem operações destrutivas sem aviso.
4. Revisar o diff para evitar mudanças não relacionadas.

## Entregar

Resumir os documentos criados ou atualizados, as fontes utilizadas e qualquer informação que permaneça pendente de confirmação.
