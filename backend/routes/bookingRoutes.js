import express from "express";

import {
  createBooking, 
  getCustomerBookings, 
  updateBookingStatus, 
  deleteBooking,
  getBookings,
  getUserBookings,
} from "../controllers/bookingController.js";

import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/admin/all", protect, adminOnly, getBookings);
router.get("/user/:userId", protect, getUserBookings);
router.get("/my", protect, getCustomerBookings);
router.put("/admin/:id", protect, updateBookingStatus);
router.delete("/admin/:id", protect, deleteBooking);
export default router;
