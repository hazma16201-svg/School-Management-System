const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  date: { type: String, required: true },
  status: { type: String, required: true }
});

module.exports = mongoose.models.Attendance || mongoose.model('Attendance', new mongoose.Schema({ studentName: String, date: String, status: String }));