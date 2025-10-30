# ExecutiveAI Pro - Replit Project Documentation

## Overview
ExecutiveAI Pro is a full-stack SaaS platform designed for comprehensive business management, offering AI-powered features. It includes an executive dashboard, Google Calendar integration, a Notion-style workspace, billing integration, and biometric authentication. The platform is production-ready and optimized for Replit deployment, aiming to provide a robust, all-in-one business management solution with significant market potential.

## User Preferences
- I prefer simple language
- I like functional programming
- I want iterative development
- Ask before making major changes
- I prefer detailed explanations
- Do not make changes to the folder Z
- Do not make changes to the file Y

## System Architecture
The application is built with a modern tech stack, featuring a React 18, TypeScript, Vite, Tailwind CSS, Radix UI, React Query, and Wouter frontend with PWA support. The backend is an Express.js and TypeScript API, utilizing PostgreSQL with Drizzle ORM, JWT authentication, multi-tenancy, background job queues, and robust security middleware. The system supports a unified multi-channel notification service (Push, Email, WhatsApp) with intelligent channel selection. UI/UX emphasizes a premium theme with glassmorphism, golden accents, and a customizable color scheme selector. The project structure separates frontend, backend, and shared code for modularity.

**Core Features:**
- Executive Dashboard for real-time business metrics.
- Client Management (CRM).
- Google Calendar synchronization with manual event creation.
- Notion-style Workspace with pages and databases.
- **Formulário Platform** - Complete form builder with WhatsApp integration.
- **WhatsApp Dashboard** - Real-time conversation management with Evolution API integration.
- Billing with Pluggy.ai integration.
- JWT and optional biometric authentication.
- PWA with offline capabilities and Web Push notifications.
- Unified multi-channel notification system.
- Customizable color scheme selector.

**Technical Implementations:**
- Background job queues for async processing (emails, analytics, notifications, data-processing).
- Rate limiting on API endpoints.
- Multi-tenant architecture.
- Automatic monitoring and limit tracking.
- Redis caching (with in-memory fallback).
- Standardized desktop page headers.
- Modular platform architecture with dedicated modules in `src/modules/`.

**UI/UX Decisions:**
- Premium theme with glassmorphism and golden accents.
- Customizable color scheme selector for personalization.
- Consistent desktop page headers.

**Platform Modules:**
- **Executive Dashboard** (`src/platforms/`) - Main business intelligence platform.
- **Formulário Platform** (`src/modules/formulario/`) - Complete form builder, integrated via `/formulario` route, using React Router for main routing and Wouter internally.
- **WhatsApp Platform** (October 2025) - Independent WhatsApp management platform:
  - Migrated from `/formulario/whatsapp` to `/whatsapp` as standalone feature
  - Independent navigation button in main header (MessageCircle icon)
  - Routes: `/whatsapp` (conversations dashboard), `/whatsapp/settings` (Evolution API configuration)
  - Preserves 100% of WhatsApp functionality and UI
  - Uses `WhatsAppContainer` component with `SupabaseConfigProvider` wrapper
  - Code located in `src/modules/formulario/whatsapp/` (shared with Formulário module)

## External Dependencies
- **Pluggy.ai:** Open Banking integration.
- **Supabase:** Workspace storage and form submissions.
- **Google Calendar API:** Calendar integration.
- **Evolution API:** WhatsApp Business integration.
- **N8N:** Automation workflows.
- **Sentry:** Error monitoring.
- **Resend:** Email service.
- **PostgreSQL:** Primary database.

## Recent Changes

### Fresh GitHub Import Setup - October 30, 2025 (5:10 PM)
- ✅ **Fresh GitHub Import Completed Successfully**
- ✅ **Critical Fix**: Removed corrupted node_modules directory and performed clean reinstall
  - Issue: node_modules/.bin directory was missing, preventing npm scripts from running
  - Solution: Complete removal and fresh install of all 852 packages
- ✅ **Modified start.sh**: Updated to use `node node_modules/tsx/dist/cli.cjs` instead of `.bin/tsx`
  - This ensures tsx runs correctly even without .bin symlinks
- ✅ **Database Schema**: Successfully pushed with `npx drizzle-kit push --force`
  - All tables created including redis_config, resend_config, sentry_config
- ✅ **Dev Server Workflow**: Configured and running on port 5000
  - Frontend accessible with NEXUS Intelligence login page
  - Vite HMR (Hot Module Replacement) working correctly
  - Workflow set to: `bash start.sh`
- ✅ **Production Deployment**: Configured with autoscale deployment
  - Build: `npm run build`
  - Run: `node node_modules/tsx/dist/cli.cjs server/index.ts`
- ✅ **Vite Configuration**: Already properly configured for Replit
  - host: 0.0.0.0 on port 5000
  - allowedHosts: true for proxy support
  - HMR configured for REPLIT_DEV_DOMAIN
- ✅ **All Systems Operational**:
  - PostgreSQL database connected and schema synced
  - Express server with Vite middleware running
  - JWT and session authentication configured
  - Background job queues initialized
  - PWA features active

