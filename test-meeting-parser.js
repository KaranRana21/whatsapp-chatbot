const { parseMeeting } = require('./services/meetingParser');

const result = parseMeeting(
  'We have a meeting tomorrow at 3 pm at office'
);

console.log(result);
