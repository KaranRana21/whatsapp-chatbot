require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');

const connectDB = require('./config/db');
const whatsappWebhook = require('./routes/whatsappWebhook');

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

connectDB();

/**
 * WhatsApp webhook
 */
app.use('/webhook/whatsapp', whatsappWebhook);

/**
 * 🔴 CRITICAL:
 * Serve ICS files in a way Twilio + WhatsApp can actually download.
 * This bypasses ngrok’s browser warning and forces a real file download.
 */
app.get('/tmp/:filename', (req, res) => {
  const filePath = path.join(__dirname, 'tmp', req.params.filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).send('File not found');
  }

  // 🔥 REQUIRED FOR NGROK + TWILIO
  res.setHeader('ngrok-skip-browser-warning', 'true');

  // Proper calendar MIME type
  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');

  // Force download
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="${req.params.filename}"`
  );

  res.sendFile(filePath);
});

/**
 * Start server
 */
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
