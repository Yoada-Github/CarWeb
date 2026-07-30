import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";
import DashboardStats from "../components/dashboard/DashboardStats";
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

  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();

    navigate("/login");
  };
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));

    const fetchDashboard = async () => {
      try {
        const { data } = await API.get(`/users/dashboard/${userData._id}`);

        setUser(data);

        const bookingData = await API.get(`/bookings/user/${userData._id}`);

        setBookings(bookingData.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchDashboard();
  }, []);

  return (
    <div className="bg-slate-100 min-h-screen">
      <div className="max-w-7xl mx-auto p-6">
        <div className="grid lg:grid-cols-4 gap-6">
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            logout={logout}
            image={DBimg}
          />

          <section className="lg:col-span-3">
            <div className="bg-white rounded-3xl p-8 mb-6">
              <h1 className="text-3xl font-bold">Welcome Back Yoseph 👋</h1>

              <p className="text-gray-500">Manage your vehicles and account.</p>
            </div>

            <DashboardStats />

            {activeTab === "profile" && <Profile image={DBimg} user={user} />}

            {activeTab === "wishlist" && <Wishlist cars={user?.wishlist || []}/>}

            {activeTab === "bookings" && <Bookings bookings={bookings} />}

            {activeTab === "settings" && <Settings />}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
