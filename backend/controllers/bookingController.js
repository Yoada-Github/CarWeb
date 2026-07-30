import Booking from "../models/Booking.js";

// Create Booking
const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      user: req.user.id,
      car: req.body.carId,
      date: req.body.date,
    });
    res.status(201).json({ success: true, booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get All Bookings
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("user").populate("car");

    res.status(200).json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.params.userId,
    }).populate("car");

    res.status(200).json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// Export all controllers at the bottom
export { createBooking, getBookings, getUserBookings };

