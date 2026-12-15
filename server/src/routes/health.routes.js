// server/src/routes/health.routes.js
// Simple health check route for the API
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ success: true, message: 'Server is running' });
});

module.exports = router;