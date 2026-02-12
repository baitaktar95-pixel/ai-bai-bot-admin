# 🔗 Integration with Python Bot

## Add Admin Panel Button to Your Bot

### 1. Add Command Handler to `bot.py`

Add this method to your `AIBaiBot` class in `bot.py`:

```python
async def admin_panel_command(self, update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Open Admin Panel (Telegram WebApp)"""
    user_id = update.effective_user.id

    # Check if user is admin
    if user_id != Config.ADMIN_USER_ID:
        await update.message.reply_text(
            "❌ Access denied. This command is only for administrators."
        )
        return

    # Create WebApp button
    keyboard = [[
        InlineKeyboardButton(
            "🎛️ Open Admin Panel",
            web_app=WebAppInfo(url="http://localhost:3000")  # Change after deployment
        )
    ]]

    reply_markup = InlineKeyboardMarkup(keyboard)

    await update.message.reply_text(
        "🤖 *AI_Bai_Bot Admin Panel*\n\n"
        "📊 View statistics and analytics\n"
        "👥 Manage subscribers\n"
        "📝 Create and schedule posts\n"
        "⚙️ Configure settings\n\n"
        "Click the button below to open:",
        reply_markup=reply_markup,
        parse_mode='Markdown'
    )
```

### 2. Register the Command

In the `setup_handlers()` method, add:

```python
# Admin panel command
self.app.add_handler(CommandHandler("panel", self.admin_panel_command))
```

### 3. Add Import at the Top

```python
from telegram import InlineKeyboardButton, InlineKeyboardMarkup, WebAppInfo
```

### 4. Update After Deployment

After deploying frontend to Vercel, update the URL:

```python
web_app=WebAppInfo(url="https://your-app.vercel.app")
```

## Sync Data from Python Bot to Admin Panel

### Option 1: Sync via API (Recommended)

Add this helper function to `bot.py`:

```python
import aiohttp

async def sync_subscriber_to_admin_panel(user_id: int, username: str, first_name: str):
    """Send subscriber data to admin panel backend"""
    try:
        async with aiohttp.ClientSession() as session:
            await session.post(
                'http://localhost:3001/subscribers/sync',  # Change after deployment
                json={
                    'userId': user_id,
                    'username': username,
                    'firstName': first_name,
                }
            )
    except Exception as e:
        logger.error(f"Failed to sync subscriber: {e}")
```

Call this function when a new user interacts with the bot:

```python
async def start_command(self, update: Update, context: ContextTypes.DEFAULT_TYPE):
    user = update.effective_user
    await sync_subscriber_to_admin_panel(
        user.id,
        user.username,
        user.first_name
    )
    # ... rest of start command
```

### Option 2: Shared Database

Configure PostgreSQL in Railway to be accessible externally, and update Python bot to use PostgreSQL instead of SQLite.

This requires:
1. Install `asyncpg` in Python bot
2. Update database connection to PostgreSQL
3. Keep same schema between Python and NestJS

## Complete Integration Example

Here's the full code to add to `bot.py`:

```python
# At the top with other imports
from telegram import InlineKeyboardButton, InlineKeyboardMarkup, WebAppInfo
import aiohttp

class AIBaiBot:
    # ... existing code ...

    async def sync_to_admin_panel(self, endpoint: str, data: dict):
        """Generic sync function to admin panel API"""
        api_url = os.getenv('ADMIN_PANEL_API_URL', 'http://localhost:3001')

        try:
            async with aiohttp.ClientSession() as session:
                async with session.post(
                    f"{api_url}/{endpoint}",
                    json=data,
                    headers={'Content-Type': 'application/json'}
                ) as response:
                    if response.status != 200:
                        logger.error(f"Admin panel sync failed: {await response.text()}")
        except Exception as e:
            logger.error(f"Admin panel sync error: {e}")

    async def admin_panel_command(self, update: Update, context: ContextTypes.DEFAULT_TYPE):
        """Open Admin Panel"""
        user_id = update.effective_user.id

        if user_id != Config.ADMIN_USER_ID:
            await update.message.reply_text("❌ Access denied")
            return

        keyboard = [[
            InlineKeyboardButton(
                "🎛️ Open Admin Panel",
                web_app=WebAppInfo(url=os.getenv('ADMIN_PANEL_URL', 'http://localhost:3000'))
            )
        ]]

        reply_markup = InlineKeyboardMarkup(keyboard)
        await update.message.reply_text(
            "🤖 *AI_Bai_Bot Admin Panel*\n\n"
            "Click the button to open admin panel:",
            reply_markup=reply_markup,
            parse_mode='Markdown'
        )

    def setup_handlers(self):
        """Setup all command and message handlers"""
        # ... existing handlers ...

        # Admin panel
        self.app.add_handler(CommandHandler("panel", self.admin_panel_command))

        logger.info("✅ Обработчики настроены")
```

Add to `.env`:

```env
ADMIN_PANEL_URL=http://localhost:3000
ADMIN_PANEL_API_URL=http://localhost:3001
```

After deployment, update to:

```env
ADMIN_PANEL_URL=https://your-app.vercel.app
ADMIN_PANEL_API_URL=https://your-backend.railway.app
```

## Testing Integration

1. Start backend: `cd backend && npm run start:dev`
2. Start frontend: `cd frontend && npm run dev`
3. Start Python bot: `python bot.py`
4. In Telegram, send `/panel` to your bot
5. Click "Open Admin Panel" button
6. Should open admin panel in Telegram WebApp!

## Production Deployment Checklist

- [ ] Deploy backend to Railway
- [ ] Deploy frontend to Vercel
- [ ] Update `ADMIN_PANEL_URL` in Python bot `.env`
- [ ] Update `ADMIN_PANEL_API_URL` in Python bot `.env`
- [ ] Add environment variables to Railway:
  - `TELEGRAM_BOT_TOKEN`
  - `ADMIN_USER_IDS`
  - `FRONTEND_URL`
- [ ] Configure @BotFather Menu Button
- [ ] Test `/panel` command in production
- [ ] Verify authentication works
- [ ] Check stats are loading correctly

## Troubleshooting

### Button doesn't show WebApp

- Make sure you imported `WebAppInfo`
- Check URL is accessible
- Verify bot token is correct

### WebApp opens but shows error

- Check backend is deployed and running
- Verify `FRONTEND_URL` in backend matches Vercel URL
- Check CORS is configured correctly

### Authentication fails

- Verify `TELEGRAM_BOT_TOKEN` in backend matches your bot
- Check your user ID is in `ADMIN_USER_IDS`
- Make sure you're opening from Telegram app, not browser

---

Ready to integrate! 🚀
