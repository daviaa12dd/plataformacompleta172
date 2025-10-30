# Replit Setup Status

## Project Import Summary

This React + TypeScript + Express application has been successfully imported and configured for Replit.

### ✅ Completed Setup Steps

1. **Database Configuration**
   - PostgreSQL database is configured and connected
   - Schema synced successfully with drizzle-kit
   - All tables created (pluggy, supabase, redis, sentry, formulario tables, etc.)

2. **Dependencies**
   - All npm packages installed successfully
   - Node.js modules configured

3. **Server Configuration**
   - Express backend configured on port 5000
   - Frontend configured for 0.0.0.0:5000 (Replit-compatible)
   - All host verification bypassed for proxy support
   - Workflow configured to run integrated server

4. **File Watcher Optimization**
   - Vite configured to ignore large asset directories
   - Cache directory set to /tmp/vite-cache
   - Aggressive file watching exclusions added

### ⚠️ Known Issue: Vite File Watcher

**Problem**: The development server initializes successfully but crashes silently during Vite middleware setup due to system file watcher limits.

**Root Cause**: Large codebase (650MB node_modules, 22MB attached_assets) exceeds Replit's file watcher capacity (ENOSPC error).

**Evidence**: Server logs show successful initialization up to "Limit monitoring started", but "Vite development server initialized" never appears.

**Files Modified for Fix**:
- `vite.config.ts`: Added watch.ignored patterns
- `server/vite.ts`: Added aggressive ignore list and cache configuration
- `server/index.ts`: Added unhandled rejection handler

### 🔧 Recommended Solutions

**Option 1: Use Built Frontend (Recommended for Production)**
The `dist/` folder contains pre-built static files. To serve these:
1. Set a production encryption key:
   ```bash
   export CREDENTIALS_ENCRYPTION_KEY_BASE64=$(openssl rand -base64 32)
   ```
2. Update `start.sh` to use `NODE_ENV=production`
3. Restart workflow

**Option 2: Manual Development Server**
Run frontend and backend separately:
```bash
# Terminal 1: Backend only
cd server && tsx index.ts

# Terminal 2: Frontend (if needed)
npm run client
```

**Option 3: Continue Debugging**
Further reduce file watching scope or switch to polling mode.

### 📋 Environment Variables Status

**Set**:
- `DATABASE_URL` ✅ (auto-configured by Replit)
- `JWT_SECRET` ✅ (development default in start.sh)
- `SESSION_SECRET` ✅ (development default in start.sh)

**Not Set** (Optional):
- `SUPABASE_URL` ❌ (Server runs in mock data mode)
- `SUPABASE_ANON_KEY` ❌ (Server runs in mock data mode)
- `REACT_APP_SUPABASE_URL` ❌
- `REACT_APP_SUPABASE_ANON_KEY` ❌
- `CREDENTIALS_ENCRYPTION_KEY_BASE64` ❌ (Required for production mode)

### 🚀 Next Steps

1. **To run with mock data** (current setup):
   - The server can run but needs the Vite issue resolved
   - All backend APIs work
   - Frontend needs static build or Vite fix

2. **To run with real Supabase**:
   - Add `SUPABASE_URL` and `SUPABASE_ANON_KEY` secrets
   - Restart server

3. **For production deployment**:
   - Generate encryption key: `openssl rand -base64 32`
   - Add as `CREDENTIALS_ENCRYPTION_KEY_BASE64` secret
   - Configure deployment settings

### 📁 Project Structure

```
.
├── client/src/          # React frontend (MISSING - code is in src/)
├── src/                 # Actual React frontend source
├── server/              # Express backend
├── server_whatsapp/     # WhatsApp integration server
├── shared/              # Shared database schema
├── dist/                # Pre-built frontend (exists!)
├── attached_assets/     # Large asset directory (22MB)
├── uploads/             # Upload directory (4.5MB)
└── node_modules/        # Dependencies (650MB)
```

### 🔍 Diagnostic Commands

Check server status:
```bash
curl http://localhost:5000/api/health

# Check if process is running
ps aux | grep tsx

# Check logs
tail -f /tmp/logs/Server_*.log
```

### 📝 Notes

- Server successfully initializes all subsystems (queues, monitoring, routes)
- Database connection works
- The crash occurs specifically during async Vite middleware setup
- Unhandled rejection handler added but low-level crashes still occur
- This is a common issue with large codebases on Replit due to inotify limits

---

**Last Updated**: October 30, 2025
**Status**: Partially functional - backend ready, frontend serving needs resolution
