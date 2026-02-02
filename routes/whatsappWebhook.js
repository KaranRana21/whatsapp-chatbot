const express = require('express');
const router = express.Router();

const { findAnswer } = require('../services/knowledgeService');
const { isMeetingMessage } = require('../services/meetingDetector');
const { parseMeeting } = require('../services/meetingParser');
const { extractMeetingWithAI } = require('../services/aiMeetingExtractor');
const { generateICS } = require('../services/icsService');
const { saveICSFile } = require('../utils/icsFileStore');
const { sendText } = require('../utils/sendWhatsApp');
const {
  setPendingMeeting,
  getPendingMeeting,
  clearPendingMeeting
} = require('../services/pendingMeetingsStore');

router.post('/', async (req, res) => {
  const message = req.body.Body?.trim();
  const from = req.body.From;

  // 🔴 Always respond immediately
  res.status(200).send('OK');

  try {
    if (!message || !from) return;

    const lower = message.toLowerCase();

    // ---------- CONFIRMATION FLOW ----------
    const pending = getPendingMeeting(from);

    if (pending) {
      if (lower === 'yes' || lower === 'y') {
        const icsContent = await generateICS(pending.meetingData);
        const fileName = saveICSFile(icsContent);
        const mediaUrl = `${process.env.PUBLIC_BASE_URL}/tmp/${fileName}?ngrok-skip-browser-warning=1`;

        await sendText(
          from,
          `📅 Calendar invite created.\n\nTap here to add it to your calendar:\n${mediaUrl}`
        );

        clearPendingMeeting(from);
        return;
      }

      if (lower === 'no' || lower === 'n') {
        await sendText(from, '❌ Okay, I won’t create the calendar invite.');
        clearPendingMeeting(from);
        return;
      }

      await sendText(from, 'Please reply with **Yes** or **No**.');
      return;
    }

    // ---------- MEETING DETECTION ----------
    if (isMeetingMessage(message)) {
      let meetingData = parseMeeting(message);

      if (!meetingData) {
        await sendText(
          from,
          '📅 I detected a meeting, but couldn’t clearly understand the date or time. Can you please clarify?'
        );
        return;
      }

       // FIXED DESCRIPTION (NO AI, NO VARIATION)
  meetingData.description = `Meeting scheduled via WhatsApp.

Original message:
"${message}"

Created by WhatsApp Calendar Bot`;

      // Store pending confirmation
      setPendingMeeting(from, meetingData);

      const [y, m, d, h, min] = meetingData.start;

      await sendText(
        from,
        `📅 I found a meeting:\n\n` +
          `🗓 Date: ${d}/${m}/${y}\n` +
          `⏰ Time: ${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}\n` +
          `📍 Location: ${meetingData.location}\n\n` +
          `Should I create the calendar invite?\nReply **Yes** or **No**.`
      );

      return;
    }

    // ---------- KNOWLEDGE BASE ----------
    const answer = await findAnswer(message);
    await sendText(from, answer || '❌ I don’t have that information yet.');
  } catch (err) {
    console.error('❌ WhatsApp processing failed:', err.message);
  }
});

module.exports = router;
