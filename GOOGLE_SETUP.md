# 🔧 Guia Completo: Configuração Google Calendar API

Este guia detalha como configurar a integração com Google Calendar API passo a passo.

## 📋 Passo a Passo Completo - Configuração Google APIs

### **Passo 1: Acessar Google Cloud Console**

1. Acesse [Goo**🎉 Pronto! Sua integração com Google Calendar está configurada e funcionando!**

## 📚 Recursos Adicionais

- **[Guia Visual](./VISUAL_GUIDE.md)** - Descrições textuais da interface do Google Cloud Console
- **[Troubleshooting](./TROUBLESHOOTING.md)** - Soluções para erros comuns
- **[Documentação oficial](https://developers.google.com/calendar/api/guides/overview)** - Google Calendar API
- **[OAuth 2.0 Playground](https://developers.google.com/oauthplayground/)** - Testar fluxo OAuth

## 🎯 Links Úteis

- [Google Cloud Console](https://console.cloud.google.com)
- [Status das APIs Google](https://status.cloud.google.com)
- [Quotas e Limites](https://developers.google.com/calendar/api/guides/quota)
- [Biblioteca JavaScript](https://developers.google.com/calendar/api/quickstart/js)

---

**💡 Precisando de ajuda visual?** Consulte o **[Guia Visual](./VISUAL_GUIDE.md)** com descrições detalhadas da interface! Cloud Console](https://console.cloud.google.com)
2. Faça login com sua conta Google
3. Se for seu primeiro acesso, aceite os termos de serviço

### **Passo 2: Criar ou Selecionar Projeto**

**Para criar novo projeto:**
1. Clique no seletor de projeto no topo da página (ao lado do logo do Google Cloud)
2. Clique em **"Novo Projeto"**
3. **Nome do projeto**: `Calendar Sync App` (ou nome de sua preferência)
4. **Organização**: deixe como está (opcional)
5. Clique em **"Criar"**
6. Aguarde alguns segundos e selecione o projeto criado

**Para usar projeto existente:**
1. Clique no seletor de projeto
2. Selecione o projeto desejado da lista

### **Passo 3: Ativar APIs Necessárias**

1. No menu lateral (☰), navegue para **"APIs e Serviços" > "Biblioteca"**
2. Na barra de pesquisa, digite: `Google Calendar API`
3. Clique em **"Google Calendar API"** nos resultados
4. Clique em **"ATIVAR"**
5. Aguarde alguns segundos até a API ser ativada

**APIs adicionais recomendadas:**
- **Google+ API** (para informações básicas do usuário)
- **People API** (para dados do perfil)

### **Passo 4: Configurar Tela de Consentimento OAuth**

1. Vá para **"APIs e Serviços" > "Tela de consentimento do OAuth"**
2. Selecione **"Externo"** como tipo de usuário (para permitir qualquer conta Google)
3. Clique em **"Criar"**

#### **4.1 Informações do App**
- **Nome do aplicativo**: `Calendar Sync`
- **Email de suporte do usuário**: seu email pessoal
- **Logo do app**: (opcional) faça upload de um logo
- **Domínios de app**: `localhost` (para desenvolvimento)
- **Domínios autorizados**: adicione `localhost` 
- **Email de contato do desenvolvedor**: seu email
- Clique em **"Salvar e Continuar"**

#### **4.2 Escopos (Permissões)**
1. Clique em **"Adicionar ou remover escopos"**
2. Na lista, marque os seguintes escopos:
   ```
   https://www.googleapis.com/auth/calendar
   https://www.googleapis.com/auth/calendar.events
   https://www.googleapis.com/auth/userinfo.email
   https://www.googleapis.com/auth/userinfo.profile
   ```
3. Clique em **"Atualizar"**
4. Clique em **"Salvar e Continuar"**

#### **4.3 Usuários de Teste**
1. Clique em **"Adicionar usuários"**
2. Adicione seu email e emails de outros testadores
3. Clique em **"Salvar e Continuar"**
4. Clique em **"Voltar ao painel"**

### **Passo 5: Criar Credenciais OAuth 2.0**

1. Vá para **"APIs e Serviços" > "Credenciais"**
2. Clique em **"+ Criar Credenciais"**
3. Selecione **"ID do cliente OAuth 2.0"**

#### **5.1 Configuração do Cliente OAuth**
- **Tipo de aplicativo**: `Aplicativo da Web`
- **Nome**: `Calendar Sync Web Client`

#### **5.2 Origens JavaScript Autorizadas**
Adicione as seguintes URLs:
```
http://localhost:3000
http://127.0.0.1:3000
```

#### **5.3 URIs de Redirecionamento Autorizados**
Adicione as seguintes URLs:
```
http://localhost:3000/api/auth/google/callback
http://localhost:3000/auth/callback
```

4. Clique em **"Criar"**

### **Passo 6: Obter e Configurar as Credenciais**

Após criar, você verá uma janela pop-up com:
- **ID do cliente**: `123456789-abcdefghijk.apps.googleusercontent.com`
- **Chave secreta do cliente**: `GOCSPX-AbCdEfGhIjKlMnOpQrStUvWx`

#### **6.1 Baixar Credenciais (Opcional)**
- Clique em "Baixar JSON" para salvar um backup
- **⚠️ IMPORTANTE**: Nunca compartilhe essas credenciais publicamente!

### **Passo 7: Configurar Variáveis de Ambiente**

No arquivo `.env.local` do seu projeto, adicione:

```bash
# Google OAuth Configuration
GOOGLE_CLIENT_ID=123456789-abcdefghijk.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-AbCdEfGhIjKlMnOpQrStUvWx
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback

# Webhook Token (opcional, para notificações)
GOOGLE_WEBHOOK_TOKEN=seu_token_secreto_para_webhooks
```

### **Passo 8: Testar a Configuração**

1. **Reinicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

2. **Acesse a página de autenticação:**
   ```
   http://localhost:3000/auth
   ```

3. **Teste o fluxo OAuth:**
   - Clique em "Continue with Google"
   - Você deve ser redirecionado para a tela de consentimento do Google
   - Autorize as permissões solicitadas
   - Deve retornar ao app com sucesso

### **Passo 9: Configuração para Produção**

#### **9.1 Adicionar Domínio de Produção**
1. Volte em **"Credenciais"** no Google Cloud Console
2. Clique no cliente OAuth criado para editar
3. **Origens JavaScript autorizadas** - adicione:
   ```
   https://seudominio.com
   https://www.seudominio.com
   ```
4. **URIs de redirecionamento** - adicione:
   ```
   https://seudominio.com/api/auth/google/callback
   ```

#### **9.2 Publicar o Aplicativo**
1. Vá em **"Tela de consentimento do OAuth"**
2. Clique em **"Publicar app"**
3. Responda às perguntas de revisão
4. Aguarde aprovação (pode levar alguns dias)

#### **9.3 Verificação de Domínio (Opcional)**
- Para quotas maiores, adicione e verifique seu domínio em **"Domínios autorizados"**

### **Passo 10: Monitoramento e Quotas**

1. **Visualizar uso da API:**
   - Vá para **"APIs e Serviços" > "Painel"**
   - Monitor requests, erros e quotas

2. **Configurar alertas:**
   - Configure alertas para uso excessivo
   - Monitore erros de autenticação

## 🔧 Solução de Problemas Comuns

### **Erro: "redirect_uri_mismatch"**
```
The redirect URI in the request does not match
```
**Solução:**
- Verifique se o URI no código coincide **exatamente** com o configurado
- Confirme protocolo (`http://` vs `https://`)
- Não adicione barra final no URI
- Verifique se não há espaços extras

### **Erro: "access_blocked"**
```
This app is blocked
```
**Solução:**
- Adicione seu email nos "usuários de teste"
- Verifique se o app está em modo de desenvolvimento
- Confirme que as APIs necessárias estão ativadas

### **Erro: "invalid_client"**
```
Invalid client ID or secret
```
**Solução:**
- Verifique se `CLIENT_ID` e `CLIENT_SECRET` estão corretos
- Confirme se não há espaços ou quebras de linha nas variáveis
- Regenere as credenciais se necessário

### **Erro: "insufficient_scope"**
```
Insufficient permissions
```
**Solução:**
- Verifique se todos os escopos necessários foram adicionados
- Confirme se o usuário autorizou todas as permissões
- Force nova autenticação com `prompt=consent`

### **Erro: "quota_exceeded"**
```
Quota exceeded for requests
```
**Solução:**
- Verifique o uso da API no painel
- Implemente cache para reduzir requests
- Solicite aumento de quota se necessário

## 📋 Checklist Final

### **Configuração Básica**
- [ ] Projeto criado no Google Cloud Console
- [ ] Google Calendar API ativada
- [ ] Tela de consentimento OAuth configurada
- [ ] Credenciais OAuth 2.0 criadas
- [ ] URIs de redirecionamento corretos
- [ ] Variáveis de ambiente configuradas

### **Testes**
- [ ] Login com Google funcionando
- [ ] Redirecionamento após auth correto
- [ ] Permissões de calendário concedidas
- [ ] Sincronização de eventos funcionando

### **Segurança**
- [ ] Credenciais não expostas publicamente
- [ ] HTTPS em produção
- [ ] Validação de tokens implementada
- [ ] Rate limiting configurado

### **Produção**
- [ ] Domínio de produção adicionado
- [ ] App publicado (se necessário)
- [ ] Monitoramento configurado
- [ ] Backup das credenciais seguro

## 🎯 Próximos Passos

1. **Implementar cache** para reduzir chamadas à API
2. **Configurar webhooks** para sync em tempo real
3. **Adicionar tratamento de erros** mais robusto
4. **Implementar retry logic** para falhas temporárias
5. **Configurar monitoramento** de performance

---

**🎉 Parabéns! Sua integração com Google Calendar API está configurada e funcionando!**

Para dúvidas específicas, consulte a [documentação oficial da Google Calendar API](https://developers.google.com/calendar/api/guides/overview).