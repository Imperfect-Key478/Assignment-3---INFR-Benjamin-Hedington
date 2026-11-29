var express = require('express');
var router = express.Router();

const Assignment = require('../models/Assignment');

// Display the TaskTrack dashboard
router.get('/', async function(req, res, next) {
    try {
        const totalAssignments = await Assignment.countDocuments();

        const inProgress = await Assignment.countDocuments({
            status: 'In Progress'
        });

        const completed = await Assignment.countDocuments({
            status: 'Completed'
        });

        res.render('index', {
            totalAssignments: totalAssignments,
            inProgress: inProgress,
            completed: completed
        });

    } catch (error) {
        next(error);
    }
});

module.exports = router;