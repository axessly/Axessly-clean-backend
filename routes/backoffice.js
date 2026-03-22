const express = require('express');
const router = express.Router();
const dashboard = require('../data/dashboard');

router.get('/dashboard', (req, res) => {
  res.json(dashboard);
});

module.exports = router;
