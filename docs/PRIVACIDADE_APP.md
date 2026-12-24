# Páginas públicas do aplicativo Bodymotion

Endereços candidatos para a ficha do aplicativo após publicação e validação:

| Campo | Endereço |
| --- | --- |
| Política de privacidade | https://www.bodymotion.pro/privacidade/ |
| Exclusão da conta | https://www.bodymotion.pro/excluir-conta/ |

As páginas são HTML em `public/`, copiadas pelo Vite nos dois modos do site. Não carregam a aplicação comercial, formulários, fontes externas, analytics ou JavaScript. O link de exclusão leva a https://app.bodymotion.pro/excluir-conta, que continua sendo o destino dos códigos de cancelamento. Não altere links de e-mail com tokens para apontar ao site estático. O e-mail geral permite solicitar ajuda sem login. Nenhuma ação de exclusão é executada no site comercial.

## Conferências antes de enviar à loja

- Confirmar responsável pelo tratamento, identificação do desenvolvedor na loja, papéis das equipes, canal de privacidade e atendimento efetivo de suporte@bodymotion.pro, inclusive identificação segura do solicitante sem acesso à conta.
- Conferir a versão distribuída e os serviços habilitados. Revisar coleta, compartilhamento, uso por fornecedores, proteção em trânsito e em repouso, bases aplicáveis, transferências e descarte. Incluir serviços de IA, diagnóstico, notificações, autenticação, pagamentos e comunicação. Preencher a seção Segurança dos dados com base nessa verificação.
- Validar períodos e marcos de guarda por categoria, inclusive prontuários e documentos fiscais. Conferir execução do processamento de exclusão, descarte posterior, auditoria, backups, rascunhos, gravações e imagens. Os prazos descritos no aplicativo não comprovam descarte automático.
- A regra de cancelamento da renovação ao fim de 30 dias depende de a tela indicar esse agendamento. Versões sem o aviso ou pedidos antigos exigem confirmação com o suporte. Verificar no app, API e painel que o pedido não interrompe cobranças nem altera a assinatura, a desistência preserva as condições anteriores e a confirmação pelo provedor pode ficar pendente. Conferir também o caso sem assinatura aplicável.
- Conferir consistência do texto com o aviso local do aplicativo, a página do painel e as instruções de suporte. A decisão anterior de usar diretamente a página do painel na loja consta de `docs/auth/EXCLUSAO_DE_CONTA_DECISAO.md` do workspace.
- Publicar somente após revisão. Conferir os dois endereços HTTPS finais em sessão anônima e em celular, sem bloqueio regional ou redirecionamento para login. Confirmar resposta HTML 200, leitura sem JavaScript, links nos dois rodapés, acesso à página pública do painel e e-mail visível. Verificar também se a hospedagem injeta scripts. Só então registrar as URLs na loja.

## Fontes e verificação local

O conteúdo parte de `docs/AVISO_PRIVACIDADE.md`, `src/mobile/content/privacy.ts`, `src/mobile/services/accountApi.ts` e `app/conta/excluir.tsx` no app, de `src/pages/AccountDeletionPublicPage.tsx` no painel e da decisão de exclusão no workspace.

Execute `npm test`, `npm run build` e `npm run preview`. Repita com `VITE_SITE_MODE=full npm run build`. Abra os dois links do rodapé, recarregue cada endereço diretamente e verifique navegação por teclado e ausência de requisições externas nas duas páginas. Não envie dados nem inicie uma exclusão real.
