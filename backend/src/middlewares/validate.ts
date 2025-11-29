import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";

export function validate(req: Request, res: Response, next: NextFunction) {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  const formatted = errors.array().map((e) => ({
    field: e.param,
    message: e.msg
  }));
  return res.status(400).json({
    message: "Validation error",
    errors: formatted
  });
}


