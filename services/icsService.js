const { createEvent } = require('ics');

/**
 * Generates an ICS calendar event compatible with Google / Apple / Outlook
 */
function generateICS(eventData) {
  return new Promise((resolve, reject) => {
    if (!eventData || !eventData.start || !eventData.title) {
      return reject(
        new Error('Invalid event data: title and start are required')
      );
    }

    // Calculate END time explicitly (Google Calendar requirement)
    const [y, m, d, h, min] = eventData.start;
    const durationMinutes =
      eventData.duration?.minutes || 60;

    const startDate = new Date(y, m - 1, d, h, min);
    const endDate = new Date(startDate.getTime() + durationMinutes * 60000);

    const event = {
      title: eventData.title,
      start: eventData.start,
      end: [
        endDate.getFullYear(),
        endDate.getMonth() + 1,
        endDate.getDate(),
        endDate.getHours(),
        endDate.getMinutes()
      ],
      location: eventData.location,
      description: eventData.description || 'Scheduled via WhatsApp bot',
      status: 'CONFIRMED'
    };

    createEvent(event, (error, value) => {
      if (error) reject(error);
      else resolve(value);
    });
  });
}

module.exports = { generateICS };
