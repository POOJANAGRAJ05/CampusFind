// server/src/middleware/errorHandler.js
// Central error handler and a catch-all 404 handler.
// Registered last in app.js.

const notFoundHandler = (req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
};

const errorHandler = (err, req, res, next) => {
  console.error('Unhandled error:', err);

  const status = err.status || 500;
  res.status(status).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
};

module.exports = { notFoundHandler, errorHandler };