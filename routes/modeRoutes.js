const express = require('express');
const router = express.Router();

const { fetchMode, postMode } = require('../controllers/modeController');

router.get('/mode', fetchMode);
router.post('/mode', postMode);

module.exports = router;
