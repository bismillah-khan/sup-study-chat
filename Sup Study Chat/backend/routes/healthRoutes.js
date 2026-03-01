// backend/routes/healthRoutes.js
const express = require('express');
const router = express.Router();

// Simple health check endpoint
router.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Backend is healthy' });
});

module.exports = router;
