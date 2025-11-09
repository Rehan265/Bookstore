const errorHandler = (err, request, responce, next) => {
  let statusCode = responce.statusCode ? responce.statusCode : 500;

  switch (statusCode) {
    case 400:
      responce.send({
        success: false,
        title: "Bad Request",
        msg: err.message,
        stackTrace: err.stack,
      });
      break;
    case 401:
      responce.send({
        success: false,
        title: "Unauthorized",
        msg: err.message,
        stackTrace: err.stack,
      });
      break;
    case 403:
      responce.send({
        success: false,
        title: "Forbidden",
        msg: err.message,
        stackTrace: err.stack,
      });
      break;

    case 404:
      responce.send({
        success: false,
        title: "Not found",
        msg: err.message,
        stackTrace: err.stack,
      });
      break;
    default:
      responce.send({
        success: false,
        title: "Internal Server Error",
        msg: err.message,
        stackTrace: err.stack,
      });
      break;
  }
};

export default errorHandler;
