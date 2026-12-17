const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors());

// 1. Models Import karein
const Student = require('./models/Student');
const Class = require('./models/Class');
const Fee = require('./models/Fee');
const Result = require('./models/Result');
const Attendance = require('./models/Attendance');
const Timetable = require('./models/Timetable');

// ==================== STUDENTS ROUTES ====================
app.get('/api/students', async (req, res) => {
  try { res.json(await Student.find()); } catch (err) { res.status(500).json({ error: err.message }); }
});
app.post('/api/students', async (req, res) => {
  try { res.json(await new Student(req.body).save()); } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==================== CLASSES ROUTES ====================
app.get('/api/classes', async (req, res) => {
  try { res.json(await Class.find()); } catch (err) { res.status(500).json({ error: err.message }); }
});
app.post('/api/classes', async (req, res) => {
  try { res.json(await new Class(req.body).save()); } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==================== FEES ROUTES ====================
app.get('/api/fees', async (req, res) => {
  try { res.json(await Fee.find()); } catch (err) { res.status(500).json({ error: err.message }); }
});
app.post('/api/fees', async (req, res) => {
  try { res.json(await new Fee(req.body).save()); } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==================== RESULTS ROUTES ====================
app.get('/api/results', async (req, res) => {
  try { res.json(await Result.find()); } catch (err) { res.status(500).json({ error: err.message }); }
});
app.post('/api/results', async (req, res) => {
  try { res.json(await new Result(req.body).save()); } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==================== ATTENDANCE ROUTES ====================
app.get('/api/attendance', async (req, res) => {
  try { res.json(await Attendance.find()); } catch (err) { res.status(500).json({ error: err.message }); }
});
app.post('/api/attendance', async (req, res) => {
  try { res.json(await new Attendance(req.body).save()); } catch (err) { res.status(500).json({ error: err.message }); }
});

// ==================== TIMETABLE ROUTES ====================
app.get('/api/timetable', async (req, res) => {
  try { res.json(await Timetable.find()); } catch (err) { res.status(500).json({ error: err.message }); }
});
app.post('/api/timetable', async (req, res) => {
  try { res.json(await new Timetable(req.body).save()); } catch (err) { res.status(500).json({ error: err.message }); }
});

// MongoDB Connection & Server Start
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection error:", err);
  });