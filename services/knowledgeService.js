const Knowledge = require('../models/Knowledge');

async function findAnswer(message) {
  const words = message.toLowerCase().split(/\s+/);

  const result = await Knowledge.findOne({
    keywords: { $in: words }
  });

  return result ? result.answer : null;
}

module.exports = { findAnswer };
