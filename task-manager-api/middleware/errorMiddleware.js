const errorHandler = (err, req, res, next) => {
  let statusCode = 500;
  let message = err.message || "Server Error";

  if (err.name === "ValidationError") statusCode = 400;
  if (err.name === "CastError") {
    statusCode = 404;
    message = "Resource not found";
  }

  res.status(statusCode).json({ message });
};

module.exports = errorHandler;
