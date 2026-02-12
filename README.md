# 🤖 AI_Bai_Bot Admin Panel

Telegram Mini App admin panel for AI_Bai_Bot with Apple/Tesla-inspired minimalist design.

## 🏗️ Architecture

- **Backend**: NestJS + TypeScript + PostgreSQL
- **Frontend**: Next.js 14 + React + Tailwind CSS
- **Auth**: Telegram WebApp initData validation
- **Deployment**: Railway/Vercel

## 📁 Project Structure

```
ai_bai_bot_admin/
├── backend/          # NestJS API
│   ├── src/
│   │   ├── auth/            # Telegram WebApp authentication
│   │   ├── dashboard/       # Dashboard stats
│   │   ├── common/entities/ # Database entities
│   │   └── main.ts
│   ├── package.json
│   └── .env
│
├── frontend/         # Next.js WebApp
│   ├── app/
│   │   ├── page.tsx         # Main dashboard page
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Dashboard.tsx    # Main dashboard component
│   │   ├── StatsCard.tsx    # Stats card component
│   │   └── Loading.tsx
│   ├── lib/
│   │   └── telegram.ts      # Telegram WebApp hook
│   ├── package.json
│   └── .env.local
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 14+
- Telegram Bot Token
- Your Telegram User ID

### 1. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your credentials
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_BOT_SECRET=your_bot_secret
ADMIN_USER_IDS=5383761618
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=ai_bai_bot_admin

# Run database migrations (auto in dev mode)
# Start backend
npm run start:dev
```

Backend will run on `http://localhost:3001`

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:3001" > .env.local

# Start frontend
npm run dev
```

Frontend will run on `http://localhost:3000`

### 3. Create PostgreSQL Database

```sql
CREATE DATABASE ai_bai_bot_admin;
```

Tables will be created automatically by TypeORM.

### 4. Add WebApp Button to Bot

Add this code to your Python bot (`bot.py`):

```python
from telegram import InlineKeyboardButton, InlineKeyboardMarkup, WebAppInfo

async def admin_panel_command(self, update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Open Admin Panel"""
    user_id = update.effective_user.id

    # Check if user is admin
    if user_id != Config.ADMIN_USER_ID:
        await update.message.reply_text("❌ Access denied")
        return

    # Create WebApp button
    keyboard = [[
        InlineKeyboardButton(
            "🎛️ Open Admin Panel",
            web_app=WebAppInfo(url="https://your-frontend-url.vercel.app")
        )
    ]]

    reply_markup = InlineKeyboardMarkup(keyboard)
    await update.message.reply_text(
        "🤖 *AI_Bai_Bot Admin Panel*\n\n"
        "Click the button below to open the admin panel:",
        reply_markup=reply_markup,
        parse_mode='Markdown'
    )

# Register command
self.app.add_handler(CommandHandler("panel", self.admin_panel_command))
```

## 📱 Telegram Bot Setup

### 1. Register WebApp Domain

Talk to @BotFather:

```
/mybots
→ Select your bot
→ Bot Settings
→ Menu Button
→ Configure Menu Button
→ Send your WebApp URL: https://your-frontend-url.vercel.app
```

### 2. Test WebApp

1. Open your bot in Telegram
2. Send `/panel` command
3. Click "Open Admin Panel" button
4. Admin panel should open in Telegram WebApp

## 🌐 Deployment

### Option 1: Railway (Backend)

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Add PostgreSQL database:
   - Click "New" → "Database" → "PostgreSQL"
5. Add environment variables:
   ```
   TELEGRAM_BOT_TOKEN=your_token
   ADMIN_USER_IDS=5383761618
   FRONTEND_URL=https://your-vercel-app.vercel.app
   ```
6. Deploy!

### Option 2: Vercel (Frontend)

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your repository
4. Set root directory to `frontend`
5. Add environment variable:
   ```
   NEXT_PUBLIC_API_URL=https://your-railway-backend.up.railway.app
   ```
6. Deploy!

### Update Bot Command

After deployment, update `/panel` command with your Vercel URL:

```python
web_app=WebAppInfo(url="https://your-app.vercel.app")
```

## 🔒 Security

- ✅ Telegram WebApp initData validation
- ✅ HMAC signature verification
- ✅ Admin user whitelist
- ✅ 24-hour auth expiration
- ✅ CORS protection
- ✅ Request guards on all endpoints

## 🎨 Features

### Current (v1.0)

- ✅ Telegram WebApp authentication
- ✅ Dashboard with live stats
- ✅ Subscriber analytics (today/week/month)
- ✅ Post statistics
- ✅ Apple/Tesla minimal UI
- ✅ Mobile-responsive design

### Coming Soon (v2.0)

- 📊 Advanced analytics with charts
- 👥 Subscriber management
- 📝 Post creation & scheduling
- 📈 Reports & exports
- ⚙️ Settings panel
- 🔔 Push notifications

## 🐛 Troubleshooting

### "Not running in Telegram WebApp"

- Make sure you're opening the app through Telegram bot button
- Check that Telegram Web App script is loaded in `layout.tsx`

### "Invalid Telegram WebApp data"

- Verify `TELEGRAM_BOT_TOKEN` in backend `.env`
- Check that bot token matches the one in @BotFather

### "Access denied. Not an admin user"

- Verify your Telegram user ID: send `/start` to @userinfobot
- Add your user ID to `ADMIN_USER_IDS` in backend `.env`

### Database connection error

- Check PostgreSQL is running
- Verify database credentials in `.env`
- Run `CREATE DATABASE ai_bai_bot_admin;`

## 📄 API Endpoints

### Authentication

```
POST /auth/verify
Body: { "initData": "telegram_init_data_string" }
Response: { "success": true, "user": {...} }
```

### Dashboard

```
GET /dashboard/stats
Headers: { "x-telegram-init-data": "..." }
Response: { "subscribers": {...}, "posts": {...}, ... }
```

## 🤝 Adding More Admins

Edit `backend/.env`:

```env
ADMIN_USER_IDS=5383761618,123456789,987654321
```

Comma-separated list of Telegram user IDs.

## 📚 Tech Stack

- **Backend Framework**: NestJS 10
- **Database**: PostgreSQL 14
- **ORM**: TypeORM 0.3
- **Frontend Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS 3
- **Telegram Integration**: @telegram-apps/sdk
- **HTTP Client**: Axios
- **Language**: TypeScript 5

## 🎯 Next Steps

1. ✅ Test admin panel in Telegram
2. 📊 Add charts with recharts
3. 👥 Implement subscriber management
4. 📝 Add post creation form
5. 🔔 Setup push notifications
6. 📈 Export reports to CSV/PDF

## 📞 Support

- **Telegram**: @your_support_bot
- **Email**: support@example.com
- **GitHub Issues**: [Create Issue](https://github.com/your-repo/issues)

---

**Made with ❤️ for AI_Bai_Bot**
