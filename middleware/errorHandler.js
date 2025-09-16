// middleware/errorHandler.js
module.exports = (err, req, res, next) => {
  // err may be a simple object like { status, message }
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";

  // Log full error for debugging
  console.error("Error:", err);

  res.status(status).json({
    error: {
      message,
      status,
    },
  });
};
