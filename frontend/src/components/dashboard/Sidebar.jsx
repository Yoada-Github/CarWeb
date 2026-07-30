import {
  FaUser,
  FaHeart,
  FaCalendarCheck,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = ({ activeTab, setActiveTab, logout, image }) => {
  const menu = [
    {
      name: "profile",
      label: "Profile",
      icon: <FaUser />,
    },
    {
      name: "wishlist",
      label: "Wishlist",
      icon: <FaHeart />,
    },
    {
      name: "bookings",
      label: "Bookings",
      icon: <FaCalendarCheck />,
    },
    {
      name: "settings",
      label: "Settings",
      icon: <FaCog />,
    },
  ];

  return (
    <aside className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl h-fit">
      <div className="text-center border-b border-slate-700 pb-6">
        <img
          src={image}
          alt="profile"
          className="w-28 h-28 mx-auto rounded-full object-cover border-4 border-red-600"
        />
        <h2 className="text-xl font-bold mt-4">Yoseph Adane</h2>
        <p className="text-gray-400">Premium Customer</p>
      </div>
      <div className="mt-6 space-y-3">
        {menu.map((item) => (
          <button
            key={item.name}
            onClick={() => setActiveTab(item.name)}
            className={`flex items-center gap-3 w-full px-5 py-3 rounded-xl transition
            ${activeTab === item.name ? "bg-red-600" : "hover:bg-slate-800"}
`}>
            {item.icon}
            {item.label}
          </button>
        ))}
        <button onClick={logout} className="flex items-center gap-3 w-full px-5 py-3 rounded-xl text-red-400 hover:bg-slate-800">
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
