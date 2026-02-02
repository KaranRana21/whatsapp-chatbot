const fs = require('fs');
const path = require('path');

const TMP_DIR = path.join(__dirname, '..', 'tmp');

// Ensure tmp directory exists
if (!fs.existsSync(TMP_DIR)) {
  fs.mkdirSync(TMP_DIR);
}

/**
 * Saves ICS content to a file and returns filename
 * @param {string} icsContent
 * @returns {string} filename
 */
function saveICSFile(icsContent) {
  const fileName = `meeting-${Date.now()}.ics`;
  const filePath = path.join(TMP_DIR, fileName);

  fs.writeFileSync(filePath, icsContent, 'utf8');

  return fileName;
}

module.exports = { saveICSFile, TMP_DIR };
