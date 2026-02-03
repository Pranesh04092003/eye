let notificationInterval;
let messageCount = 0;
let isRunning = false;

const form = document.getElementById('notificationForm');
const phoneInput = document.getElementById('phoneNumber');
const messageInput = document.getElementById('message');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const statusMessage = document.getElementById('statusMessage');
const counter = document.getElementById('counter');

// Form submission
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!phoneInput.value.trim()) {
        showStatus('Please enter your WhatsApp number', 'error');
        return;
    }

    if (!messageInput.value.trim()) {
        showStatus('Please enter a message', 'error');
        return;
    }

    const interval = document.querySelector('input[name="interval"]:checked')?.value;
    if (!interval) {
        showStatus('Please select a time interval', 'error');
        return;
    }

    // Format phone number (remove spaces and +)
    let formattedPhone = phoneInput.value.replace(/\s+/g, '');
    if (!formattedPhone.startsWith('+')) {
        formattedPhone = '+' + formattedPhone;
    }

    startNotifications(formattedPhone, messageInput.value, parseInt(interval));
});

// Stop button
stopBtn.addEventListener('click', () => {
    stopNotifications();
});

async function startNotifications(phoneNumber, message, intervalSeconds) {
    isRunning = true;
    messageCount = 0;
    startBtn.disabled = true;
    stopBtn.disabled = false;
    phoneInput.disabled = true;
    messageInput.disabled = true;
    document.querySelectorAll('input[name="interval"]').forEach(r => r.disabled = true);

    showStatus(`✅ Notifications started! Sending every ${formatInterval(intervalSeconds)}`, 'active');
    counter.style.display = 'block';

    // Send first message immediately
    await sendMessage(phoneNumber, message);

    // Set up recurring messages
    notificationInterval = setInterval(async () => {
        if (isRunning) {
            await sendMessage(phoneNumber, message);
        }
    }, intervalSeconds * 1000);
}

async function sendMessage(phoneNumber, message) {
    try {
        messageCount++;
        updateCounter();

        const response = await fetch('/api/send-message', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                to: phoneNumber,
                message: message
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to send message');
        }

        console.log('Message sent:', data);
        showStatus(`✅ Message #${messageCount} sent at ${new Date().toLocaleTimeString()}`, 'success');

    } catch (error) {
        console.error('Error:', error);
        showStatus(`❌ Error: ${error.message}`, 'error');
    }
}

function stopNotifications() {
    isRunning = false;
    clearInterval(notificationInterval);
    startBtn.disabled = false;
    stopBtn.disabled = true;
    phoneInput.disabled = false;
    messageInput.disabled = false;
    document.querySelectorAll('input[name="interval"]').forEach(r => r.disabled = false);
    counter.style.display = 'none';
    messageCount = 0;
    showStatus(`⏹️ Notifications stopped. Sent ${messageCount} messages.`, '');
}

function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = `status ${type}`;
    if (type) {
        statusMessage.style.display = 'block';
    }
}

function updateCounter() {
    const timeLeft = calculateNextSend();
    counter.textContent = `📨 Messages sent: ${messageCount} | Next send in: ${timeLeft}`;
}

function calculateNextSend() {
    const interval = document.querySelector('input[name="interval"]:checked')?.value;
    if (!interval) return 'N/A';
    return formatInterval(parseInt(interval));
}

function formatInterval(seconds) {
    if (seconds < 60) {
        return `${seconds}s`;
    } else if (seconds < 3600) {
        return `${Math.floor(seconds / 60)}m`;
    } else if (seconds < 86400) {
        return `${Math.floor(seconds / 3600)}h`;
    }
    return `${Math.floor(seconds / 86400)}d`;
}
