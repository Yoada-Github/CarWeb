import {FaCar, FaUsers,FaDollarSign, FaCalendarCheck,FaEnvelope, FaCog,} from "react-icons/fa";

const Admin = () => {
  const cars = [
    {
      id: 1,
      name: "BMW M4",
      price: "$78,500",
      status: "Active",
    },
    {
      id: 2,
      name: "Audi RS7",
      price: "$87,000",
      status: "Active",
    },
    {
      id: 3,
      name: "Mercedes AMG GT",
      price: "$92,000",
      status: "Pending",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="flex">

        {/* Sidebar */}
        <div className="w-72 bg-slate-900 text-white min-h-screen p-6">

          <h2 className="text-3xl font-bold mb-10">
            Admin Panel
          </h2>

          <div className="space-y-5">

            <button className="flex items-center gap-3">
              <FaCar />
              Manage Cars
            </button>

            <button className="flex items-center gap-3">
              <FaUsers />
              Users
            </button>

            <button className="flex items-center gap-3">
              <FaCalendarCheck />
              Bookings
            </button>

            <button className="flex items-center gap-3">
              <FaEnvelope />
              Messages
            </button>

            <button className="flex items-center gap-3">
              <FaCog />
              Settings
            </button>

          </div>

        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">

          <h1 className="text-4xl font-bold mb-8">
            Dashboard Overview
          </h1>

          {/* Statistics */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">

            <div className="bg-white p-6 rounded-2xl shadow">
              <FaCar className="text-3xl text-red-600 mb-3" />
              <h3>Total Cars</h3>
              <p className="text-3xl font-bold">245</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <FaUsers className="text-3xl text-red-600 mb-3" />
              <h3>Users</h3>
              <p className="text-3xl font-bold">1,250</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <FaCalendarCheck className="text-3xl text-red-600 mb-3" />
              <h3>Bookings</h3>
              <p className="text-3xl font-bold">185</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <FaDollarSign className="text-3xl text-red-600 mb-3" />
              <h3>Revenue</h3>
              <p className="text-3xl font-bold">$850K</p>
            </div>

          </div>

          {/* Cars Management */}
          <div className="bg-white rounded-2xl shadow p-6">

            <div className="flex justify-between mb-6">

              <h2 className="text-2xl font-bold">
                Vehicle Inventory
              </h2>

              <button className="bg-red-600 text-white px-5 py-2 rounded-lg">
                Add Vehicle
              </button>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full">

                <thead>
                  <tr className="border-b">
                    <th className="p-3 text-left">Vehicle</th>
                    <th className="p-3 text-left">Price</th>
                    <th className="p-3 text-left">Status</th>
                    <th className="p-3 text-left">Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {cars.map((car) => (
                    <tr key={car.id} className="border-b">

                      <td className="p-3">
                        {car.name}
                      </td>

                      <td className="p-3">
                        {car.price}
                      </td>

                      <td className="p-3">
                        {car.status}
                      </td>

                      <td className="p-3 flex gap-2">

                        <button className="bg-blue-600 text-white px-3 py-1 rounded">
                          Edit
                        </button>

                        <button className="bg-red-600 text-white px-3 py-1 rounded">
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