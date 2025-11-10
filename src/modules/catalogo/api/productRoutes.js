const express = require('express');
const { listHandler } = require('./productController');
const router = express.Router();
router.get('/', listHandler);
module.exports = router;
