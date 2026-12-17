const express = require('express');
const router = express.Router();
const Timetable = require('../models/Timetable');

router.get('/', async (req, res) => {
  try {
    const list = await Timetable.find();
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newItem = new Timetable(req.body);
    const savedItem = await newItem.save();
    res.json(savedItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;