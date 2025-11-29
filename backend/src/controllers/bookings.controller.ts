import { Request, Response, NextFunction } from "express";
import {
  cancelBooking,
  createBooking,
  listBookings
} from "../services/bookings.service";

const FULL_NOTIFICATION = "⚠️ ขณะนี้เต็มแล้ว";

export async function createBookingHandler(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { name, email } = req.body;
    const result = await createBooking(name, email);
    return res.status(201).json(result);
  } catch (err: any) {
    if (err.code === "FULL") {
      return res.status(400).json({
        message: "เต็มแล้ว",
        notification: FULL_NOTIFICATION
      });
    }
    if (err.code === "DUPLICATE") {
      return res.status(400).json({
        message: "ชื่อหรืออีเมลซ้ำ"
      });
    }
    return next(err);
  }
}

export async function cancelBookingHandler(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { email } = req.params;
    const result = await cancelBooking(email);
    return res.json(result);
  } catch (err: any) {
    if (err.code === "NOT_FOUND") {
      return res.status(404).json({
        message: "ไม่พบการจอง"
      });
    }
    return next(err);
  }
}

export async function listBookingsHandler(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data = await listBookings();
    return res.json(data);
  } catch (err) {
    return next(err);
  }
}
