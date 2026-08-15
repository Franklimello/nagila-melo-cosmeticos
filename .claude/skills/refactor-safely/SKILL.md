---
name: refactor-safely
description: Refatora código com mudanças pequenas e verificáveis, preservando comportamento, contratos públicos e dados existentes. Usar quando o usuário pedir reorganização, simplificação, redução de duplicação, melhoria de legibilidade, separação de responsabilidades ou modernização sem mudança funcional intencional.
---

# Refatorar com segurança

## Estabelecer o contrato

1. Ler as instruções e padrões do projeto.
2. Identificar o comportamento que deve permanecer igual.
3. Mapear APIs públicas, formatos de dados, eventos, efeitos colaterais e consumidores.
4. Localizar testes existentes e executar uma linha de base quando viável.
5. Explicitar qualquer comportamento ambíguo antes de alterá-lo.

## Planejar

Dividir o trabalho em etapas pequenas e reversíveis. Preferir a menor alteração que resolva o problema apresentado.

Evitar, sem necessidade comprovada:

- trocar bibliotecas ou frameworks;
- renomear APIs públicas;
- mudar esquemas ou formatos persistidos;
- misturar correções funcionais com reorganização;
- reformatar arquivos não relacionados;
- criar abstrações usadas uma única vez.

## Implementar

1. Preservar convenções, arquitetura e gerenciador de pacotes existentes.
2. Manter compatibilidade ou documentar claramente a quebra solicitada.
3. Adicionar testes de caracterização quando o comportamento atual não estiver protegido.
4. Refatorar incrementalmente e validar após cada grupo lógico de mudanças.
5. Remover código morto somente após confirmar que não possui consumidores dinâmicos ou externos.

Não executar migrações destrutivas, apagar dados ou alterar infraestrutura sem autorização explícita.

## Verificar

Executar os validadores apropriados disponíveis no projeto, como:

- testes direcionados e suíte relacionada;
- checagem de tipos;
- lint e formatação configurados;
- compilação ou build;
- inspeção final do diff.

Se uma validação não puder ser executada, informar exatamente qual e por quê.

## Entregar

Resumir o que foi simplificado, quais contratos foram preservados, quais arquivos mudaram e quais verificações passaram. Separar qualquer sugestão adicional que esteja fora do escopo.
