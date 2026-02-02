const fs = require('fs');
const path = require('path');

const ICS_DIR = path.join(__dirname, '..', 'tmp');

if (!fs.existsSync(ICS_DIR)) {
  fs.mkdirSync(ICS_DIR);
}

function saveICS(content) {
  const fileName = `meeting-${Date.now()}.ics`;
  const filePath = path.join(ICS_DIR, fileName);

  fs.writeFileSync(filePath, content);
  return fileName;
}

module.exports = { saveICS, ICS_DIR };