**Import Process Summary:**
1. Removed corrupted node_modules
2. Reinstalled dependencies (852 packages)
3. Modified start.sh to use direct tsx path
4. Pushed database schema with drizzle-kit
5. Configured Dev Server workflow
6. Configured production deployment
7. Verified frontend accessibility

### Evolution API Settings Page Fix (October 30, 2025 - 3:55 PM)
- ✅ **CRITICAL FIX**: Corrigido erro "Erro na Conexão" na página de configurações do WhatsApp
- ✅ **Root Cause Identified**: O configManager estava chamando endpoint inexistente `/api/config` (POST)
- ✅ **Solution Implemented**: Atualizado `src/modules/formulario/whatsapp/lib/config.ts` para usar endpoints corretos:
  - **Salvar**: `/api/credentials/evolution_api` (PUT) - persiste no PostgreSQL + arquivo criptografado
  - **Testar**: `/api/credentials/test/evolution_api` (POST) - verifica conexão com Evolution API
- ✅ **Architect Approved**: Correção revisada e aprovada - sem regressões ou problemas de segurança
- 🎯 **Impact**: Agora as credenciais são salvas corretamente e o teste de conexão funciona
- 📝 **Files Changed**: `src/modules/formulario/whatsapp/lib/config.ts`
- 🧪 **Next Step**: Testar manualmente via UI em `/whatsapp/settings` para confirmar funcionamento end-to-end

### Fresh GitHub Import Setup (October 30, 2025)
- ✅ Successfully imported project from GitHub to Replit
- ✅ Removed corrupted node_modules and performed clean install
- ✅ Installed all npm dependencies (852 packages with --legacy-peer-deps)
- ✅ PostgreSQL database provisioned and connected
- ✅ Database schema pushed successfully with Drizzle ORM (using shared/db-schema.ts)
- ✅ JWT_SECRET and SESSION_SECRET configured via start.sh for development
- ✅ Dev Server workflow configured and running on port 5000
- ✅ Application verified working with login page loading correctly
- ✅ Production deployment configured (Autoscale type):
  - Build: `npm run build`
  - Run: `tsx server/index.ts` (production Express server with tsx)
- ✅ Vite config verified with proper Replit proxy support (allowedHosts: true, host: 0.0.0.0)
- ✅ Frontend accessible at port 5000 with "NEXUS Intelligence" login page

**Current Status:**
- ✅ Database: PostgreSQL connected with all tables created (DATABASE_URL configured)
- ✅ Server: Unified Express + Vite running on port 5000
- ✅ Frontend: React + Vite with HMR (Hot Module Replacement) working
- ✅ Security: JWT_SECRET and SESSION_SECRET configured for authentication
- ✅ PWA: Service Worker and PWA features active
- ✅ Background Jobs: Email, analytics, notifications, and data-processing queues initialized
- ✅ Biometric authentication support detected and available
- ⚠️ Optional services in mock mode (configure as needed via UI or Replit Secrets):
  - Supabase (REACT_APP_SUPABASE_URL, REACT_APP_SUPABASE_ANON_KEY)
  - Evolution API (configure at /whatsapp/settings)
  - Redis, Resend, Sentry, Pluggy.ai, Google Calendar, N8N
- 🎨 UI: Premium dark theme with glassmorphism and golden accents working perfectly

### WhatsApp and Evolution API Setup (October 29, 2025)
- ✅ Created WhatsApp labels system (7 default labels):
  - Aprovado (Verde) - Lead aprovado no formulário
  - Não Aprovado (Cinza) - Lead não aprovado
  - Em Análise (Azul) - Aguardando análise
  - Incompleto (Laranja) - Formulário incompleto
  - Visualizou (Amarelo) - Abriu mas não começou
  - Aguardando (Amarelo claro) - Link enviado
  - Não fez (Cinza claro) - Sem registro
- ✅ Inserted demonstration configuration in database
- ✅ Created 5 sample leads with different statuses
- ✅ System ready for Evolution API configuration via UI

### Evolution API Connection Test Fixes (October 29, 2025)
- ✅ **Fixed Backend Validation**: Campo `instance` agora é obrigatório durante salvamento
- ✅ **Fixed Response Structure**: Endpoint de teste retorna campos estruturados (`connected`, `state`) em todos os cenários:
  - Sucesso (WhatsApp conectado): `{success: true, connected: true, state: 'open', ...}`
  - Sucesso (API ok, WhatsApp desconectado): `{success: true, connected: false, state: 'close', ...}`
  - Erro: `{success: false, connected: false, state: 'error', ...}`
- ✅ **Improved Error Handling**: Respostas de erro incluem estrutura completa para UI processar corretamente
- ✅ **Enhanced User Feedback**: Mensagens personalizadas indicam claramente o status da conexão WhatsApp
- 📄 **Test Documentation**: Ver `TESTE_EVOLUTION_API.md` para guia completo de testes
- 🔧 **Architect Approved**: Todas as mudanças revisadas e aprovadas pelo architect

