var express = require('express');
var router = express.Router();

const Assignment = require('../models/Assignment');

// Display the new assignment form
router.get('/new', function(req, res) {
    res.render('assignments/new');
});

// Display all assignments
router.get('/', async function(req, res, next) {
    try {
        const assignments = await Assignment.find().sort({ dueDate: 1 });
        res.render('assignments/index', { assignments: assignments });
    } catch (error) {
        next(error);
    }
});

// Create a new assignment
router.post('/', async function(req, res, next) {
    try {
        const newAssignment = new Assignment({
            title: req.body.title,
            course: req.body.course,
            description: req.body.description,
            dueDate: req.body.dueDate,
            priority: req.body.priority,
            status: req.body.status
        });

        await newAssignment.save();

        res.redirect('/assignments');
    } catch (error) {
        next(error);
    }
});

module.exports = router;