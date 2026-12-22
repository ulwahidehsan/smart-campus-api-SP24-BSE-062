// Central error handler. Express recognises it by its four parameters.
// function errorHandler(err, req, res, _next) {
//   const status = err.status || err.statusCode || 500;

//   if (status >= 500) {
//     console.error(err);
//   }

//   res.status(status).json({
//     message: err.message,
//     stack: err.stack,
//   });
// }

function errorHandler(err, req, res, _next) {
  // Mongoose CastError = invalid ObjectId or wrong type -> 400
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid id or value' });
  }
  // Mongoose validation error -> 400
  if (err.name === 'ValidationError') {
    return res.status(400).json({ message: err.message });
  }

  const status = err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }

  res.status(status).json({ message: err.message });
}

module.exports = errorHandler;
