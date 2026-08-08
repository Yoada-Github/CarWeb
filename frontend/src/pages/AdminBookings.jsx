import { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaCar,
} from "react-icons/fa";

import API from "../services/api";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const { data } = await API.get("/bookings/admin/all");

      console.log("ADMIN BOOKINGS:", data);

      setBookings(data);
    } catch (error) {
      console.error("Failed to fetch admin bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/bookings/admin/${id}`, {
        status,
      });

      fetchBookings();
    } catch (error) {
      console.error("Failed to update booking:", error);
    }
  };

  const statusBadge = (status) => {
    if (status === "Confirmed") {
      return (
        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
          <FaCheckCircle />
          Confirmed
        </span>
      );
    }

    if (status === "Cancelled") {
      return (
        <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700">
          <FaTimesCircle />
          Cancelled
        </span>
      );
    }

    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">
        <FaClock />
        Pending
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Booking Management
          </h1>

          <p className="mt-2 text-slate-500">
            Review and manage customer vehicle bookings.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Bookings</p>
            <h2 className="mt-2 text-3xl font-bold">
              {bookings.length}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Pending</p>
            <h2 className="mt-2 text-3xl font-bold text-yellow-600">
              {
                bookings.filter(
                  (booking) => booking.status === "Pending"
                ).length
              }
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Confirmed</p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {
                bookings.filter(
                  (booking) => booking.status === "Confirmed"
                ).length
              }
            </h2>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {loading ? (
            <div className="p-10 text-center text-slate-500">
              Loading bookings...
            </div>
          ) : bookings.length === 0 ? (
            <div className="p-10 text-center">
              <FaCar className="mx-auto mb-4 text-4xl text-slate-300" />

              <h3 className="font-semibold text-slate-800">
                No bookings found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Customer bookings will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="p-4 text-left">Customer</th>
                    <th className="p-4 text-left">Contact</th>
                    <th className="p-4 text-left">Vehicle</th>
                    <th className="p-4 text-left">Date</th>
                    <th className="p-4 text-left">Status</th>
                    <th className="p-4 text-left">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((booking) => (
                    <tr
                      key={booking._id}
                      className="border-b hover:bg-slate-50"
                    >
                      <td className="p-4">
                        <p className="font-semibold">
                          {booking.customer?.name ||
                            "Unknown Customer"}
                        </p>
                      </td>

                      <td className="p-4">
                        <p className="text-sm">
                          {booking.customer?.email || "N/A"}
                        </p>

                        <p className="text-sm text-slate-500">
                          {booking.customer?.phone || "N/A"}
                        </p>
                      </td>

                      <td className="p-4">
                        <p className="font-semibold">
                          {booking.car?.name || "Unknown Vehicle"}
                        </p>

                        <p className="text-sm text-slate-500">
                          {booking.car?.brand || ""}
                        </p>
                      </td>

                      <td className="p-4">
                        {booking.date}
                      </td>

                      <td className="p-4">
                        {statusBadge(booking.status)}
                      </td>

                      <td className="p-4">
                        {booking.status === "Pending" && (
                          <div className="flex gap-2">
                            <button
                              onClick={() =>
                                updateStatus(
                                  booking._id,
                                  "Confirmed"
                                )
                              }
                              className="rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700"
                            >
                              Confirm
                            </button>

                            <button
                              onClick={() =>
                                updateStatus(
                                  booking._id,
                                  "Cancelled"
                                )
                              }
                              className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
                            >
                              Cancel
                            </button>
                          </div>
                        )}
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
  );
};

export default AdminBookings;