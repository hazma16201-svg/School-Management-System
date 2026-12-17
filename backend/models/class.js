const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  className: { type: String, required: true },
  teacher: { type: String, required: true }
});

// Yahan check lagaya hai taake model dobara overwrite na ho
module.exports = mongoose.models.Class || mongoose.model('Class', new mongoose.Schema({ className: String, classTeacher: String }));