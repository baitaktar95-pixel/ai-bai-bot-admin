# 🚀 Deployment Guide

Step-by-step guide to deploy AI_Bai_Bot Admin Panel to production.

## Overview

- **Backend**: Railway.app (NestJS + PostgreSQL)
- **Frontend**: Vercel (Next.js)
- **Total Cost**: ~$5-10/month

---

## 📦 Step 1: Prepare for Deployment

### 1.1 Create GitHub Repository

```bash
cd ai_bai_bot_admin
git init
git add .
git commit -m "Initial commit: AI_Bai_Bot Admin Panel"

# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/ai-bai-bot-admin.git
git branch -M main
git push -u origin main
```

### 1.2 Verify Project Structure

Make sure you have:
- ✅ `backend/` folder
- ✅ `frontend/` folder
- ✅ `README.md`
- ✅ `.gitignore` files

---

## 🚂 Step 2: Deploy Backend to Railway

### 2.1 Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click "Login with GitHub"
3. Authorize Railway

### 2.2 Create New Project

1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose `ai-bai-bot-admin` repository
4. Railway will detect NestJS automatically

### 2.3 Add PostgreSQL Database

1. In your project, click "New" button
2. Select "Database" → "PostgreSQL"
3. Database will be created and automatically linked

### 2.4 Configure Backend Service

1. Click on your backend service
2. Go to "Settings" tab
3. Set "Root Directory" to `backend`
4. Set "Start Command" to `npm run start:prod`

### 2.5 Add Environment Variables

Go to "Variables" tab and add:

```env
TELEGRAM_BOT_TOKEN=8445027454:AAHiaxwQeC8LbTGIDHiM1R1XfghB7hkiVPw
ADMIN_USER_IDS=5383761618
NODE_ENV=production
PORT=3001
```

PostgreSQL variables are auto-added by Railway:
- `DATABASE_URL` ✅ (automatically set)

Update `app.module.ts` to use `DATABASE_URL`:

```typescript
TypeOrmModule.forRoot({
  type: 'postgres',
  url: process.env.DATABASE_URL, // Railway provides this
  entities: [__dirname + '/**/*.entity{.ts,.js}'],
  synchronize: process.env.NODE_ENV !== 'production',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
}),
```

### 2.6 Deploy Backend

1. Click "Deploy"
2. Wait for build to complete (~3-5 minutes)
3. Check logs for "🚀 Backend server running"
4. Copy your backend URL (e.g., `https://ai-bai-bot-backend.up.railway.app`)

---

## ▲ Step 3: Deploy Frontend to Vercel

### 3.1 Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" → "Continue with GitHub"
3. Authorize Vercel

### 3.2 Import Project

1. Click "Add New..." → "Project"
2. Import `ai-bai-bot-admin` from GitHub
3. Click "Import"

### 3.3 Configure Frontend

**Framework Preset**: Next.js ✅ (auto-detected)

**Root Directory**: `frontend`

**Build Command**: `npm run build` (default)

**Output Directory**: `.next` (default)

### 3.4 Add Environment Variables

Click "Environment Variables" and add:

```env
NEXT_PUBLIC_API_URL=https://your-backend.up.railway.app
```

Replace with your actual Railway backend URL from Step 2.6.

### 3.5 Deploy Frontend

1. Click "Deploy"
2. Wait for build (~2-3 minutes)
3. Get your frontend URL (e.g., `https://ai-bai-bot-admin.vercel.app`)

---

## 🔧 Step 4: Update Cross-Service Configuration

### 4.1 Update Backend FRONTEND_URL

Go back to Railway → Backend service → Variables:

Add:
```env
FRONTEND_URL=https://ai-bai-bot-admin.vercel.app
```

Replace with your actual Vercel URL.

Click "Redeploy" to apply changes.

### 4.2 Update Python Bot

In your Python bot's `.env` file:

```env
ADMIN_PANEL_URL=https://ai-bai-bot-admin.vercel.app
ADMIN_PANEL_API_URL=https://your-backend.up.railway.app
```

Push changes and redeploy Python bot on Railway.

---

## 🤖 Step 5: Configure Telegram Bot

### 5.1 Register WebApp with BotFather

1. Open Telegram, find @BotFather
2. Send `/mybots`
3. Select your bot: `AI_Bai_Bot`
4. Click "Bot Settings"
5. Click "Menu Button"
6. Click "Configure Menu Button"
7. Send your Vercel URL: `https://ai-bai-bot-admin.vercel.app`

