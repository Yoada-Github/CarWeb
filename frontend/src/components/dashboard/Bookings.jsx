import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaCar,
  FaUser,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import API from "../../services/api";

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    date: "",
    time: "",
    phone: "",
  });

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const { data } = await API.get(`/cars/${id}`);
        setCar(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        navigate("/login");
        return;
      }

      await API.post("/bookings", {
        car: car._id,
        customer: user._id || user.id,
        date: formData.date,
        time: formData.time,
        phone: formData.phone,
      });

      alert("Test drive booked successfully!");

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
          "Unable to complete booking."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h4>Loading vehicle...</h4>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h4>Vehicle not found</h4>
      </div>
    );
  }

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-slate-100 py-12">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-8">

          {/* VEHICLE */}
          <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <img
              src={car.image}
              alt={car.name}
              className="w-full h-80 object-cover"
            />

            <div className="p-8">
              <span className="text-sm text-red-600 font-semibold">
                TEST DRIVE
              </span>

              <h1 className="text-3xl font-bold mt-2">
                {car.name}
              </h1>

              <p className="text-slate-500 mt-2">
                {car.brand} • {car.year} • {car.transmission}
              </p>

              <div className="flex items-center gap-2 mt-5">
                <FaCar className="text-red-600" />

                <span className="font-semibold">
                  ${Number(car.price).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* BOOKING FORM */}
          <div className="bg-white rounded-3xl shadow-sm p-8">

            <h2 className="text-2xl font-bold">
              Book a Test Drive
            </h2>

            <p className="text-slate-500 mt-2 mb-6">
              Choose your preferred date and time.
            </p>

            {/* CUSTOMER */}
            <div className="bg-slate-50 rounded-xl p-4 mb-6">

              <div className="flex items-center gap-3 mb-3">
                <FaUser className="text-red-600" />

                <div>
                  <p className="text-sm text-slate-500">
                    Customer
                  </p>

                  <p className="font-semibold">
                    {user?.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-red-600" />

                <div>
                  <p className="text-sm text-slate-500">
                    Email
                  </p>

                  <p className="font-semibold">
                    {user?.email}
                  </p>
                </div>
              </div>

            </div>

            <form onSubmit={handleSubmit}>

              {/* PHONE */}
              <div className="mb-4">

                <label className="form-label">
                  Phone Number
                </label>

                <div className="input-group">

                  <span className="input-group-text">
                    <FaPhone />
                  </span>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="09XXXXXXXX"
                    required
                  />

                </div>
              </div>

              {/* DATE */}
              <div className="mb-4">

                <label className="form-label">
                  Preferred Date
                </label>

                <div className="input-group">

                  <span className="input-group-text">
                    <FaCalendarAlt />
                  </span>

                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />

                </div>
              </div>

              {/* TIME */}
              <div className="mb-5">

                <label className="form-label">
                  Preferred Time
                </label>

                <div className="input-group">

                  <span className="input-group-text">
                    <FaClock />
                  </span>

                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">
                      Select time
                    </option>

                    <option value="09:00">
                      09:00 AM
                    </option>

                    <option value="10:00">
                      10:00 AM
                    </option>

                    <option value="11:00">
                      11:00 AM
                    </option>

                    <option value="13:00">
                      01:00 PM
                    </option>

                    <option value="14:00">
                      02:00 PM
                    </option>

                    <option value="15:00">
                      03:00 PM
                    </option>

                    <option value="16:00">
                      04:00 PM
                    </option>

                  </select>

                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-danger w-100 py-3 fw-semibold"
              >
                {submitting
                  ? "Booking..."
                  : "Confirm Test Drive"}
              </button>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;