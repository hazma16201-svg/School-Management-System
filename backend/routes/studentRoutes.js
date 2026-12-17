const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// 1. Naya Student Add karne ka route (POST)
router.post('/', async (req, res) => {
    console.log("POST request receive:", req.body);
    try {
        const newStudent = new Student(req.body);
        const savedStudent = await newStudent.save();
        res.status(201).json({ 
            message: "Student added successfully!", 
            savedStudent 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Saare Students ki list dekhne ka route (GET)
router.get('/', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;