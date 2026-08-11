import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaCar, FaCalendarAlt, FaClock, FaPhone } from "react-icons/fa";
import API from "../services/api";

const BookTestDrive = () => {
  const { carId } = useParams();
  const navigate = useNavigate();

  const [car, setCar] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const { data } = await API.get(`/cars/${carId}`);

        setCar(data);
      } catch (error) {
        console.error("Failed to load car:", error);
      } finally {
        setLoading(false);
      }
    };

    if (carId) {
      fetchCar();
    }
  }, [carId]);

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      setBooking(true);

      const user = JSON.parse(localStorage.getItem("user"));

      if (!user?._id) {
        alert("Please login before booking a test drive.");
        navigate("/login");
        return;
      }

      const bookingData = {
        car: carId,
        customer: user._id,
        date,
        time,
        phone,
      };

      console.log("BOOKING DATA:", bookingData);

      const response = await API.post("/bookings", bookingData);

      console.log("BOOKING RESPONSE:", response.data);

      alert("Test drive booked successfully!");

      navigate("/dashboard");
    } catch (error) {
      console.error("Booking error:", error);

      if (error.response?.status === 401) {
        alert("Your session has expired. Please login again.");
        navigate("/login");
      } else {
        alert(error.response?.data?.message || "Failed to create booking.");
      }
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Loading vehicle...</p>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600 font-semibold">Vehicle not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-500 hover:text-red-600 mb-4"
          >
            ← Back to Vehicle
          </button>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            Book a Test Drive
          </h1>

          <p className="text-gray-500 mt-2">
            Choose your preferred date and time.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* CAR INFORMATION */}
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-72 object-cover"
            />

            <div className="p-6">
              <p className="text-sm text-red-600 font-semibold uppercase">
                Selected Vehicle
              </p>

              <h2 className="text-2xl font-bold text-slate-900 mt-2">
                {car.name}
              </h2>

              <p className="text-gray-500 mt-1">
                {car.brand} • {car.year}
              </p>

              <p className="text-2xl font-bold text-red-600 mt-5">
                ${Number(car.price).toLocaleString()}
              </p>
            </div>
          </div>

          {/* BOOKING FORM */}
          <div className="bg-white rounded-3xl shadow-lg p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-xl flex items-center justify-center">
                <FaCar />
              </div>

              <div>
                <h2 className="text-xl font-bold">Test Drive Details</h2>

                <p className="text-sm text-gray-500">Complete your booking</p>
              </div>
            </div>

            <form onSubmit={handleBooking} className="space-y-5">
              {/* DATE */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  <FaCalendarAlt className="inline mr-2 text-red-600" />
                  Preferred Date
                </label>

                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              {/* TIME */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  <FaClock className="inline mr-2 text-red-600" />
                  Preferred Time
                </label>

                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              {/* PHONE */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  <FaPhone className="inline mr-2 text-red-600" />
                  Phone Number
                </label>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+251 9..."
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <button
                type="submit"
                disabled={booking}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white py-4 rounded-xl font-bold transition"
              >
                {booking ? "Confirming Booking..." : "Confirm Test Drive"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookTestDrive;
