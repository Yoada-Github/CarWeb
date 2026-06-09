import { FaUser, FaHeart, FaCar, FaCalendarCheck, FaCog, FaSignOutAlt,}from "react-icons/fa";

const Dashboard = () => {
  const wishlistCars = [
    {
      id: 1,
      name: "BMW M4 Competition",
      price: "$78,500",
    },
    {
      id: 2,
      name: "Mercedes AMG GT",
      price: "$92,000",
    },
  ];

  const bookings = [
    {
      id: 1,
      car: "BMW M4 Competition",
      date: "2026-06-15",
      status: "Confirmed",
    },
    {
      id: 2,
      car: "Audi RS7",
      date: "2026-06-22",
      status: "Pending",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="max-w-7xl mx-auto p-6">

        <div className="grid lg:grid-cols-4 gap-6">

          {/* Sidebar */}
          <div className="bg-white rounded-2xl shadow p-6 h-fit">

            <div className="text-center">
              <img
                src="https://i.pravatar.cc/150"
                alt="profile"
                className="w-24 h-24 rounded-full mx-auto"
              />

              <h2 className="font-bold text-xl mt-4">
                Yoseph Adane
              </h2>

              <p className="text-gray-500">
                Customer
              </p>
            </div>

            <div className="mt-8 space-y-4">

              <button className="flex items-center gap-3 w-full">
                <FaUser />
                Profile
              </button>

              <button className="flex items-center gap-3 w-full">
                <FaHeart />
                Wishlist
              </button>

              <button className="flex items-center gap-3 w-full">
                <FaCalendarCheck />
                Bookings
              </button>

              <button className="flex items-center gap-3 w-full">
                <FaCog />
                Settings
              </button>

              <button className="flex items-center gap-3 text-red-600 w-full">
                <FaSignOutAlt />
                Logout
              </button>

            </div>

          </div>

          {/* Content */}
          <div className="lg:col-span-3">

            {/* Welcome */}
            <div className="bg-white rounded-2xl shadow p-6 mb-6">
              <h1 className="text-3xl font-bold">
                Welcome Back 👋
              </h1>

              <p className="text-gray-500 mt-2">
                Manage your account, bookings and saved vehicles.
              </p>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-6 mb-6">

              <div className="bg-white p-6 rounded-2xl shadow">
                <h3 className="text-gray-500">
                  Saved Cars
                </h3>

                <p className="text-4xl font-bold text-red-600 mt-2">
                  12
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow">
                <h3 className="text-gray-500">
                  Test Drives
                </h3>

                <p className="text-4xl font-bold text-red-600 mt-2">
                  5
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow">
                <h3 className="text-gray-500">
                  Purchased Cars
                </h3>

                <p className="text-4xl font-bold text-red-600 mt-2">
                  2
                </p>
              </div>

            </div>

            {/* Wishlist */}
            <div className="bg-white rounded-2xl shadow p-6 mb-6">

              <h2 className="text-2xl font-bold mb-4">
                Wishlist Cars
              </h2>

              <div className="space-y-4">

                {wishlistCars.map((car) => (
                  <div
                    key={car.id}
                    className="border rounded-xl p-4 flex justify-between"
                  >
                    <span>{car.name}</span>

                    <span className="font-bold text-red-600">
                      {car.price}
                    </span>
                  </div>
                ))}

              </div>

            </div>

            {/* Bookings */}
            <div className="bg-white rounded-2xl shadow p-6">

              <h2 className="text-2xl font-bold mb-4">
                Upcoming Test Drives
              </h2>

              <div className="overflow-x-auto">

                <table className="w-full">

                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3">
                        Vehicle
                      </th>

                      <th className="text-left p-3">
                        Date
                      </th>

                      <th className="text-left p-3">
                        Status
                      </th>
                    </tr>
                  </thead>

                  <tbody>

                    {bookings.map((booking) => (
                      <tr key={booking.id} className="border-b">
                        <td className="p-3">
                          {booking.car}
                        </td>

                        <td className="p-3">
                          {booking.date}
                        </td>

                        <td className="p-3">
                          {booking.status}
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

    </div>
  );
};

export default Dashboard;