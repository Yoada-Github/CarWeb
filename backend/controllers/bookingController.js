import Booking from "../models/Booking.js";


// CREATE BOOKING

 const createBooking = async (req, res) => {
  try {
    console.log("REQ USER:", req.user);
    console.log("BOOKING DATA:", req.body);

    const { car, date, time, phone } = req.body;

    if (!car || !date || !time || !phone) {
      return res.status(400).json({
        message: "Car, date, time and phone are required",
      });
    }

    const booking = await Booking.create({
      car,
      customer: req.user._id,
      date,
      time,
      phone,
      status: "Pending",
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate("customer", "name email phone")
      .populate("car", "name brand price image");

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking: populatedBooking,
    });
  } catch (error) {
    console.error("Create booking error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// GET ALL BOOKINGS FOR ADMIN
 const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customer", "name email phone")
      .populate("car", "name brand price image year")
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    console.error("Get admin bookings error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};


// GET CUSTOMER BOOKINGS
 const getCustomerBookings = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        message: "User not authenticated",
      });
    }

    const bookings = await Booking.find({
      customer: req.user._id,
    })
      .populate("customer", "name email phone")
      .populate("car", "name brand price image")
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    console.error("Get my bookings error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};


// const getUserBookings = async (req, res) => {
//   try {
//     const bookings = await Booking.find({
//       user: req.params.userId,
//     }).populate("car");

//     res.status(200).json({ success: true, bookings });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };
 const getUserBookings = async (req, res) => {
  try {
    const { userId } = req.params;
    console.log("USER ID FROM URL:", req.params.userId);

    // Find bookings and populate customer + car information 
    const bookings = await Booking.find({ customer: userId }) 
    .populate("customer", "name email phone") 
    .populate("car", "name brand image price year") 
    .sort({ createdAt: -1 });

    
    console.log( "MATCHED BOOKINGS:", JSON.stringify(bookings, null, 2) ); 

    res.status(200).json({ 
      success: 
      true, bookings, 
    }); 
  } catch (error) { 
    console.error("Get user bookings error:", error); 
      res.status(500).json({ 
        success: false,
        message: "Failed to load bookings", 
        error: error.message, 
      }); 
    } 
  };
  
// UPDATE BOOKING STATUS
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
      .populate("customer", "name email phone")
      .populate("car", "name brand price image year");

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }
    booking.status = status;

    await booking.save();

    res.status(200).json(booking);
  } catch (error) {
    console.error("Update booking error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE BOOKING
 const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    await booking.deleteOne();

    res.status(200).json({
      message: "Booking deleted successfully",
    });
  } catch (error) {
    console.error("Delete booking error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

export { createBooking, getBookings, getUserBookings, getCustomerBookings, updateBookingStatus, deleteBooking };

