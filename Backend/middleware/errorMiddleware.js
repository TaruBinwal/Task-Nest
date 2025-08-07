// // middlewares/errorMiddleware.js

export const notFound =(req, res)=> {
  const error = new Error(`Not Found - ${req.orignalUrl}`);
  res.status(404);
  next(error);
};


export const errorHandler = (err, req, res, next ) => {
  const statusCode = res.statusCode==200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message:err.message,
    stack:process.env.NODE_ENV === "production" ? nill : err.stack,
  });
};

