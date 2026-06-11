import { Link } from "react-router-dom";
import heroCar from "../assets/react.svg";

const Hero = () => {
  return (
    <section className="bg-dark text-white py-5" style={{ minHeight: "100vh" }}>

      <div className="container py-5">

        <div className="row align-items-center g-5">

          {/* LEFT SIDE */}
          <div className="col-lg-6">

            {/* Badge */}
            <span className="badge bg-danger px-3 py-2 mb-3">
              Premium Car Marketplace
            </span>

            {/* TITLE */}
            <h1 className="display-4 fw-bold">
              Find Your{" "}
              <span className="text-danger">Dream Car</span>{" "}
              Today
            </h1>

            {/* DESCRIPTION */}
            <p className="text-secondary mt-3 fs-5">
              Browse hundreds of verified vehicles from trusted dealers.
              Compare prices, schedule test drives, and drive with confidence.
            </p>

            {/* BUTTONS */}
            <div className="d-flex flex-wrap gap-3 mt-4">

              <Link to="/cars" className="btn btn-danger px-4 py-2">
                Explore Cars
              </Link>

              <Link to="/contact" className="btn btn-outline-light px-4 py-2">
                Contact Us
              </Link>

            </div>

            {/* STATS */}
            <div className="row text-center mt-5">

              <div className="col-4">
                <h3 className="text-danger fw-bold">500+</h3>
                <small className="text-secondary">Cars</small>
              </div>

              <div className="col-4">
                <h3 className="text-danger fw-bold">1000+</h3>
                <small className="text-secondary">Customers</small>
              </div>

              <div className="col-4">
                <h3 className="text-danger fw-bold">10+</h3>
                <small className="text-secondary">Years</small>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-6 text-center position-relative">

            {/* CAR IMAGE */}
            <img
              src={heroCar}
              alt="Luxury Car"
              className="img-fluid"
              style={{ maxHeight: "450px", objectFit: "contain" }}
            />

            {/* FLOATING CARD */}
            <div
              className="position-absolute bg-white text-dark p-3 rounded shadow"
              style={{ bottom: "20px", left: "20px", maxWidth: "220px" }}
            >
              <h6 className="fw-bold mb-1">BMW M4 Competition</h6>
              <small className="text-muted">Starting from</small>
              <h5 className="text-danger fw-bold mb-0">
                $78,500
              </h5>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;