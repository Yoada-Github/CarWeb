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

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center bg-light">

      <div className="row w-100 shadow-lg rounded overflow-hidden mx-auto" style={{ maxWidth: "1100px" }}>

        {/* LEFT SIDE */}
        <div className="col-md-6 text-white p-5 d-flex flex-column justify-content-center"
          style={{
            background: "linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >

          <div className="d-flex align-items-center mb-4">
            <FaCar size={40} className="text-danger me-2" />
            <h2 className="fw-bold mb-0">AutoHub</h2>
          </div>

          <h1 className="fw-bold mb-3">
            Welcome Back
          </h1>

          <p className="text-light opacity-75">
            Sign in to access your dashboard, manage bookings,
            and explore premium cars.
          </p>

          <img
            src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900"
            alt="car"
            className="img-fluid rounded mt-4 shadow"
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="col-md-6 p-5 bg-white">

          <h2 className="fw-bold mb-2">
            Login
          </h2>

          <p className="text-muted mb-4">
            Enter your credentials to continue
          </p>

          <form onSubmit={handleSubmit}>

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

            {/* OPTIONS */}
            <div className="d-flex justify-content-between mb-4">

              <div className="form-check">
                <input className="form-check-input" type="checkbox" />
                <label className="form-check-label">
                  Remember me
                </label>
              </div>

              <Link to="/forgot-password" className="text-danger">
                Forgot password?
              </Link>

            </div>

            {/* BUTTON */}
            <button className="btn btn-danger w-100 py-2 fw-semibold">
              Login
            </button>

          </form>

          <p className="text-center mt-4 text-muted">
            Don't have an account?{" "}
            <Link to="/signup" className="text-danger fw-bold">
              Sign Up
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
};

export default Login;