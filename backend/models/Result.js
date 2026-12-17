const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  subject: { type: String, required: true },
  marks: { type: String, required: true }
});

module.exports = mongoose.models.Result || mongoose.model('Result', new mongoose.Schema({ studentName: String, subject: String, marks: String }));