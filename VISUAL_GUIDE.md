# 📸 Guia Visual - Google Cloud Console

Este guia mostra como navegar no Google Cloud Console com descrições textuais das telas.

## 🎯 Interface do Google Cloud Console

### **Tela Inicial - Dashboard**
```
┌─────────────────────────────────────────────────────────────────┐
│ [≡] Google Cloud Console                    [👤] usuario@email.com │
├─────────────────────────────────────────────────────────────────┤
│ 📊 Painel    🔧 IAM    💾 Compute Engine    📡 Networking        │
│                                                                  │
│ ┌─ Projeto Atual ────────────────┐                              │
│ │ 📁 calendar-sync-app-123456    │ [▼]                         │
│ └────────────────────────────────┘                              │
│                                                                  │
│ 🚀 Início Rápido                                               │
│ • Ativar APIs                                                   │
│ • Criar recursos                                                │
│ • Configurar IAM                                                │
└─────────────────────────────────────────────────────────────────┘
```

### **Menu Lateral - APIs e Serviços**
```
┌─ APIs e Serviços ─────────────────┐
│ 📊 Painel                         │
│ 📚 Biblioteca                     │ ← Clicar aqui para ativar APIs
│ 🔑 Credenciais                    │ ← Para criar OAuth
│ 🛡️  Tela de consentimento OAuth   │ ← Configurar consentimento
│ 📈 Quotas                         │
│ 📋 APIs ativadas                  │
└───────────────────────────────────┘
```

## 📚 Biblioteca de APIs

### **Pesquisa de APIs**
```
┌─ Biblioteca de APIs ──────────────────────────────────────────┐
│ 🔍 [Pesquisar APIs e serviços...] [Google Calendar API    ] [🔍] │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│ 📋 Resultados para "Google Calendar API":                     │
│                                                                │
│ ┌──────────────────────────────────────────────────────────┐   │
│ │ 📅 Google Calendar API                                  │   │ ← Clicar aqui
│ │ Build business applications that schedule meetings...    │   │
│ │                                      [ATIVAR] [Detalhes] │   │
│ └──────────────────────────────────────────────────────────┘   │
│                                                                │
│ ┌──────────────────────────────────────────────────────────┐   │
│ │ 👥 Google+ API                                          │   │
│ │ Enables access to user profile and social graph data   │   │
│ │                                      [ATIVAR] [Detalhes] │   │
│ └──────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────┘
```

## 🔑 Credenciais OAuth 2.0

### **Lista de Credenciais**
```
┌─ Credenciais ─────────────────────────────────────────────────┐
│ [+ CRIAR CREDENCIAIS ▼]  [🔑 Gerenciar chaves de API]        │
│   │                                                           │
│   ├─ Chave de API                                            │
│   ├─ ID do cliente OAuth 2.0  ← Selecionar esta opção       │
│   └─ Conta de serviço                                        │
│                                                               │
│ 📋 Credenciais existentes:                                   │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ 🌐 Web client 1                                        │   │
│ │ ID: 123456789-abc...googleusercontent.com              │   │
│ │ Tipo: OAuth 2.0                           [✏️] [🗑️] │   │
│ └─────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────┘
```

### **Criar Cliente OAuth 2.0**
```
┌─ Criar ID do cliente OAuth 2.0 ──────────────────────────────┐
│                                                               │
│ Tipo de aplicativo: [Aplicativo da Web      ▼]              │
│                                                               │
│ Nome: [Calendar Sync Web Client              ]               │
│                                                               │
│ 🌍 Origens JavaScript autorizadas:                          │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ 1. http://localhost:3000                              │   │
│ │ 2. http://127.0.0.1:3000                             │   │
│ │                                            [+ ADICIONAR] │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                               │
│ 🔄 URIs de redirecionamento autorizados:                    │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ 1. http://localhost:3000/api/auth/google/callback      │   │
│ │ 2. http://localhost:3000/auth/callback                 │   │
│ │                                            [+ ADICIONAR] │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                               │
│                                          [CANCELAR] [CRIAR]  │
└───────────────────────────────────────────────────────────────┘
```

## 🛡️ Tela de Consentimento OAuth

### **Configuração Básica**
```
┌─ Configurar tela de consentimento ───────────────────────────┐
│                                                               │
│ Tipo de usuário:                                             │
│ ◉ Externo - Disponível para qualquer usuário com conta Google│
│ ○ Interno - Disponível apenas para usuários da sua organização│
│                                                               │
│                                                     [CRIAR]  │
└───────────────────────────────────────────────────────────────┘
```

