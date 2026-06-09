import Booking from "../models/Booking.js";

export const createBooking = async (req, res) => {
  const booking = await Booking.create({
    user: req.user.id,
    car: req.body.carId,
    date: req.body.date,
  });

  res.json(booking);
};

export const getBookings = async (req, res) => {
  const bookings = await Booking.find()
    .populate("user")
    .populate("car");

  res.json(bookings);
};