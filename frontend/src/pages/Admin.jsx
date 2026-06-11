import {
  FaCar,
  FaUsers,
  FaDollarSign,
  FaCalendarCheck,
  FaEnvelope,
  FaCog,
} from "react-icons/fa";

const Admin = () => {
  const cars = [
    { id: 1, name: "BMW M4", price: "$78,500", status: "Active" },
    { id: 2, name: "Audi RS7", price: "$87,000", status: "Active" },
    { id: 3, name: "Mercedes AMG GT", price: "$92,000", status: "Pending" },
  ];

  return (
    <div className="container-fluid bg-light min-vh-100">

      <div className="row">

        {/* Sidebar */}
        <div className="col-md-3 col-lg-2 bg-dark text-white p-4 min-vh-100">

          <h3 className="fw-bold mb-4 text-danger">
            Admin Panel
          </h3>

          <div className="d-flex flex-column gap-3">

            <button className="btn btn-outline-light text-start d-flex align-items-center gap-2">
              <FaCar /> Manage Cars
            </button>

            <button className="btn btn-outline-light text-start d-flex align-items-center gap-2">
              <FaUsers /> Users
            </button>

            <button className="btn btn-outline-light text-start d-flex align-items-center gap-2">
              <FaCalendarCheck /> Bookings
            </button>

            <button className="btn btn-outline-light text-start d-flex align-items-center gap-2">
              <FaEnvelope /> Messages
            </button>

            <button className="btn btn-outline-light text-start d-flex align-items-center gap-2">
              <FaCog /> Settings
            </button>

          </div>

        </div>

        {/* Main Content */}
        <div className="col-md-9 col-lg-10 p-4">

          <h1 className="fw-bold mb-4">
            Dashboard Overview
          </h1>

          {/* Stats */}
          <div className="row g-4 mb-4">

            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm border-0 p-3">
                <FaCar className="text-danger fs-2 mb-2" />
                <h6>Total Cars</h6>
                <h3 className="fw-bold">245</h3>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm border-0 p-3">
                <FaUsers className="text-danger fs-2 mb-2" />
                <h6>Users</h6>
                <h3 className="fw-bold">1,250</h3>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm border-0 p-3">
                <FaCalendarCheck className="text-danger fs-2 mb-2" />
                <h6>Bookings</h6>
                <h3 className="fw-bold">185</h3>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card shadow-sm border-0 p-3">
                <FaDollarSign className="text-danger fs-2 mb-2" />
                <h6>Revenue</h6>
                <h3 className="fw-bold">$850K</h3>
              </div>
            </div>

          </div>

          {/* Table Section */}
          <div className="card border-0 shadow-sm p-3">

            <div className="d-flex justify-content-between align-items-center mb-3">

              <h4 className="fw-bold">Vehicle Inventory</h4>

              <button className="btn btn-danger">
                Add Vehicle
              </button>

            </div>

            <div className="table-responsive">

              <table className="table table-hover align-middle">

                <thead className="table-light">
                  <tr>
                    <th>Vehicle</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {cars.map((car) => (
                    <tr key={car.id}>
                      <td>{car.name}</td>
                      <td>{car.price}</td>

                      <td>
                        <span
                          className={`badge ${
                            car.status === "Active"
                              ? "bg-success"
                              : "bg-warning text-dark"
                          }`}
                        >
                          {car.status}
                        </span>
                      </td>

                      <td className="d-flex gap-2">
                        <button className="btn btn-primary btn-sm">
                          Edit
                        </button>
                        <button className="btn btn-danger btn-sm">
                          Delete
                        </button>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Admin;