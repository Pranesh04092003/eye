# � Telegram Notification Scheduler

A simple web application to schedule and send automatic Telegram notifications at customizable intervals using the Telegram Bot API.

## Features

✅ **Simple Web Interface** - Beautiful, responsive design  
✅ **Customizable Time Intervals** - Send notifications every 1 min, 30 min, 1 hour, or 3 hours  
✅ **Custom Messages** - Send any message you want  
✅ **Real-time Status** - See when messages are sent  
✅ **Start/Stop Control** - Full control over notifications  
✅ **Official Telegram API** - Using Telegram Bot API  

## Prerequisites

Before using this application, you need:

- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **Telegram Account** - [Download Telegram](https://telegram.org/)
- **Telegram Bot** - Created via BotFather

## Installation & Setup

### Step 1: Clone/Download the Project

```bash
cd "c:\Users\pranrv\OneDrive - Capgemini\Desktop\new"
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Create a Telegram Bot

#### A. Open Telegram and Search for BotFather
1. Open Telegram app
2. Search for `@BotFather` (Telegram's official bot)
3. Click on it and start a conversation

#### B. Create Your Bot
1. Send: `/newbot`
2. Choose a name for your bot (e.g., "Notification Bot")
3. Choose a username for your bot (e.g., "my_notification_bot")
4. **Copy the API Token** - This is your `TELEGRAM_BOT_TOKEN`

**Example token:** `123456789:ABCdefGHIjklmnoPQRstuvWXYZabcdefgh`

### Step 4: Get Your Chat ID

#### Method 1: Using the Bot Yourself (Easiest)
1. Search for your bot username in Telegram (from Step 3)
2. Start the bot (click Start or send `/start`)
3. Send any message to your bot
4. Visit this URL in your browser (replace TOKEN with your actual token):
   ```
   https://api.telegram.org/botTOKEN/getUpdates
   ```
5. Look for `"chat":{"id":XXXXX}` - That's your Chat ID

#### Method 2: From a Group
1. Add your bot to a group
2. Send a message in the group
3. Use the same URL above to find the chat ID (will be negative for groups)

### Step 5: Configure Environment Variables

Create a `.env` file in the project root:

```
TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklmnoPQRstuvWXYZabcdefgh
TELEGRAM_CHAT_ID=987654321
PORT=3000
```

**Note:** 
- For personal messages: Chat ID is positive (e.g., `987654321`)
- For group messages: Chat ID is negative (e.g., `-123456789`)

## Running the Application

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The application will be available at: **http://localhost:3000**

## How to Use

1. **Open the Website**: Go to http://localhost:3000
2. **Telegram ID** (optional): Shows your Telegram username or ID
3. **Select Time Interval**: Choose how often to send notifications:
   - 1 Min (for testing)
   - 30 Min
   - 1 Hour
   - 3 Hours
4. **Enter Your Message**: Type the message you want to send (default: "message received")
5. **Click Start**: The notifications will begin immediately
6. **Click Stop**: To stop sending notifications at any time

## API Endpoints

### POST `/api/send-message`

Sends a Telegram message.

**Request:**
```json
{
  "message": "message received"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "messageId": 123456789,
  "timestamp": "2025-02-03T10:30:45.123Z"
}
```

### GET `/api/health`

Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2025-02-03T10:30:45.123Z",
  "telegramConfigured": true
}
```

## Troubleshooting

### Error: "Missing Telegram credentials"
- Make sure `.env` file exists with correct credentials
- Check that `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are set
- Restart the server after creating `.env`

### Error: "Failed to send message"
Common issues:
- ❌ Invalid bot token
- ❌ Invalid chat ID
- ❌ Chat ID mismatch (using group ID for personal, or vice versa)
- ❌ Bot not started in the chat

**Solutions:**
1. Verify your bot token from BotFather is correct
2. Make sure you have the correct Chat ID
3. Start a conversation with your bot first
4. Check server logs for specific error messages

### Messages not receiving?
1. Make sure you've started a conversation with your bot
2. Verify the Chat ID is correct (test it on the API URL)
3. Check if the bot token is valid
4. Try sending a test message from Telegram

**Test your credentials:**
```bash
# Replace TOKEN and CHAT_ID with your values
# Visit this URL in your browser:
https://api.telegram.org/botTOKEN/sendMessage?chat_id=CHAT_ID&text=Test
```

### Port already in use?
Change PORT in `.env` file:
```
PORT=3001
```

## Finding Your Chat ID (Step-by-Step)

1. **Get your bot token** from @BotFather
2. **Start your bot** - Search for your bot username and click Start
3. **Send a message** to your bot (any text)
4. **Visit this URL** in your browser:
   ```
   https://api.telegram.org/botYOUR_BOT_TOKEN/getUpdates
   ```
5. **Look for:**
   ```json
   {
     "ok": true,
     "result": [
       {
         "update_id": 123456789,
         "message": {
           "message_id": 1,
           "chat": {
             "id": 987654321,      // <-- THIS IS YOUR CHAT ID
             "first_name": "Your Name",
             "type": "private"
           },
           "text": "your message"
         }
       }
     ]
   }
   ```

## Project Structure

```
.
├── index.html                          # Frontend HTML
├── script.js                           # Frontend JavaScript
├── server.js                           # Backend Express server
├── package.json                        # Node.js dependencies
├── .env                                # Environment variables (create this)
├── .env.example                        # Example .env file
└── README.md                           # This file
```

## Security Notes

⚠️ **Important Security Tips:**

1. **Never commit `.env` file** - It contains sensitive credentials
2. **Keep Bot Token secret** - Don't share it with anyone
3. **Use environment variables** - Don't hardcode credentials
4. **For production**: 
   - Use a proper secret management service
   - Don't expose your bot token in client-side code
   - Implement rate limiting
   - Add authentication to your endpoints

## Message Formatting

Telegram supports HTML formatting:

```
<b>Bold</b>
<i>Italic</i>
<u>Underline</u>
<code>Code</code>
<pre>Preformatted</pre>
<a href="https://example.com">Link</a>
```

Example:
```
<b>Hello!</b> This is <i>italic</i> text.
```

## API Limits

Telegram Bot API rate limits:
- **No strict limit** - But don't send more than ~30-40 messages per second
- **For personal use:** Sending 1 message per minute is perfectly fine

## Advantages of Telegram

✅ No phone number sharing required  
✅ Free and unlimited messages  
✅ Instant delivery  
✅ Reliable notification service  
✅ Works globally  
✅ Simple API  
✅ No complex setup  

## Support & Links

- [Telegram Bot API Docs](https://core.telegram.org/bots/api)
- [Telegram BotFather](https://t.me/BotFather)
- [Node.js Documentation](https://nodejs.org/docs/)
- [Express Documentation](https://expressjs.com/)

## License

Free to use and modify for personal use.

---

**Made with ❤️ for Telegram notifications using official Telegram Bot API**
