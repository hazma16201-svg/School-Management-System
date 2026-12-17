const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  amount: { type: String, required: true },
  status: { type: String, required: true }
});

module.exports = mongoose.models.Fee || mongoose.model('Fee', new mongoose.Schema({ studentName: String, amount: String, status: String }));