### 5.2 Add /panel Command Description

Still in @BotFather:

1. Click "Edit Commands"
2. Add this line:

```
panel - Open admin panel
```

Full commands list:

```
start - Start the bot
help - Show help
admin - Admin statistics
panel - Open admin panel
digest - Generate AI news digest
stats - Show bot statistics
sources - List monitored sources
```

---

## ✅ Step 6: Test Deployment

### 6.1 Test Backend API

```bash
curl https://your-backend.up.railway.app/auth/check-admin \
  -H "Content-Type: application/json" \
  -d '{"userId": 5383761618}'
```

Should return:
```json
{"isAdmin": true}
```

### 6.2 Test Frontend

1. Open your Vercel URL in browser
2. You should see "Not running in Telegram WebApp" (expected)
3. Check browser console for errors (should be none)

### 6.3 Test in Telegram

1. Open your bot in Telegram
2. Send `/panel`
3. Click "🎛️ Open Admin Panel" button
4. Admin panel should open with dashboard!

---

## 🐛 Troubleshooting

### Backend won't start

**Check Logs**:
1. Railway → Service → Logs
2. Look for error messages

**Common issues**:
- Missing environment variables → Add in Variables tab
- Database connection error → Check DATABASE_URL is set
- Port conflict → Set `PORT=3001` in variables

### Frontend won't open in Telegram

**Check**:
- ✅ CORS is enabled in backend (main.ts)
- ✅ Frontend URL is correct in backend variables
- ✅ Telegram script is loaded in layout.tsx

**Fix CORS**:

In `backend/src/main.ts`, ensure:

```typescript
app.enableCors({
  origin: [
    process.env.FRONTEND_URL,
    'https://web.telegram.org',
  ],
  credentials: true,
});
```

### "Invalid Telegram WebApp data"

**Check**:
- ✅ TELEGRAM_BOT_TOKEN is correct in Railway
- ✅ Opening from Telegram app, not browser
- ✅ Bot token matches @BotFather

### Database tables not created

**Railway auto-creates tables**, but if needed:

1. Railway → PostgreSQL service → Data tab
2. Click "Query"
3. Run:

```sql
SELECT * FROM information_schema.tables
WHERE table_schema = 'public';
```

Should show: `subscribers`, `posts` tables.

---

## 🔄 Continuous Deployment

### Auto-Deploy on Git Push

Both Railway and Vercel auto-deploy when you push to GitHub!

```bash
# Make changes
git add .
git commit -m "Update feature"
git push

# Railway and Vercel will auto-deploy! 🚀
```

---

## 📊 Monitoring

### Railway Logs

View real-time logs:
1. Railway → Service → Logs
2. Enable "Follow" to auto-scroll

### Vercel Analytics

1. Vercel → Project → Analytics
2. View page views, load times, etc.

### Database Monitoring

1. Railway → PostgreSQL → Metrics
2. View connections, queries, storage

---

## 💰 Costs

### Railway

- **Hobby Plan**: $5/month
  - 500 hours execution
  - $5 free credit/month (covers most small apps)
  - PostgreSQL included

### Vercel

- **Hobby Plan**: FREE
  - Unlimited projects
  - 100GB bandwidth/month
  - Serverless functions

**Total**: ~$5-10/month (can be $0 with Railway free credit)

---

## 🎉 Success Checklist

- [ ] Backend deployed to Railway
- [ ] Frontend deployed to Vercel
- [ ] PostgreSQL database created
- [ ] All environment variables set
- [ ] Python bot updated with WebApp URL
- [ ] @BotFather menu button configured
- [ ] `/panel` command works in Telegram
- [ ] Admin panel opens and shows stats
- [ ] Authentication working
- [ ] Stats loading correctly

---

## 📈 Next Steps

1. **Add more features**:
   - Subscriber management
   - Post creation
   - Charts and graphs

2. **Custom Domain** (optional):
   - Vercel: Settings → Domains → Add
   - Railway: Settings → Domains → Generate

3. **Monitoring**:
   - Setup error tracking (Sentry)
   - Add performance monitoring
   - Configure alerts

4. **Backup**:
   - Railway → PostgreSQL → Backups
   - Enable automated backups

---

**🎉 Congratulations! Your admin panel is live!**

Open Telegram, send `/panel` to your bot, and enjoy! 🚀
