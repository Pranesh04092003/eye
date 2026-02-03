const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const axios = require('axios');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Telegram credentials from environment variables
const botToken = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;

// Validate Telegram credentials
if (!botToken || !chatId) {
    console.error('❌ Error: Telegram credentials not found in .env file');
    console.error('Please set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID');
    process.exit(1);
}

// Telegram API endpoint
const TELEGRAM_API_URL = `https://api.telegram.org/bot${botToken}/sendMessage`;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Route to serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// API endpoint to send Telegram message
app.post('/api/send-message', async (req, res) => {
    try {
        const { to, message } = req.body;

        // Validation
        if (!message) {
            return res.status(400).json({
                error: 'Missing required field: message'
            });
        }

        console.log(`💬 Sending Telegram message: "${message}"`);

        // Send message via Telegram Bot API
        const response = await axios.post(
            TELEGRAM_API_URL,
            {
                chat_id: chatId,
                text: message,
                parse_mode: 'HTML'
            }
        );

        const messageId = response.data.result.message_id;
        console.log(`✅ Message sent successfully! Message ID: ${messageId}`);

        res.json({
            success: true,
            message: 'Message sent successfully',
            messageId: messageId,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('❌ Error sending message:', error.response?.data || error.message);
        const errorMessage = error.response?.data?.description || error.message;
        res.status(error.response?.status || 500).json({
            error: `Failed to send message: ${errorMessage}`
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        telegramConfigured: !!(botToken && chatId)
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║   Telegram Notification Scheduler      ║
║   Server running on port ${PORT}           ║
║   http://localhost:${PORT}                    ║
╚════════════════════════════════════════╝
    `);
    console.log('✅ Telegram Bot API configured');
    console.log(`📱 Chat ID: ${chatId}`);
});
