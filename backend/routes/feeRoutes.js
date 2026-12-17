const express = require('express');
const router = express.Router();
const Fee = require('../models/Fee');

router.get('/', async (req, res) => {
  try {
    const fees = await Fee.find();
    res.json(fees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newFee = new Fee(req.body);
    const savedFee = await newFee.save();
    res.json(savedFee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;