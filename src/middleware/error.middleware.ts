import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError";

export const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("❌ Error details:", err);
  console.error("❌ Error stack:", err.stack);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
  }

  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e: any) => ({
      field: e.path,
      message: e.message,
    }));
    return res.status(400).json({
      success: false,
      message: "Validation Error",
      errors,
    });
  }

  if (err.code === "23505") {
    // PostgreSQL unique violation
    return res.status(409).json({
      success: false,
      message: "Duplicate entry. The email or identifier already exists.",
    });
  }

  // Development: send stack trace; in production, just message
  const message = process.env.NODE_ENV !== "development" ? "Internal Server Error" : err.message;
  res.status(500).json({
    success: false,
    message,
  });
};