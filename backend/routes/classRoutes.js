const express = require('express');
const router = express.Router();
const Class = require('../models/Class');

// 1. Class & Section Add karne ka route (POST)
router.post('/add', async (req, res) => {
    try {
        const newClass = new Class(req.body);
        const savedClass = await newClass.save();
        res.status(201).json({
            message: "Class and section added successfully!",
            savedClass
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Saari Classes dekhne ka route (GET)
router.get('/', async (req, res) => {
    try {
        const classes = await Class.find();
        res.status(200).json(classes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;