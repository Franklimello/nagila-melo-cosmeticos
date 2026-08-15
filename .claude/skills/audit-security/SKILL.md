---
name: audit-security
description: Audita código e configuração autorizados para identificar vulnerabilidades com evidência e recomendar correções priorizadas. Usar quando o usuário pedir revisão de segurança, análise de autenticação ou autorização, busca de segredos, preparação para produção ou avaliação de riscos no próprio sistema.
---

# Auditar segurança com escopo e evidência

## Confirmar escopo

1. Trabalhar somente em código, configurações e ambientes que o usuário está autorizado a avaliar.
2. Identificar ativos, dados sensíveis, fronteiras de confiança e atores.
3. Ler instruções, arquitetura, dependências e fluxo de autenticação do projeto.
4. Definir se a atividade é revisão estática, teste local ou validação controlada.
5. Não executar ataques, exploração destrutiva ou varredura de terceiros.

## Revisar superfícies

Avaliar conforme a aplicação:

- autenticação, sessão, recuperação de conta e MFA;
- autorização por recurso e separação entre usuários ou organizações;
- validação de entrada e injeções;
- XSS, CSRF, SSRF, redirecionamentos e uploads;
- exposição de segredos, dados pessoais e logs;
- criptografia, geração de tokens e armazenamento de senhas;
- CORS, headers, cookies e configuração de produção;
- dependências e cadeia de suprimentos;
- rate limiting, abuso, automação e negação de serviço;
- acesso a banco, arquivos, filas e serviços internos.

Usar o modelo de ameaça e o contexto real; não gerar uma lista genérica sem verificar aplicabilidade.

## Validar achados

Para cada problema, confirmar o fluxo vulnerável e evitar falsos positivos. Não reproduzir valores de segredos encontrados; indicar apenas tipo e localização com conteúdo mascarado.

Classificar severidade considerando impacto, explorabilidade, pré-condições e alcance. Distinguir vulnerabilidade comprovada, risco de configuração e recomendação preventiva.

## Entregar

Apresentar achados por prioridade com:

1. evidência e localização;
2. cenário de abuso;
3. impacto;
4. correção específica;
5. teste de verificação.

Implementar correções somente quando solicitado. Não enfraquecer controles para resolver incompatibilidades e não publicar detalhes exploráveis de sistemas reais.
