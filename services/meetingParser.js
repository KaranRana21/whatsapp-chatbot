function parseMeeting(text) {
  if (!text || typeof text !== 'string') return null;

  const lower = text.toLowerCase();
  const now = new Date();

  // ---------- DATE ----------
  let date = null;

  // today / tomorrow
  if (lower.includes('today')) {
    date = new Date(now);
  } else if (lower.includes('tomorrow')) {
    date = new Date(now);
    date.setDate(now.getDate() + 1);
  }

  // 31st jan / 31 jan / 31 january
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

    const monthKey = dateMatch[3].toLowerCase();
    const month = monthMap[monthKey];
    const year = now.getFullYear();

    date = new Date(year, month, day);
  }

  if (!date) return null;

  // ---------- TIME ----------
  let hours = 10; // default
  let minutes = 0;

  // 7pm / 7 pm / 7:30pm / 19:00
  const timeMatch = lower.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/);

  if (timeMatch) {
    hours = parseInt(timeMatch[1], 10);
    minutes = timeMatch[2] ? parseInt(timeMatch[2], 10) : 0;

    const meridian = timeMatch[3];
    if (meridian === 'pm' && hours < 12) hours += 12;
    if (meridian === 'am' && hours === 12) hours = 0;
  }

  // morning / evening fallback
  if (lower.includes('morning')) hours = 10;
  if (lower.includes('evening')) hours = 18;
  if (lower.includes('night')) hours = 20;

  // // ---------- LOCATION ----------
  // let location = 'Not specified';

  // const locationMatches = [...text.matchAll(/\bat\s+([a-zA-Z0-9\s]+)/gi)];
  // if (locationMatches.length > 0) {
  //   location = locationMatches[locationMatches.length - 1][1].trim();
  // }

  // ---------- LOCATION ----------
let location = 'Not specified';

// Match all occurrences of "at ..."
const locationMatches = [...text.matchAll(/\bat\s+([a-zA-Z\s]+)/gi)];

if (locationMatches.length > 0) {
  // Take the LAST match
  location = locationMatches[locationMatches.length - 1][1].trim();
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
