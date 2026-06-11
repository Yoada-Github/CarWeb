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
    <div className="container-fluid min-vh-100 d-flex align-items-center bg-light">

      <div
        className="row w-100 shadow-lg rounded overflow-hidden mx-auto"
        style={{ maxWidth: "1100px" }}
      >

        {/* LEFT SIDE */}
        <div
          className="col-md-6 text-white p-5 d-flex flex-column justify-content-center"
          style={{
            background:
              "linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >

          <div className="d-flex align-items-center mb-4">
            <FaCar size={40} className="text-danger me-2" />
            <h2 className="fw-bold mb-0">AutoHub</h2>
          </div>

          <h1 className="fw-bold mb-3">
            Join AutoHub
          </h1>

          <p className="text-light opacity-75">
            Create your account to save favorite cars, book test drives,
            and manage your vehicle history.
          </p>

          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900"
            alt="car"
            className="img-fluid rounded mt-4 shadow"
          />

        </div>

        {/* RIGHT SIDE */}
        <div className="col-md-6 p-5 bg-white">

          <h2 className="fw-bold mb-2">
            Create Account
          </h2>

          <p className="text-muted mb-4">
            Fill in your details to get started
          </p>

          <form onSubmit={handleSubmit}>

            {/* NAME */}
            <div className="mb-3">
              <label className="form-label">Full Name</label>

              <div className="input-group">
                <span className="input-group-text bg-white">
                  <FaUser />
                </span>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* EMAIL */}
            <div className="mb-3">
              <label className="form-label">Email</label>

              <div className="input-group">
                <span className="input-group-text bg-white">
                  <FaEnvelope />
                </span>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* PHONE */}
            <div className="mb-3">
              <label className="form-label">Phone</label>

              <div className="input-group">
                <span className="input-group-text bg-white">
                  <FaPhone />
                </span>

                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="mb-3">
              <label className="form-label">Password</label>

              <div className="input-group">
                <span className="input-group-text bg-white">
                  <FaLock />
                </span>

                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="mb-3">
              <label className="form-label">Confirm Password</label>

              <div className="input-group">
                <span className="input-group-text bg-white">
                  <FaLock />
                </span>

                <input
                  type="password"
                  name="confirmPassword"
                  className="form-control"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* TERMS */}
            <div className="form-check mb-4">
              <input
                className="form-check-input"
                type="checkbox"
                required
              />
              <label className="form-check-label">
                I agree to the Terms & Conditions
              </label>
            </div>

            {/* BUTTON */}
            <button className="btn btn-danger w-100 py-2 fw-semibold">
              Create Account
            </button>

          </form>

          <p className="text-center mt-4 text-muted">
            Already have an account?{" "}
            <Link to="/login" className="text-danger fw-bold">
              Login
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
};

export default SignUp;