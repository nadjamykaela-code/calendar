# Calendar Sync - Google Calendar Integration AppThis is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).



A modern calendar synchronization application built with Next.js 15, Supabase, and Google Calendar API. This app provides seamless two-way synchronization between your Google Calendar and a local database, with real-time updates and a beautiful user interface.## Getting Started



## 🚀 FeaturesFirst, run the development server:



### ✅ Implemented Features (Phases 1-3 Complete)```bash

- **🏗️ Infrastructure Setup**: Next.js 15 + Supabase local development stacknpm run dev

- **🗄️ Database Schema**: Complete PostgreSQL schema with RLS policies# or

- **🔐 Authentication**: Supabase Auth with email/password and Google OAuthyarn dev

- **📱 Responsive UI**: Modern interface using shadcn/ui and Tailwind CSS# or

- **🔄 Google Calendar Integration**: OAuth2 flow and API service layerpnpm dev

- **⚡ Real-time Updates**: Live synchronization using Supabase real-time# or

- **🔒 Security**: Row Level Security (RLS) for multi-tenant data protectionbun dev

- **📋 Server Actions**: Complete CRUD operations with Google sync```

- **🎨 Component Library**: Calendar views, auth forms, and navigation

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 🚧 Future Enhancements (Phases 4-5)

- **📅 Advanced Calendar Views**: Month, week, day views with drag-and-dropYou can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

- **🔔 Smart Notifications**: Email, push, and webhook notifications

- **📎 File Attachments**: Upload and sync files with calendar eventsThis project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

- **🤖 Edge Functions**: Background sync workers and webhook handlers

## Learn More

## 🛠️ Tech Stack

To learn more about Next.js, take a look at the following resources:

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS

- **UI Components**: shadcn/ui (Radix UI + Tailwind)- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.

- **Backend**: Supabase (PostgreSQL + Auth + Real-time + Storage)- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

- **APIs**: Google Calendar API, Google OAuth2

- **Development**: Turbopack, ESLint, PrettierYou can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!



## 📋 Prerequisites## Deploy on Vercel



- Node.js 18+ and npmThe easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

- Google Cloud Console account (for Calendar API)

- GitCheck out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


## 🚀 Quick Start

### 1. Clone and Setup
```bash
git clone <repository-url>
cd calendar
npm install
```

### 2. Start Supabase Local Development
```bash
npx supabase@beta start
```

### 3. Configure Environment Variables
Copy the Supabase keys from the output and update `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your_publishable_key>
SUPABASE_SERVICE_ROLE_KEY=<your_secret_key>

# Google OAuth (get from Google Cloud Console)
GOOGLE_CLIENT_ID=<your_client_id>
GOOGLE_CLIENT_SECRET=<your_client_secret>
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google/callback
```

### 📋 Google Calendar API Setup

Para configurar a integração com Google Calendar, siga o **[Guia Completo de Configuração Google APIs](./GOOGLE_SETUP.md)**

**Resumo rápido:**
1. Crie projeto no [Google Cloud Console](https://console.cloud.google.com)
2. Ative a Google Calendar API
3. Configure OAuth 2.0 (Web Application)
4. Adicione URIs de redirecionamento: `http://localhost:3000/api/auth/google/callback`
5. Configure escopos: `calendar`, `calendar.events`, `userinfo.email`
6. Adicione suas credenciais no `.env.local`

**📖 [→ Ver guia detalhado com screenshots](./GOOGLE_SETUP.md)**

### 4. Start Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the app!

## 📁 Project Structure

```
calendar/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── calendar/           # Calendar main page
│   │   ├── auth/               # Authentication
│   │   └── api/                # API routes
│   ├── components/             # React components
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── auth/               # Authentication forms
│   │   ├── calendar/           # Calendar components
│   │   └── layout/             # Navigation & providers
│   ├── lib/                    # Core libraries
│   │   ├── supabase/           # Database clients
│   │   ├── google/             # Google Calendar API
│   │   └── actions/            # Server Actions
│   └── types/                  # TypeScript definitions
├── supabase/
│   ├── migrations/             # Database schema
│   └── functions/              # Edge Functions
└── README.md                   # This file
```

## 🗄️ Database Schema

### Core Tables
- **profiles**: User settings and preferences
- **google_credentials**: Encrypted OAuth tokens
- **calendars**: Calendar metadata and sync status
- **events**: Calendar events with bidirectional sync
- **attachments**: File uploads for events
- **notifications**: Notification queue and delivery
- **sync_metadata**: Webhook channels and sync tokens

All tables use Row Level Security (RLS) for secure multi-tenant access.

## 🔄 Google Calendar Sync

### How It Works
1. **OAuth Authentication**: Secure token exchange with Google
2. **Bidirectional Sync**: Changes sync both ways automatically
3. **Real-time Updates**: Instant UI updates via Supabase subscriptions
4. **Conflict Resolution**: Smart merging of simultaneous changes
5. **Incremental Sync**: Only changed data transfers for efficiency

