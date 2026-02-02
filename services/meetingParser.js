function parseMeeting(text) {
  if (!text || typeof text !== 'string') return null;

  const lower = text.toLowerCase();
  const now = new Date();

  // ---------- DATE ----------
  let date = null;

  if (lower.includes('today')) {
    date = new Date(now);
  } else if (lower.includes('tomorrow')) {
    date = new Date(now);
    date.setDate(now.getDate() + 1);
  }

  const dateMatch = lower.match(
    /(\d{1,2})(st|nd|rd|th)?\s+(jan|january|feb|february|mar|march|apr|april|may|jun|june|jul|july|aug|august|sep|september|oct|october|nov|november|dec|december)/i
  );

  if (!date && dateMatch) {
    const day = parseInt(dateMatch[1], 10);

    const monthMap = {
      jan: 0, january: 0,
      feb: 1, february: 1,
      mar: 2, march: 2,
      apr: 3, april: 3,
      may: 4,
      jun: 5, june: 5,
      jul: 6, july: 6,
      aug: 7, august: 7,
      sep: 8, september: 8,
      oct: 9, october: 9,
      nov: 10, november: 10,
      dec: 11, december: 11
    };

    date = new Date(
      now.getFullYear(),
      monthMap[dateMatch[3].toLowerCase()],
      day
    );
  }

  if (!date) return null;

  // ---------- TIME ----------
  let hours = null;
  let minutes = 0;

  const timeMatch = lower.match(
    /\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/
  );

  if (timeMatch) {
    hours = parseInt(timeMatch[1], 10);
    minutes = timeMatch[2] ? parseInt(timeMatch[2], 10) : 0;

    const meridian = timeMatch[3];
    if (meridian === 'pm' && hours < 12) hours += 12;
    if (meridian === 'am' && hours === 12) hours = 0;
  }

  if (hours === null) {
    if (lower.includes('morning')) hours = 10;
    else if (lower.includes('evening')) hours = 18;
    else if (lower.includes('night')) hours = 20;
    else hours = 10;
  }

  // ---------- LOCATION (FIXED) ----------
  let location = 'Not specified';

  const locationMatches = [...text.matchAll(/\bat\s+([^,.\n]+)/gi)];

  if (locationMatches.length > 0) {
    location = locationMatches[locationMatches.length - 1][1]
      .replace(/\b\d{1,2}(:\d{2})?\s*(am|pm)\b/gi, '') // remove time
      .replace(/\bat\b/gi, '') // remove stray "at"
      .trim();
  }

  // ---------- FINAL ----------
  return {
    title: 'Meeting',
    start: [
      date.getFullYear(),
      date.getMonth() + 1,
      date.getDate(),
      hours,
      minutes
    ],
    duration: { minutes: 60 },
    location
  };
}

module.exports = { parseMeeting };
