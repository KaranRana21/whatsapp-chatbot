const { parseMeeting } = require('./services/meetingParser');
const { generateICS } = require('./services/icsService');
const { saveICSFile } = require('./utils/icsFileStore');

async function testFileSave() {
  const meetingText = 'We have a meeting tomorrow at 3 pm at office';

  const meetingData = parseMeeting(meetingText);
  const icsContent = await generateICS(meetingData);

  const fileName = saveICSFile(icsContent);

  console.log('ICS file saved:', fileName);
  console.log(
    `Open in browser: http://localhost:3000/tmp/${fileName}`
  );
}

testFileSave().catch(console.error);
