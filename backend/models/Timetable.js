const mongoose = require('mongoose');

const timetableSchema = new mongoose.Schema({
  className: { type: String, required: true },
  time: { type: String, required: true },
  subject: { type: String, required: true }
});

module.exports = mongoose.models.Timetable || mongoose.model('Timetable', new mongoose.Schema({ className: String, time: String, subject: String }));