import { FaCheckCircle, FaClock } from "react-icons/fa";

const Bookings = ({ bookings }) => {
  return (
    <div className="bg-white rounded-3xl p-8">
      <h2 className="text-2xl font-bold mb-6">My Bookings</h2>

      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left p-3">Vehicle</th>

            <th className="text-left p-3">Date</th>

            <th className="text-left p-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((item) => (
            <tr key={item.id} className="border-b">
              <td className="p-3">{item.car}</td>

              <td className="p-3">{item.date}</td>

              <td className="p-3">
                {item.status === "Confirmed" ? (
                  <span className="text-green-600 flex gap-2">
                    <FaCheckCircle />
                    Confirmed
                  </span>
                ) : (
                  <span className="text-yellow-600 flex gap-2">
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
  );
};

export default Bookings;