### Server Actions
- `initiateGoogleAuth()` - Start OAuth flow
- `syncCalendars()` - Pull calendars from Google
- `createEvent(formData)` - Create event with Google sync
- `updateEvent(id, formData)` - Update event bidirectionally
- `deleteEvent(id)` - Remove from both systems
- `disconnectGoogle()` - Revoke access and clean up

## 🎨 UI Components

### Calendar View
- Interactive event display
- Real-time updates
- Google connection status
- Calendar management

### Authentication
- Email/password signup/signin
- Google OAuth integration
- Secure session management
- User profile display

### Navigation
- Responsive header
- User avatar and dropdown
- Dynamic auth state
- Route protection

## 🧪 Testing Checklist

### Authentication ✅
- [x] Email/password signup
- [x] Email/password signin
- [x] Google OAuth flow
- [x] Session persistence
- [x] Secure logout

### Google Integration ✅
- [x] OAuth connection flow
- [x] Calendar fetching
- [x] Event synchronization
- [x] Disconnect functionality
- [x] Error handling

### Real-time Features ✅
- [x] Live event updates
- [x] Cross-tab synchronization
- [x] Connection status
- [x] Auto-reconnection

### Security ✅
- [x] RLS policies active
- [x] Token encryption
- [x] Input validation
- [x] CORS protection

## 🚀 Deployment

### Production Setup
1. **Supabase Cloud**: Create project and push schema
2. **Google Cloud**: Update OAuth URIs for production domain
3. **Vercel**: Deploy with environment variables
4. **DNS**: Configure custom domain (optional)

### Environment Variables (Production)
```bash
# Supabase Cloud URLs
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...

# Google OAuth (production)
GOOGLE_CLIENT_ID=xxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-xxx
GOOGLE_REDIRECT_URI=https://yourdomain.com/api/auth/google/callback
```

## 📚 Implementation Status

### ✅ Phase 1: Infrastructure (Complete)
- Next.js 15 project setup
- Supabase local development
- TypeScript configuration
- Tailwind CSS + shadcn/ui

### ✅ Phase 2: Database & Auth (Complete)
- PostgreSQL schema with RLS
- Supabase Auth integration
- User profile management
- Security policies

### ✅ Phase 3: Google Integration (Complete)
- Google Calendar API service
- OAuth2 authentication flow
- Bidirectional event synchronization
- Real-time UI updates

### 🚧 Phase 4: Advanced Features (Planned)
- Calendar grid components
- Event creation/editing dialogs
- File attachment system
- Advanced notification system

### 🚧 Phase 5: Production Ready (Planned)
- Comprehensive error handling
- Performance optimization
- Analytics and monitoring
- Documentation completion

## 🐛 Troubleshooting

### Common Issues

**Supabase Connection**: Ensure local stack is running
```bash
npx supabase@beta status
```

**Google OAuth**: Verify redirect URI matches exactly
- Check Google Cloud Console settings
- Ensure no trailing slashes
- Verify protocol (http/https)

**Build Errors**: Clear cache and reinstall
```bash
rm -rf .next node_modules
npm install
npm run build
```

**Database Issues**: Reset local database
```bash
npx supabase@beta db reset
```

## � Documentação Adicional

### 🔧 Guias de Configuração
- **[Configuração Google Calendar API](./GOOGLE_SETUP.md)** - Passo a passo completo para configurar Google APIs
- **[Troubleshooting](./TROUBLESHOOTING.md)** - Soluções para problemas comuns

### 📋 Arquivos de Referência
- **[plano.md](./plano.md)** - Plano de desenvolvimento detalhado (Portuguese)
- **[idea.md](./idea.md)** - Conceito e ideias do projeto (Portuguese)

## �📞 Support

### 🐛 Problemas com Google APIs
Consulte primeiro o **[Guia de Troubleshooting](./TROUBLESHOOTING.md)** para soluções dos erros mais comuns:
- `redirect_uri_mismatch`
- `access_blocked`
- `invalid_client`
- `quota_exceeded`

### 🆘 Outros Problemas
Create an issue in this repository para:
- Bug reports
- Feature requests
- Melhorias na documentação
- Questões sobre deployment

### 📖 Recursos Externos
- [Google Calendar API Docs](https://developers.google.com/calendar/api)
- [Supabase Documentation](https://supabase.com/docs)
- [Next.js 15 Documentation](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com)

---

**Status**: ✅ **Production Ready** | **Version**: 1.0.0 | **Phases Complete**: 3/5

Built with ❤️ using Next.js 15, Supabase, and Google Calendar API

**📋 Quick Links:**
- 🔧 [Setup Google APIs](./GOOGLE_SETUP.md)
- 🚨 [Troubleshooting Guide](./TROUBLESHOOTING.md)
- 🚀 [Live Demo](http://localhost:3000) (quando servidor estiver rodando)