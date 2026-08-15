---
name: deploy-safely
description: Planeja, valida e acompanha deploys com checagens de build, configuração, migração, compatibilidade, observabilidade e rollback. Usar quando o usuário pedir preparação para produção, publicação, release, checklist de deploy ou diagnóstico de implantação.
---

# Implantar com possibilidade de recuperação

## Confirmar alvo e autorização

1. Identificar aplicação, ambiente, plataforma, branch e versão exatos.
2. Confirmar se o pedido é planejar, validar ou executar o deploy.
3. Ler instruções, pipeline e configurações existentes.
4. Verificar o estado do repositório e mudanças que serão publicadas.
5. Não presumir acesso ou autorização a produção.

## Preparar

Avaliar antes da implantação:

- testes, lint, tipos e build;
- variáveis e segredos necessários, sem revelar valores;
- dependências, runtime e lockfiles;
- migrações e compatibilidade entre versões;
- assets, filas, jobs e tarefas agendadas;
- limites, domínio, certificados e integrações;
- monitoramento, logs, alertas e métricas de sucesso;
- plano de rollback ou roll-forward.

Para mudanças de banco, preferir expansão e contração em etapas. Não aplicar migração destrutiva junto de código que ainda depende do esquema anterior.

## Executar com segurança

Somente executar quando solicitado explicitamente e usando o fluxo oficial do projeto. Preferir preview, staging, canário ou rollout gradual quando disponíveis.

Durante o deploy:

1. registrar versão e horário;
2. acompanhar o resultado do pipeline;
3. não ignorar falhas de validação;
4. evitar mudanças manuais não registradas;
5. interromper diante de alvo ambíguo, permissão ausente ou risco não aprovado.

Não modificar DNS, apagar recursos, redefinir banco ou trocar credenciais sem autorização específica.

## Verificar depois

Confirmar saúde da aplicação, fluxo crítico, erros, latência e integrações. Comparar com critérios definidos antes do deploy. Se falhar, seguir o plano de recuperação e preservar evidências para diagnóstico.

## Entregar

Fornecer decisão de pronto ou não pronto, checagens realizadas, versão implantada quando aplicável, resultado pós-deploy, riscos restantes e procedimento de rollback.
