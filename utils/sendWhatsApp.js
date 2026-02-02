const twilio = require('twilio');

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

async function sendText(to, message) {
  return client.messages.create({
    from: process.env.TWILIO_WHATSAPP_FROM,
    to,
    body: message
  });
}

async function sendMedia(to, message, mediaUrl) {
  return client.messages.create({
    from: process.env.TWILIO_WHATSAPP_FROM,
    to,
    body: message,
    mediaUrl: [mediaUrl]
  });
}

module.exports = { sendText, sendMedia };
