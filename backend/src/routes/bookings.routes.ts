import { Router } from "express";
import { body, param } from "express-validator";
import {
  cancelBookingHandler,
  createBookingHandler,
  listBookingsHandler
} from "../controllers/bookings.controller";
import { validate } from "../middlewares/validate";

const router = Router();

router.post(
  "/bookings",
  [
    body("name").notEmpty().withMessage("name is required"),
    body("email")
      .notEmpty()
      .withMessage("email is required")
      .isEmail()
      .withMessage("invalid email")
  ],
  validate,
  createBookingHandler
);

router.delete(
  "/bookings/:email",
  [param("email").isEmail().withMessage("invalid email")],
  validate,
  cancelBookingHandler
);

router.get("/bookings", listBookingsHandler);

export default router;


