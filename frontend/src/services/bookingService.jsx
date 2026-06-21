import API from "./api";

export const createBooking = (bookingData) => {
  return API.post("/bookings", bookingData);
};

export const getBookings = () => {
  return API.get("/bookings");
};