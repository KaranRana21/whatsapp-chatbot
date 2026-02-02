const { parseMeeting } = require('./services/meetingParser');
const { generateICS } = require('./services/icsService');

async function testICS() {
  const meetingText = 'We have a meeting tomorrow at 3 pm at office';

  const meetingData = parseMeeting(meetingText);
  console.log('Parsed meeting data:\n', meetingData);

  const icsContent = await generateICS(meetingData);
  console.log('\nGenerated ICS content:\n');
  console.log(icsContent);
}

testICS().catch(console.error);
