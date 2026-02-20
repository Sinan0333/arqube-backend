const express = require('express');
const router = express.Router();
const { getModelBySlug } = require('../controllers/publicController');

router.get('/ar/:slug', getModelBySlug);

module.exports = router;
