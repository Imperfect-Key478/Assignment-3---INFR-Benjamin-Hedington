var express = require('express');
var router = express.Router();

const Assignment = require('../models/Assignment');

// Display the new assignment form
router.get('/new', function(req, res) {
    res.render('assignments/new');
});

// Display the edit assignment form
router.get('/:id/edit', async function(req, res, next) {
    try {
        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.render('assignments/edit', { assignment: assignment });
    } catch (error) {
        next(error);
    }
});

// Display the delete confirmation page
router.get('/:id/delete', async function(req, res, next) {
    try {
        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.render('assignments/delete', { assignment: assignment });
    } catch (error) {
        next(error);
    }
});

// Display one assignment
router.get('/:id', async function(req, res, next) {
    try {
        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.render('assignments/show', { assignment: assignment });
    } catch (error) {
        next(error);
    }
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

// Update an assignment
router.post('/:id/edit', async function(req, res, next) {
    try {
        const updatedAssignment = {
            title: req.body.title,
            course: req.body.course,
            description: req.body.description,
            dueDate: req.body.dueDate,
            priority: req.body.priority,
            status: req.body.status
        };

        const assignment = await Assignment.findByIdAndUpdate(
            req.params.id,
            updatedAssignment,
            { new: true, runValidators: true }
        );

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.redirect('/assignments/' + assignment._id);
    } catch (error) {
        next(error);
    }
});

// Delete an assignment
router.post('/:id/delete', async function(req, res, next) {
    try {
        const assignment = await Assignment.findByIdAndDelete(req.params.id);

        if (!assignment) {
            return res.status(404).send('Assignment not found');
        }

        res.redirect('/assignments');
    } catch (error) {
        next(error);
    }
});

module.exports = router;