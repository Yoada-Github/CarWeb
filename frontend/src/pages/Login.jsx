import { useState } from "react";
import { Link } from "react-router-dom";
import { loginUser } from "../services/authService";
import { FaEnvelope, FaLock, FaCar } from "react-icons/fa";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const { data } = await loginUser(formData);

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data));

    alert("Login successful");

    window.location.href = "/dashboard";

  } catch (error) {
    console.log(error);
    alert(error.response?.data?.message || "Login failed");
  }
};
    // Later:
    // axios.post("/api/auth/login", formData)

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6 py-12">
      <div className="max-w-5xl w-full bg-white rounded-3xl shadow-xl overflow-hidden">

        <div className="grid md:grid-cols-2">

          {/* Left Side */}
          <div className="bg-slate-900 text-white p-10 flex flex-col justify-center">

            <div className="flex items-center gap-3 mb-6">
              <FaCar size={40} className="text-red-500" />
              <h1 className="text-3xl font-bold">
                AutoHub
              </h1>
            </div>

            <h2 className="text-4xl font-bold mb-4">
              Welcome Back
            </h2>

            <p className="text-gray-300">
              Sign in to manage your account, wishlist,
              bookings, and vehicle inquiries.
            </p>

            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900"
              alt="Luxury Car"
              className="rounded-2xl mt-8"
            />
          </div>

          {/* Right Side */}
          <div className="p-10">

            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Login
            </h2>

            <p className="text-gray-500 mb-8">
              Access your account
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Email */}
              <div>
                <label className="block mb-2 font-medium">
                  Email Address
                </label>

                <div className="relative">
                  <FaEnvelope className="absolute top-4 left-4 text-gray-400" />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block mb-2 font-medium">
                  Password
                </label>

                <div className="relative">
                  <FaLock className="absolute top-4 left-4 text-gray-400" />

                  <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full border rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                    required
                  />
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex justify-between items-center">

                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  Remember Me
                </label>

                <Link
                  to="/forgot-password"
                  className="text-red-600 hover:underline"
                >
                  Forgot Password?
                </Link>

              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold"
              >
                Login
              </button>

            </form>

            <p className="mt-6 text-center text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-red-600 font-semibold"
              >
                Sign Up
              </Link>
            </p>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Login;