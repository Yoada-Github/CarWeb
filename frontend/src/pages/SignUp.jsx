import { useState } from "react";
import { registerUser } from "../services/authService";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaCar,
} from "react-icons/fa";

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  try {
    const { data } = await registerUser({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    });

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data));

    alert("Account created successfully");

    window.location.href = "/dashboard";

  } catch (error) {
    console.log(error);
    alert(error.response?.data?.message || "Signup failed");
  }
};

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6 py-12">
      <div className="max-w-6xl w-full bg-white rounded-3xl shadow-xl overflow-hidden">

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
              Join AutoHub
            </h2>

            <p className="text-gray-300">
              Create an account to save vehicles,
              schedule test drives, and manage your profile.
            </p>

            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900"
              alt="Sports Car"
              className="rounded-2xl mt-8"
            />

          </div>

          {/* Right Side */}
          <div className="p-10">

            <h2 className="text-3xl font-bold text-slate-900 mb-2">
              Create Account
            </h2>

            <p className="text-gray-500 mb-8">
              Register to get started
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Full Name */}
              <div>
                <label className="block mb-2 font-medium">
                  Full Name
                </label>

                <div className="relative">
                  <FaUser className="absolute top-4 left-4 text-gray-400" />

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                    required
                  />
                </div>
              </div>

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

              {/* Phone */}
              <div>
                <label className="block mb-2 font-medium">
                  Phone Number
                </label>

                <div className="relative">
                  <FaPhone className="absolute top-4 left-4 text-gray-400" />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter phone number"
                    value={formData.phone}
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

              {/* Confirm Password */}
              <div>
                <label className="block mb-2 font-medium">
                  Confirm Password
                </label>

                <div className="relative">
                  <FaLock className="absolute top-4 left-4 text-gray-400" />

                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full border rounded-lg pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                    required
                  />
                </div>
              </div>

              {/* Terms */}
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" required />
                I agree to the Terms & Conditions
              </label>

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold"
              >
                Create Account
              </button>

            </form>

            <p className="mt-6 text-center text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-red-600 font-semibold"
              >
                Login
              </Link>
            </p>

          </div>

        </div>

      </div>
    </div>
  );
};

export default SignUp;