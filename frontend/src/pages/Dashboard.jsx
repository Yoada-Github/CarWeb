
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";
import Profile from "../components/dashboard/Profile";
import Wishlist from "../components/dashboard/Wishlist";
import Bookings from "../components/dashboard/Bookings";
import Settings from "../components/dashboard/Settings";

import API from "../services/api";
import DBimg from "../assets/images/MR.jfif";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);

  const navigate = useNavigate();

  // ==============================
  // LOGOUT
  // ==============================
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/login");
  };

  // ==============================
  // LOAD USER + BOOKINGS
  // ==============================
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      navigate("/login");
      return;
    }

    try {
      const userData = JSON.parse(storedUser);

      console.log("Logged-in user:", userData);

      setUser(userData);

      if (!userData._id) {
        console.error("User ID is missing");
        return;
      }

      fetchBookings(userData._id);
    } catch (error) {
      console.error("Invalid user data:", error);
      localStorage.removeItem("user");
      navigate("/login");
    }
  }, [navigate]);

  // ==============================
  // FETCH USER BOOKINGS
  // ==============================
  const fetchBookings = async (userId) => {
    try {
      setLoadingBookings(true);

      const url = `/bookings/user/${userId}`;

      console.log("Booking URL:", url);

      const response = await API.get(url);

      console.log(
        "FULL BOOKING DATA:",
        JSON.stringify(response.data, null, 2)
      );

      if (response.data?.success) {
        setBookings(response.data.bookings || []);
      } else {
        setBookings([]);
      }
    } catch (error) {
      console.error("Booking fetch error:", error);
      setBookings([]);
    } finally {
      setLoadingBookings(false);
    }
  };

  // ==============================
  // PROFILE
  // ==============================
  const profileUser = {
    ...user,
    phone: user?.phone || "Not provided",
    location: user?.location || "Not provided",
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">

        {/* TOP HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Welcome Back, {user?.name || "Customer"} 👋
          </h1>

          <p className="text-slate-500 mt-2">
            Manage your vehicles, bookings and account.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">

          {/* SIDEBAR */}
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            logout={logout}
            image={DBimg}
          />

          {/* CONTENT */}
          <section className="min-w-0">

            {/* PROFILE */}
            {activeTab === "profile" && (
              <Profile
                image={DBimg}
                user={profileUser}
              />
            )}

            {/* WISHLIST */}
            {activeTab === "wishlist" && (
              <Wishlist
                cars={user?.wishlist || []}
              />
            )}

            {/* BOOKINGS */}
            {activeTab === "bookings" && (
              <Bookings
                bookings={bookings}
                loading={loadingBookings}
              />
            )}

            {/* SETTINGS */}
            {activeTab === "settings" && (
              <Settings
                user={user}
              />
            )}

          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
