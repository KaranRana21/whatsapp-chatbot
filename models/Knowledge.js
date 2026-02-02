const mongoose = require('mongoose');

const KnowledgeSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: true },
  keywords: { type: [String], index: true }
});

module.exports = mongoose.model('Knowledge', KnowledgeSchema);
