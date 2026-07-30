import { FaHeart, FaCar, FaCheckCircle } from "react-icons/fa";

const DashboardStats = () => {
  const stats = [
    {
      title: "Saved Cars",
      value: 12,
      icon: <FaHeart />,
    },

    {
      title: "Test Drives",
      value: 5,
      icon: <FaCar />,
    },

    {
      title: "Purchased",
      value: 2,
      icon: <FaCheckCircle />,
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-5 mb-6">
      {stats.map((item) => (
        <div  key={item.title}  className="bg-white rounded-2xl p-6 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-gray-500">{item.title}</p>
            <h2 className="text-4xl font-bold mt-2">{item.value}</h2>
          </div>
          <div className="bg-red-100 text-red-600 p-4 rounded-full">
            {item.icon}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