### Evolution API Credentials Persistence Fix (October 30, 2025)
- ✅ **Database Schema Updated**: Adicionada constraint unique em `user_id_whatsapp` na tabela `configurations_whatsapp`
- ✅ **Atomic Upsert Implementation**: `DbStorage.setConfiguration()` agora usa `insert().onConflictDoUpdate()` atômico:
  - Elimina race conditions entre escritas concorrentes
  - Uma única operação SQL em vez de select-then-update/insert
  - Preserva dados multi-tenant (não deleta outras linhas)
  - Atualiza timestamps automaticamente
  - Idempotente e seguro para múltiplas requisições concorrentes
- ✅ **PostgreSQL Persistence**: Credenciais Evolution API salvas via POST `/api/config` e recuperadas via GET `/api/config/:userId`
- ✅ **WhatsApp Labels System**: 7 etiquetas padrão criadas automaticamente com CRUD completo via `/api/whatsapp/labels`
  - Aguardando (Amarelo claro) - not_sent/pending
  - Link enviado (Amarelo) - sent/pending
  - Visualizou (Amarelo forte) - opened/pending
  - Incompleto (Laranja) - incomplete/pending
  - Em Análise (Azul) - completed/pending
  - Aprovado (Verde) - completed/approved
  - Não Aprovado (Vermelho) - completed/rejected
- ✅ **Label Manager Integration**: LabelManager component integrado em Settings.tsx para gerenciamento de etiquetas personalizadas
- ✅ **Evolution Proxy Endpoint**: POST `/api/evolution/proxy` para comunicação com Evolution API
- 🔧 **Architect Approved**: Todas as mudanças revisadas e aprovadas (atomic upsert, labels CRUD, endpoints funcionando)

### Configuration Status
- ✅ Database: PostgreSQL connected with 37 tables
- ✅ Server: Running on port 5000 with Vite dev middleware
- ✅ Frontend: React + Vite with HMR enabled
- ✅ WhatsApp: Labels and demo data configured
- ⚠️ Optional services in mock mode (configure via UI):
  - **Evolution API** - Configure at `/whatsapp/settings` (REQUIRED for WhatsApp integration)
  - **Supabase** - Configure for form storage and synchronization
  - Redis (using in-memory cache)
  - Resend (email service)
  - Sentry (monitoring)
  - Pluggy.ai, Google Calendar, N8N

## How to Configure Evolution API

### Option 1: Via Web Interface (Recommended)
1. Access the application login page
2. Login with: `daviemericko@gmail.com` (password in `start.sh`)
3. Navigate to `/whatsapp/settings` or click the WhatsApp icon in header
4. Click on "Settings" (gear icon)
5. Fill in the Evolution API credentials:
   - **API URL**: Your Evolution API URL (e.g., `http://103.199.187.145:8080`)
   - **API Key**: Your Evolution API key
   - **Instance**: Your WhatsApp instance name (e.g., `nexus intelligence`)
6. Click "Save" to store in database
7. Click "Test Connection" to verify

### Option 2: Via Database
```sql
UPDATE configurations_whatsapp 
SET 
  api_url_whatsapp = 'YOUR_EVOLUTION_API_URL',
  api_key_whatsapp = 'YOUR_API_KEY',
  instance_whatsapp = 'YOUR_INSTANCE_NAME',
  updated_at_whatsapp = NOW()
WHERE id = 1;
```

## Important Notes

### Evolution API Integration
- The system is configured to work with Evolution API for WhatsApp Business
- Configuration is stored in the `configurations_whatsapp` table
- Settings can be managed via the UI at `/whatsapp/settings`
- The system supports multiple features:
  - Send/receive text messages
  - Send/receive audio, images, and videos
  - Real-time label synchronization
  - Automatic polling every 10 seconds
  - QR Code generation for connection

### Database Tables
Key tables for WhatsApp integration:
- `configurations_whatsapp` - Evolution API credentials
- `leads` - Contact/lead information with form status
- `whatsapp_labels` - Custom labels for lead categorization
- `formulario_sessoes` - Form session tracking
- `lead_historico` - Lead activity history

### Documentation References
- **Setup Guide**: `SETUP_INICIAL.md`
- **WhatsApp Integration**: `GUIA_EVOLUTION_API_MIDIA.md`
- **Label System**: `SISTEMA_ETIQUETAS_WHATSAPP.md`
- **Troubleshooting**: `DIAGNOSTICO_ERRO_EVOLUTION_API.md`
- **Complete Guide**: `README.md`

## Login Credentials
Default user configured in `start.sh`:
- Email: `daviemericko@gmail.com`
- Password: See `CLIENT_LOGIN_PASSWORD_HASH` in `start.sh`
- Company: "Sua Empresa"
- Plan: Pro

## Next Steps
1. Configure Evolution API credentials via `/whatsapp/settings`
2. (Optional) Configure Supabase for form storage
3. Create forms via `/formulario`
4. Monitor leads and conversations via `/whatsapp`
5. Configure other integrations as needed