function isMeetingMessage(text) {
  const keywords = ['meeting', 'meet', 'call', 'discussion'];
  return keywords.some(k => text.toLowerCase().includes(k));
}

module.exports = { isMeetingMessage };
