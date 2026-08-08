
import { useState, useEffect } from "react";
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
  const [wishlistCars, setWishlistCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Logout
  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));

    console.log("Logged-in user:", userData);

    if (!userData?._id) {
      console.log("No logged-in user found");
      navigate("/login");
      return;
    }

    const fetchDashboard = async () => {
      try {
        setLoading(true);

        // -----------------------------
        // GET USER
        // -----------------------------
        const userResponse = await API.get(
          `/users/dashboard/${userData._id}`
        );

        console.log("User response:", userResponse.data);

        setUser(userResponse.data);

        // -----------------------------
        // GET USER BOOKINGS
        // -----------------------------
        const bookingUrl = `/bookings/user/${userData._id}`;

        console.log("Booking URL:", bookingUrl);

        const bookingResponse = await API.get(bookingUrl);

        console.log(
          "FULL BOOKING DATA:",
          JSON.stringify(bookingResponse.data, null, 2)
        );

        // Backend returns:
        //
        // {
        //   success: true,
        //   bookings: [...]
        // }

        const userBookings = bookingResponse.data?.bookings || [];

        console.log("Bookings received:", userBookings);

        setBookings(userBookings);

      } catch (error) {
        console.error(
          "Dashboard error:",
          error.response?.data || error.message
        );

        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <p className="text-slate-600 font-medium">
            Loading your dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">

        {/* TOP HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            Welcome Back, {user?.name || "Customer"} 👋
          </h1>

          <p className="text-slate-500 mt-2">
            Manage your profile, bookings, wishlist and account.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* SIDEBAR */}
          <div className="lg:col-span-3">
            <Sidebar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              logout={logout}
              image={DBimg}
            />
          </div>

          {/* MAIN CONTENT */}
          <div className="lg:col-span-9">

            {/* PROFILE */}
            {activeTab === "profile" && (
              <Profile
                image={DBimg}
                user={user}
              />
            )}

            {/* WISHLIST */}
            {activeTab === "wishlist" && (
              <Wishlist
                cars={user?.wishlist || wishlistCars}
              />
            )}

            {/* BOOKINGS */}
            {activeTab === "bookings" && (
              <Bookings
                bookings={bookings}
              />
            )}

            {/* SETTINGS */}
            {activeTab === "settings" && (
              <Settings />
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

