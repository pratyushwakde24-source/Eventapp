const express = require('express');
const {createEvent, getallEvents} = require('../controllers/eventCollector');
const router = express.Router();

router.post('/', createEvent);
router.get('/', getallEvents);

module.exports = router; 
