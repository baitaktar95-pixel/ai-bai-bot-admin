# ⚡ Quick Start Guide

Get your admin panel running in 10 minutes!

## 🎯 Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ running locally
- Your Telegram Bot Token
- Your Telegram User ID: send `/start` to @userinfobot

---

## 🚀 Setup in 5 Commands

### 1. Clone & Install Backend

```bash
cd ai_bai_bot_admin/backend
npm install
```

### 2. Configure Backend

Create `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:

```env
TELEGRAM_BOT_TOKEN=8445027454:AAHiaxwQeC8LbTGIDHiM1R1XfghB7hkiVPw
ADMIN_USER_IDS=5383761618
DB_HOST=localhost
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=ai_bai_bot_admin
```

### 3. Create Database

```bash
# In psql or pgAdmin:
CREATE DATABASE ai_bai_bot_admin;
```

### 4. Start Backend

```bash
npm run start:dev
```

Backend runs on `http://localhost:3001` ✅

---

### 5. Setup Frontend (New Terminal)

```bash
cd ../frontend
npm install

# Create env file
echo "NEXT_PUBLIC_API_URL=http://localhost:3001" > .env.local

# Start frontend
npm run dev
```

Frontend runs on `http://localhost:3000` ✅

---

## 🤖 Add to Telegram Bot

Add to your `bot.py`:

```python
from telegram import InlineKeyboardButton, InlineKeyboardMarkup, WebAppInfo

async def admin_panel_command(self, update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Open Admin Panel"""
    if update.effective_user.id != 5383761618:  # Your user ID
        return

    keyboard = [[
        InlineKeyboardButton(
            "🎛️ Open Admin Panel",
            web_app=WebAppInfo(url="http://localhost:3000")
        )
    ]]

    await update.message.reply_text(
        "Click to open admin panel:",
        reply_markup=InlineKeyboardMarkup(keyboard)
    )

# Register in setup_handlers():
self.app.add_handler(CommandHandler("panel", self.admin_panel_command))
```

---

## 🧪 Test It!

1. **Start your Python bot**: `python bot.py`
2. **Open Telegram**, find your bot
3. **Send**: `/panel`
4. **Click**: "🎛️ Open Admin Panel" button
5. **See**: Beautiful dashboard! 🎉

---

## 📱 Screenshot

You should see:
- ✅ "Welcome, [Your Name]"
- ✅ Live stats indicator
- ✅ Today's summary card
- ✅ Stats grid (subscribers, active users, posts, messages)
- ✅ Apple-style minimal UI

---

## 🐛 Common Issues

### "Not running in Telegram WebApp"

➡️ You must open through Telegram bot button, not in browser!

### "Invalid Telegram WebApp data"

➡️ Check `TELEGRAM_BOT_TOKEN` in `backend/.env` is correct

### "Access denied. Not an admin user"

➡️ Check your user ID in `ADMIN_USER_IDS` matches your Telegram ID

### Database connection error

➡️ Run: `CREATE DATABASE ai_bai_bot_admin;` in PostgreSQL

---

## 🎨 Customize

### Change Admin Users

Edit `backend/.env`:

```env
ADMIN_USER_IDS=5383761618,123456789,987654321
```

### Change Color Theme

Edit `frontend/tailwind.config.ts`:

```typescript
colors: {
  primary: {
    500: '#0ea5e9',  // Change this!
    600: '#0284c7',
  },
}
```

---

## 🚀 Deploy to Production

See detailed guide: [DEPLOYMENT.md](DEPLOYMENT.md)

Quick summary:
1. Deploy backend to Railway.app
2. Deploy frontend to Vercel
3. Update bot with production URLs
4. Configure @BotFather menu button

---

## 📚 Full Documentation

- **README.md** - Complete overview
- **DEPLOYMENT.md** - Production deployment
- **INTEGRATION.md** - Bot integration guide

---

**Ready to go! 🎉**

Questions? Check troubleshooting in README.md!
