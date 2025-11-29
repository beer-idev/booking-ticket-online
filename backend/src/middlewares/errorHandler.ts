import { NextFunction, Request, Response } from "express";

// Global error handler to standardize error responses
export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error(err);

  const status = err.status || 500;
  const message = err.message || "Internal server error";

  return res.status(status).json({
    message,
    // optional: include code for client logic
    code: err.code || "INTERNAL_ERROR"
  });
}


