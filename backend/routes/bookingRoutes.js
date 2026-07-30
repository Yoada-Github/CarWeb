import express from "express";

import {
  createBooking,
  getBookings,
  getUserBookings,
} from "../controllers/bookingController.js";

import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/", protect, adminOnly, getBookings);
router.get("/user/:userId", protect, getUserBookings);
export default router;
