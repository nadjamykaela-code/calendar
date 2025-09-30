# 🔧 Troubleshooting - Google Calendar API

Guia de solução para problemas comuns na integração com Google Calendar API.

## 🚨 Erros Mais Comuns

### 1. **Error: redirect_uri_mismatch**

```
Error 400: redirect_uri_mismatch
The redirect URI in the request: http://localhost:3000/api/auth/google/callback does not match the ones authorized for the OAuth client.
```

**✅ Soluções:**

1. **Verificar URIs no Google Cloud Console:**
   - Acesse [Google Cloud Console > Credenciais](https://console.cloud.google.com/apis/credentials)
   - Edite seu cliente OAuth 2.0
   - Confirme que está listado: `http://localhost:3000/api/auth/google/callback`
   - **Atenção**: Não deve ter barra no final!

2. **Verificar configuração local:**
   ```bash
   # .env.local
   GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback
   ```

3. **Verificar implementação:**
   ```typescript
   // Deve usar a mesma URL
   const { error } = await supabase.auth.signInWithOAuth({
     provider: 'google',
     options: {
       redirectTo: `${window.location.origin}/auth/callback`,
     },
   })
   ```

### 2. **Error: access_blocked**

```
This app is blocked
This app tried to access sensitive info in your Google Account. To keep your account safe, Google blocked this request.
```

**✅ Soluções:**

1. **Adicionar usuários de teste:**
   - Vá para [Tela de consentimento OAuth](https://console.cloud.google.com/apis/credentials/consent)
   - Em "Usuários de teste", adicione seu email
   - Clique "Salvar"

2. **Verificar status do app:**
   - Se app está em "Teste", só usuários de teste podem acessar
   - Para produção, publique o app (pode requerer revisão do Google)

3. **Verificar escopos:**
   - Confirme que os escopos solicitados estão aprovados
   - Remova escopos desnecessários se houver

### 3. **Error: invalid_client**

```
Error 401: invalid_client
The OAuth client was not found.
```

**✅ Soluções:**

1. **Verificar credenciais:**
   ```bash
   # .env.local - verifique se não há espaços extras
   GOOGLE_CLIENT_ID=123456789-abc.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=GOCSPX-AbCdEfGhIjKlMn
   ```

2. **Regenerar credenciais:**
   - No Google Cloud Console > Credenciais
   - Delete o cliente atual
   - Crie um novo cliente OAuth 2.0
   - Atualize as variáveis de ambiente

3. **Verificar projeto ativo:**
   - Confirme que está no projeto correto no Google Cloud Console
   - Verifique se as APIs estão ativadas neste projeto

### 4. **Error: insufficient_scope**

```
Error 403: insufficient_scope
The request requires higher privileges than provided by the access token.
```

**✅ Soluções:**

1. **Verificar escopos necessários:**
   ```typescript
   // Certifique-se que estes escopos estão configurados:
   // https://www.googleapis.com/auth/calendar
   // https://www.googleapis.com/auth/calendar.events
   ```

2. **Forçar nova autorização:**
   ```typescript
   const authUrl = oauth2Client.generateAuthUrl({
     access_type: 'offline',
     scope: [
       'https://www.googleapis.com/auth/calendar',
       'https://www.googleapis.com/auth/calendar.events'
     ],
     prompt: 'consent' // Força nova autorização
   })
   ```

3. **Revogar e reautorizar:**
   - Vá para [Conta Google > Segurança > Apps conectados](https://myaccount.google.com/connections)
   - Remova o app da lista
   - Faça login novamente no app

### 5. **Error: quota_exceeded**

```
Error 403: quotaExceeded
Quota exceeded for requests
```

**✅ Soluções:**

1. **Verificar quotas:**
   - Acesse [Google Cloud Console > APIs > Painel](https://console.cloud.google.com/apis/dashboard)
   - Clique em "Google Calendar API"
   - Veja o uso atual vs. limites

2. **Implementar cache:**
   ```typescript
   // Cache eventos por 5 minutos
   const cachedEvents = await redis.get(`events:${userId}`)
   if (cachedEvents) return JSON.parse(cachedEvents)
   
   const events = await calendar.events.list(...)
   await redis.setex(`events:${userId}`, 300, JSON.stringify(events))
   ```

3. **Otimizar requests:**
   - Use `syncToken` para sync incremental
   - Implemente batch requests quando possível
   - Use `singleEvents: true` apenas quando necessário

### 6. **Error: invalid_grant**

```
Error 400: invalid_grant
The provided authorization grant is invalid, expired, revoked, or does not match the redirect URI
```

**✅ Soluções:**

1. **Tokens expirados:**
   ```typescript
   // Implementar refresh de token
   if (tokens.expiry_date && Date.now() >= tokens.expiry_date) {
     const { credentials } = await oauth2Client.refreshAccessToken()
     // Salvar novos tokens
   }
   ```

2. **Verificar timestamp:**
   - Certifique-se que o servidor tem horário correto
   - Considere diferença de fuso horário

3. **Reautenticar usuário:**
   - Force novo fluxo OAuth completo
   - Limpe tokens salvos no banco

### 7. **Error: rate_limit_exceeded**

```
Error 429: rateLimitExceeded
Rate Limit Exceeded
```

**✅ Soluções:**

1. **Implementar retry com backoff:**
   ```typescript
   async function retryRequest(fn: () => Promise<any>, maxRetries = 3) {
     for (let i = 0; i < maxRetries; i++) {
       try {
         return await fn()
       } catch (error) {
         if (error.code === 429) {
           await new Promise(resolve => 
             setTimeout(resolve, Math.pow(2, i) * 1000)
           )
           continue
         }
         throw error
       }
     }
   }
   ```

2. **Distribuir requests:**
   - Evite bursts de requests
   - Use filas para processar em background
   - Implemente rate limiting local

## 🛠️ Ferramentas de Debug

### 1. **Testar Credenciais OAuth**

```bash
# Teste rápido com curl
curl -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  https://www.googleapis.com/calendar/v3/users/me/calendarList
```

### 2. **Validar Token**

```bash
# Verificar se token é válido
curl https://www.googleapis.com/oauth2/v1/tokeninfo?access_token=YOUR_TOKEN
```

### 3. **Logs Detalhados**

```typescript
// Adicionar logging detalhado
google.options({
  auth: oauth2Client,
  debug: true // Mostra requests/responses completos
})
```

### 4. **Playground OAuth**

Use o [OAuth 2.0 Playground](https://developers.google.com/oauthplayground/) para testar fluxo completo.

## 📊 Monitoramento e Prevenção

### 1. **Configurar Alertas**

```typescript
// Implementar logging de erros
const logApiError = (error: any) => {
  console.error('Google API Error:', {
    code: error.code,
    message: error.message,
    timestamp: new Date().toISOString(),
    userId: getCurrentUser()?.id
  })
  
  // Enviar para serviço de monitoramento
  // Sentry, DataDog, etc.
}
```

### 2. **Health Checks**

```typescript
// Verificar conectividade com Google
export async function checkGoogleApiHealth() {
  try {
    const response = await fetch('https://www.googleapis.com/calendar/v3/users/me/calendarList', {
      headers: { 'Authorization': `Bearer ${accessToken}` }
    })
    return response.ok
  } catch {
    return false
  }
}
```

### 3. **Fallbacks**

```typescript
// Implementar fallbacks para falhas da API
const syncWithRetry = async (userId: string) => {
  try {
    await syncGoogleCalendar(userId)
  } catch (error) {
    // Log erro mas não falhar completamente
    console.error('Sync failed, will retry later:', error)
    await scheduleRetry(userId, Date.now() + 300000) // 5min
  }
}
```

## 🔍 Checklist de Debug

Quando enfrentar problemas, verifique nesta ordem:

### **Configuração**
- [ ] Projeto correto selecionado no Google Cloud
- [ ] APIs necessárias ativadas
- [ ] Credenciais OAuth 2.0 criadas
- [ ] URIs de redirect corretos
- [ ] Variáveis de ambiente configuradas

### **Autenticação**
- [ ] Usuário adicionado como testador
- [ ] Escopos corretos solicitados
- [ ] Tokens válidos e não expirados
- [ ] Refresh token disponível

### **Rede/Conectividade**
- [ ] Conexão internet estável
- [ ] Firewall não bloqueando requests
- [ ] DNS resolvendo corretamente
- [ ] Certificados SSL válidos (produção)

### **Código**
- [ ] Tratamento de erros implementado
- [ ] Retry logic para falhas temporárias
- [ ] Cache para reduzir calls desnecessárias
- [ ] Logging adequado para debug

## 📞 Recursos Adicionais

- **Documentação oficial**: [Google Calendar API](https://developers.google.com/calendar/api)
- **Status da API**: [Google Cloud Status](https://status.cloud.google.com)
- **Suporte**: [Google Cloud Support](https://cloud.google.com/support)
- **Community**: [Stack Overflow - google-calendar-api](https://stackoverflow.com/questions/tagged/google-calendar-api)

---

**💡 Dica**: Sempre mantenha logs detalhados em desenvolvimento para facilitar o debug!