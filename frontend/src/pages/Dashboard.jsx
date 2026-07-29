import {FaUser, FaHeart, FaCalendarCheck,FaCog,FaSignOutAlt, FaCar,FaCheckCircle,FaClock,} from "react-icons/fa";
import DBimg from "../assets/images/MR.jfif";

const Dashboard = () => {
  const wishlistCars = [
    {
      id: 1,
      name: "BMW M4 Competition",
      price: 78500,
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600",
    },
    {
      id: 2,
      name: "Mercedes AMG GT",
      price: 92000,
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600",
    },
  ];

  const bookings = [
    {
      id: 1,
      car: "BMW M4 Competition",
      date: "June 15, 2026",
      status: "Confirmed",
    },
    {
      id: 2,
      car: "Audi RS7",
      date: "June 22, 2026",
      status: "Pending",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* SIDEBAR */}
          <aside
            className="bg-slate-900 rounded-2xl p-6 text-white h-fit"
      >
            <div className="text-center pb-6 border-b border-slate-700">
              <img src={DBimg} alt = "User"
                className="w-24 h-24 rounded-full mx-auto border-4 border-red-600"/>
              <h2 className="mt-4 text-xl font-bold">Yoseph Adane</h2>
              <p className="text-slate-400">Customer Account</p>
            </div>
            <nav className="mt-6 space-y-2">
              <button className=" flex items-center gap-3 w-full px-4 py-3 rounded-lg bg-red-600">
                <FaUser /> Profile
              </button>
              <button className=" flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-slate-800">
                <FaHeart /> Wishlist
              </button>
              <button className=" flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-slate-800">
                <FaCalendarCheck />Bookings
              </button>
              <button className=" flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-slate-800">
                <FaCog />Settings
              </button>
              <button className=" flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-400 hover:bg-slate-800">
                <FaSignOutAlt /> Logout
              </button>
            </nav>
          </aside>

          {/* CONTENT */}
          <section className="lg:col-span-3">
            {/* HEADER */}
            <div className=" bg-white rounded-2xl shadow-sm p-8 mb-6 border">
              <h1 className="text-3xl font-bold text-slate-900">
                Welcome Back, Yoseph
              </h1>
              <p className="text-slate-500 mt-2">
                Manage your saved vehicles, bookings and account information.
              </p>
            </div>
            {/* STATISTICS */}
            <div className="grid md:grid-cols-3 gap-5 mb-6">
              {[
                ["Saved Cars", "12", FaHeart],
                ["Test Drives", "5", FaCar],
                ["Purchased", "2", FaCheckCircle],
              ].map(([title, value, Icon]) => (
                <div key={title} className=" bg-white border rounded-xl p-6 flex justify-between items-center" >
                  <div>
                    <p className="text-slate-500">{title}</p>
                    <h2 className="text-3xl font-bold mt-2">{value}</h2>
                  </div>
                  <div className="bg-red-50 text-red-600 p-4 rounded-full">
                    <Icon size={22} />
                  </div>
                </div>
              ))}
            </div>
            {/* WISHLIST */}
            <div className="bg-white border rounded-2xl p-6 mb-6">
              <h2 className=" text-xl font-bold mb-5" >
                Saved Vehicles
              </h2>
              <div className="grid md:grid-cols-2 gap-5">
                {wishlistCars.map((car) => (
                  <div key={car.id} className=" border rounded-xl overflow-hidden hover:shadow-md transition ">
                    <img src={car.image} className="h-36 w-full object-cover " />
                    <div className="p-4">
                      <h3 className="font-bold">{car.name}</h3>
                      <p className="text-red-600 font-bold mt-2">
                        ${car.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* BOOKINGS */}
            <div className="bg-white border rounded-2xl p-6">
              <h2 className=" text-xl font-bold mb-5">
                Upcoming Test Drives
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b text-slate-500">
                      <th className="text-left p-3">Vehicle</th>
                      <th className="text-left p-3">Date</th>
                      <th className="text-left p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((item) => (
                      <tr key={item.id} className="border-b">
                        <td className="p-3 font-medium">{item.car}</td>
                        <td className="p-3">{item.date}</td>
                        <td className="p-3">
                          {item.status === "Confirmed" ? (
                            <span className="flex items-center gap-2 text-green-600 font-semibold">
                              <FaCheckCircle />Confirmed
                            </span>
                          ) : (
                            <span className=" flex items-center gap-2 text-yellow-600 font-semibold" >
                              <FaClock />
                              Pending
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
