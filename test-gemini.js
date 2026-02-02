require('dotenv').config();
const { extractMeetingWithAI } = require('./services/aiMeetingExtractor');

(async () => {
  const result = await extractMeetingWithAI(
    'We have a meeting on 31st Jan at 7 pm at abc hotel'
  );
  console.log(result);
})();