### **Informações do App**
```
┌─ Informações do app ──────────────────────────────────────────┐
│                                                               │
│ Nome do aplicativo *: [Calendar Sync                      ]  │
│                                                               │
│ Email de suporte do usuário *: [seu@email.com            ]  │
│                                                               │
│ 🖼️ Logo do aplicativo: [Escolher arquivo...] (opcional)     │
│                                                               │
│ 🌐 Domínios de aplicativo:                                   │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ localhost                                              │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                               │
│ 📧 Domínios autorizados: [localhost                      ]  │
│                                                               │
│ Email de contato do desenvolvedor *: [dev@email.com      ]  │
│                                                               │
│                           [SALVAR E CONTINUAR]              │
└───────────────────────────────────────────────────────────────┘
```

### **Escopos (Permissões)**
```
┌─ Escopos ─────────────────────────────────────────────────────┐
│                                                               │
│ 📋 Escopos para APIs do Google:                              │
│                                                               │
│ [ADICIONAR OU REMOVER ESCOPOS]                               │
│                                                               │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ ✅ https://www.googleapis.com/auth/calendar             │   │
│ │    Ver e editar eventos de calendário                   │   │
│ │                                                         │   │
│ │ ✅ https://www.googleapis.com/auth/calendar.events      │   │
│ │    Ver e editar eventos individuais de calendário       │   │
│ │                                                         │   │
│ │ ✅ https://www.googleapis.com/auth/userinfo.email       │   │
│ │    Ver endereço de email da conta Google                │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                               │
│                           [SALVAR E CONTINUAR]              │
└───────────────────────────────────────────────────────────────┘
```

### **Usuários de Teste**
```
┌─ Usuários de teste ──────────────────────────────────────────┐
│                                                               │
│ 📧 Adicionar usuários de teste:                             │
│                                                               │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ teste@email.com                            [🗑️]        │   │
│ │ desenvolvedor@email.com                    [🗑️]        │   │
│ └─────────────────────────────────────────────────────────┘   │
│                                                               │
│ [+ ADICIONAR USUÁRIOS]                                       │
│                                                               │
│ ⚠️  Enquanto seu app estiver em teste, apenas os usuários   │
│    listados acima poderão acessá-lo.                        │
│                                                               │
│                           [SALVAR E CONTINUAR]              │
└───────────────────────────────────────────────────────────────┘
```

## 🎯 Pop-up de Credenciais Criadas

```
┌─ Cliente OAuth 2.0 criado ────────────────────────────────────┐
│                                                               │
│ Seu cliente OAuth 2.0 foi criado.                           │
│                                                               │
│ 🔑 ID do cliente:                                            │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ 123456789-abcdefghijklmnop.apps.googleusercontent.com  │ 📋 │
│ └─────────────────────────────────────────────────────────┘   │
│                                                               │
│ 🔐 Chave secreta do cliente:                                │
│ ┌─────────────────────────────────────────────────────────┐   │
│ │ GOCSPX-AbCdEfGhIjKlMnOpQrStUvWxYz                      │ 📋 │
│ └─────────────────────────────────────────────────────────┘   │
│                                                               │
│ ⚠️  Para sua segurança, copie e salve essas credenciais.    │
│                                                               │
│                              [BAIXAR JSON] [OK]             │
└───────────────────────────────────────────────────────────────┘
```

## 🔍 Como Identificar Elementos na Interface

### **🎯 Seletores Visuais Importantes:**

1. **Seletor de Projeto** (canto superior esquerdo):
   ```
   📁 Nome do Projeto ▼
   ```

2. **Menu Hambúrguer** (≡ no canto superior esquerdo):
   ```
   ≡ Menu principal
   ```

3. **Breadcrumbs** (caminho de navegação):
   ```
   Google Cloud Console > APIs e Serviços > Credenciais
   ```

4. **Botões de Ação** (sempre em azul ou coloridos):
   ```
   [ATIVAR]  [CRIAR]  [+ ADICIONAR]
   ```

5. **Status Indicators**:
   ```
   ✅ Ativado    ❌ Desativado    ⚠️ Atenção    📈 Quota
   ```

## 📝 Checklist Visual

Ao navegar no Google Cloud Console, certifique-se de:

- [ ] **Projeto correto selecionado** (verificar nome no topo)
- [ ] **Menu "APIs e Serviços"** encontrado no menu lateral
- [ ] **Status "ATIVADO"** visível nas APIs necessárias
- [ ] **URIs de redirecionamento** exatamente como mostrado
- [ ] **Credenciais copiadas** antes de fechar pop-up
- [ ] **Usuários de teste adicionados** se app em modo teste

## 🎨 Dicas de Interface

### **🟢 Elementos Positivos (Verde/Azul):**
- Botões "ATIVAR", "CRIAR", "SALVAR"
- Status "Ativado"
- Indicadores de sucesso

### **🟡 Elementos de Atenção (Amarelo):**
- Avisos sobre quotas
- Notificações de teste
- Alertas informativos

### **🔴 Elementos de Erro (Vermelho):**
- APIs desativadas
- Erros de configuração
- Falhas de validação

---

**💡 Dica**: Use Ctrl+F (ou Cmd+F) para buscar elementos específicos na página se estiver perdido!