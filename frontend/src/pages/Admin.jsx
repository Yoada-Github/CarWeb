import {
  FaCar,
  FaUsers,
  FaDollarSign,
  FaCalendarCheck,
  FaEnvelope,
  FaCog,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
} from "react-icons/fa";

import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Admin = () => {
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [loadingCars, setLoadingCars] = useState(true);
  const [loadingBookings, setLoadingBookings] = useState(true);

  const navigate = useNavigate();

  // ==========================================
  // FETCH CARS
  // ==========================================

  const fetchCars = async () => {
    try {
      setLoadingCars(true);

      const { data } = await API.get("/cars/admin/all");

      setCars(data);
    } catch (error) {
      console.error("Failed to fetch cars:", error);
    } finally {
      setLoadingCars(false);
    }
  };

  // ==========================================
  // FETCH BOOKINGS
  // ==========================================

  const fetchBookings = async () => {
    try {
      setLoadingBookings(true);

      const { data } = await API.get("/bookings/admin/all");

      setBookings(data);
    } catch (error) {
      console.error("Failed to fetch bookings:", error);
    } finally {
      setLoadingBookings(false);
    }
  };

  // ==========================================
  // LOAD DATA
  // ==========================================

  useEffect(() => {
    fetchCars();
    fetchBookings();
  }, []);

  // ==========================================
  // DELETE CAR
  // ==========================================

  const handleDeleteCar = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vehicle?",
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/cars/admin/delete/${id}`);

      setCars((prevCars) => prevCars.filter((car) => car._id !== id));

      alert("Vehicle deleted successfully.");
    } catch (error) {
      console.error("Delete vehicle error:", error);

      alert("Unable to delete vehicle.");
    }
  };

  // ==========================================
  // BOOKING STATUS
  // ==========================================

  const getBookingStatus = (status) => {
    if (status === "Confirmed") {
      return (
        <span className="badge bg-success d-inline-flex align-items-center gap-1 px-3 py-2">
          <FaCheckCircle />
          Confirmed
        </span>
      );
    }

    if (status === "Cancelled") {
      return (
        <span className="badge bg-danger d-inline-flex align-items-center gap-1 px-3 py-2">
          <FaTimesCircle />
          Cancelled
        </span>
      );
    }

    return (
      <span className="badge bg-warning text-dark d-inline-flex align-items-center gap-1 px-3 py-2">
        <FaClock />
        Pending
      </span>
    );
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loadingCars && loadingBookings) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
        <div className="text-center">
          <div className="spinner-border text-danger mb-3" role="status"></div>

          <h5 className="fw-bold">Loading Admin Dashboard...</h5>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid bg-light min-vh-100">
      <div className="row">
        {/* ==========================================
            SIDEBAR
        ========================================== */}

        <div className="col-md-3 col-lg-2 bg-dark text-white p-4 min-vh-100">
          <h3 className="fw-bold mb-5 text-danger">Admin Panel</h3>

          <div className="d-flex flex-column gap-2">
            {/* MANAGE CARS */}

            <button
              onClick={() => navigate("/admin/manage-cars")}
              className="btn btn-outline-light text-start d-flex align-items-center gap-2"
            >
              <FaCar />
              Manage Cars
            </button>

            {/* USERS */}

            <button
              onClick={() => navigate("/admin/users")}
              className="btn btn-outline-light text-start d-flex align-items-center gap-2"
            >
              <FaUsers />
              Users
            </button>

            {/* BOOKINGS */}

            <button
              onClick={() => navigate("/admin/bookings")}
              className="btn btn-outline-light text-start d-flex align-items-center gap-2"
            >
              <FaCalendarCheck />
              Bookings
              {bookings.length > 0 && (
                <span className="badge bg-danger ms-auto">
                  {bookings.length}
                </span>
              )}
            </button>

            {/* MESSAGES */}

            <button
              onClick={() => navigate("/admin/messages")}
              className="btn btn-outline-light text-start d-flex align-items-center gap-2"
            >
              <FaEnvelope />
              Messages
            </button>

            {/* SETTINGS */}

            <button
              onClick={() => navigate("/admin/settings")}
              className="btn btn-outline-light text-start d-flex align-items-center gap-2"
            >
              <FaCog />
              Settings
            </button>
          </div>
        </div>

        {/* ==========================================
            MAIN CONTENT
        ========================================== */}

        <div className="col-md-9 col-lg-10 p-4">
          {/* HEADER */}

          <div className="mb-4">
            <h1 className="fw-bold">Dashboard Overview</h1>

            <p className="text-muted">
              Manage your vehicles, customers and bookings.
            </p>
          </div>

          {/* ==========================================
              STATISTICS
          ========================================== */}

          <div className="row g-4 mb-4">
            {/* TOTAL CARS */}

            <div className="col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <p className="text-muted mb-2">Total Cars</p>

                      <h2 className="fw-bold mb-0">{cars.length}</h2>
                    </div>

                    <div className="bg-danger bg-opacity-10 text-danger rounded-3 p-3">
                      <FaCar size={22} />
                    </div>
                  </div>

                  <small className="text-muted">Vehicles in inventory</small>
                </div>
              </div>
            </div>

            {/* USERS */}

            <div className="col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <p className="text-muted mb-2">Users</p>

                      <h2 className="fw-bold mb-0">1,250</h2>
                    </div>

                    <div className="bg-primary bg-opacity-10 text-primary rounded-3 p-3">
                      <FaUsers size={22} />
                    </div>
                  </div>

                  <small className="text-muted">Registered customers</small>
                </div>
              </div>
            </div>

            {/* BOOKINGS */}

            <div className="col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <p className="text-muted mb-2">Bookings</p>

                      <h2 className="fw-bold mb-0">{bookings.length}</h2>
                    </div>

                    <div className="bg-warning bg-opacity-10 text-warning rounded-3 p-3">
                      <FaCalendarCheck size={22} />
                    </div>
                  </div>

                  <small className="text-muted">Test drive requests</small>
                </div>
              </div>
            </div>

            {/* REVENUE */}

            <div className="col-md-6 col-xl-3">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <p className="text-muted mb-2">Revenue</p>

                      <h2 className="fw-bold mb-0">$850K</h2>
                    </div>

                    <div className="bg-success bg-opacity-10 text-success rounded-3 p-3">
                      <FaDollarSign size={22} />
                    </div>
                  </div>

                  <small className="text-muted">Total sales revenue</small>
                </div>
              </div>
            </div>
          </div>

          {/* ==========================================
              RECENT BOOKINGS
          ========================================== */}

          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h4 className="fw-bold mb-1">Recent Bookings</h4>

                  <p className="text-muted mb-0">
                    Latest customer test drive requests
                  </p>
                </div>

                <button
                  className="btn btn-outline-danger"
                  onClick={() => navigate("/admin/bookings")}
                >
                  View All
                </button>
              </div>

              {loadingBookings ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-danger"></div>
                </div>
              ) : bookings.length === 0 ? (
                <div className="text-center py-5">
                  <FaCalendarCheck size={40} className="text-muted mb-3" />

                  <h5 className="fw-bold">No bookings yet</h5>

                  <p className="text-muted">
                    Customer test drive requests will appear here.
                  </p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Customer</th>
                        <th>Vehicle</th>
                        <th>Date</th>
                        <th>Phone</th>
                        <th>Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {bookings.slice(0, 5).map((booking) => (
                        <tr key={booking._id}>
                          {/* CUSTOMER */}

                          <td>
                            <div>
                              <strong>
                                {booking.customer?.name || "Unknown Customer"}
                              </strong>

                              <div className="small text-muted">
                                {booking.customer?.email || "No email"}
                              </div>
                            </div>
                          </td>

                          {/* CAR */}

                          <td>
                            <strong>
                              {booking.car?.name || "Unknown Vehicle"}
                            </strong>

                            <div className="small text-muted">
                              {booking.car?.brand || ""}
                            </div>
                          </td>

                          {/* DATE */}

                          <td>
                            {booking.date
                              ? new Date(booking.date).toLocaleDateString()
                              : "N/A"}
                          </td>

                          {/* PHONE */}

                          <td>
                            {booking.customer?.phone || booking.phone || "N/A"}
                          </td>

                          {/* STATUS */}

                          <td>{getBookingStatus(booking.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* ==========================================
              VEHICLE INVENTORY
          ========================================== */}

          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h4 className="fw-bold mb-1">Vehicle Inventory</h4>

                  <p className="text-muted mb-0">Recently added vehicles</p>
                </div>

                <button
                  className="btn btn-danger"
                  onClick={() => navigate("/admin/add-car")}
                >
                  <FaCar className="me-2" />
                  Add Vehicle
                </button>
              </div>

              {loadingCars ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-danger"></div>
                </div>
              ) : cars.length === 0 ? (
                <div className="text-center py-5">
                  <FaCar size={40} className="text-muted mb-3" />

                  <h5>No vehicles available</h5>

                  <p className="text-muted">
                    Add your first vehicle to your inventory.
                  </p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>Vehicle</th>
                        <th>Brand</th>
                        <th>Price</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {cars.slice(0, 5).map((car) => (
                        <tr key={car._id}>
                          <td>
                            <div className="d-flex align-items-center gap-3">
                              {car.image && (
                                <img
                                  src={car.image}
                                  alt={car.name}
                                  style={{
                                    width: "65px",
                                    height: "45px",
                                    objectFit: "cover",
                                    borderRadius: "8px",
                                  }}
                                />
                              )}

                              <div>
                                <strong>{car.name}</strong>

                                <div className="small text-muted">
                                  {car.year}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td>{car.brand}</td>

                          <td className="fw-bold text-danger">
                            ${Number(car.price || 0).toLocaleString()}
                          </td>

                          <td>
                            <span className="badge bg-success">
                              {car.status || "Available"}
                            </span>
                          </td>

                          <td>
                            <div className="d-flex gap-2">
                              <button
                                className="btn btn-primary btn-sm"
                                onClick={() =>
                                  navigate(`/admin/edit-car/${car._id}`)
                                }
                              >
                                Edit
                              </button>

                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDeleteCar(car._id)}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
