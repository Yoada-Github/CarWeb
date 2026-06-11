import {
  FaCar,
  FaUsers,
  FaTrophy,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";

const About = () => {
  return (
    <div className="bg-light">

      {/* Hero Section */}
      <section
        className="text-white text-center py-5"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,.7), rgba(0,0,0,.7)), url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "500px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container">
          <h1 className="display-3 fw-bold mb-4">
            About AutoHub
          </h1>

          <p className="lead col-lg-8 mx-auto">
            Your trusted destination for buying and selling quality
            vehicles. We connect customers with verified dealers
            and premium cars at competitive prices.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="container py-5">
        <div className="row align-items-center g-5">

          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000"
              alt="About Us"
              className="img-fluid rounded-4 shadow-lg"
            />
          </div>

          <div className="col-lg-6">
            <h2 className="fw-bold mb-4">
              Who We Are
            </h2>

            <p className="text-muted fs-5">
              AutoHub is a modern automotive marketplace dedicated
              to helping buyers find their dream vehicles with
              confidence and convenience.
            </p>

            <p className="text-muted fs-5">
              We provide verified listings, trusted dealerships,
              secure transactions, and a seamless experience
              from browsing to purchase.
            </p>

            <button className="btn btn-danger btn-lg mt-3">
              Explore Cars
            </button>
          </div>

        </div>
      </section>

      {/* Statistics */}
      <section className="py-5 bg-white">
        <div className="container">

          <div className="text-center mb-5">
            <h2 className="fw-bold">
              Our Achievements
            </h2>

            <p className="text-muted">
              Numbers that reflect our commitment and success.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-3">
              <div className="card border-0 shadow h-100 text-center p-4">
                <FaCar size={50} className="text-danger mx-auto mb-3" />
                <h2 className="fw-bold">500+</h2>
                <p className="text-muted mb-0">Cars Listed</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow h-100 text-center p-4">
                <FaUsers size={50} className="text-danger mx-auto mb-3" />
                <h2 className="fw-bold">1200+</h2>
                <p className="text-muted mb-0">Happy Customers</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow h-100 text-center p-4">
                <FaTrophy size={50} className="text-danger mx-auto mb-3" />
                <h2 className="fw-bold">10+</h2>
                <p className="text-muted mb-0">Years Experience</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card border-0 shadow h-100 text-center p-4">
                <FaMapMarkerAlt
                  size={50}
                  className="text-danger mx-auto mb-3"
                />
                <h2 className="fw-bold">50+</h2>
                <p className="text-muted mb-0">Cities Covered</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="container py-5">
        <div className="row align-items-center g-5">

          <div className="col-lg-6">
            <h2 className="fw-bold mb-4">
              Our Mission
            </h2>

            <p className="text-muted fs-5">
              We strive to revolutionize the vehicle marketplace
              by offering a transparent, secure, and customer-first
              experience.
            </p>

            <div className="mt-4">

              <div className="d-flex align-items-center mb-3">
                <FaCheckCircle className="text-success me-3" />
                <span>Verified Vehicle Listings</span>
              </div>

              <div className="d-flex align-items-center mb-3">
                <FaCheckCircle className="text-success me-3" />
                <span>Transparent Pricing</span>
              </div>

              <div className="d-flex align-items-center mb-3">
                <FaCheckCircle className="text-success me-3" />
                <span>Trusted Dealers</span>
              </div>

              <div className="d-flex align-items-center">
                <FaCheckCircle className="text-success me-3" />
                <span>Easy Booking & Financing</span>
              </div>

            </div>
          </div>

          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1000"
              alt="Mission"
              className="img-fluid rounded-4 shadow-lg"
            />
          </div>

        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-dark text-white py-5">
        <div className="container text-center">

          <h2 className="fw-bold mb-3">
            Ready to Find Your Dream Car?
          </h2>

          <p className="lead mb-4">
            Browse hundreds of verified vehicles from trusted sellers.
          </p>

          <button className="btn btn-danger btn-lg px-5">
            Browse Cars
          </button>

        </div>
      </section>

    </div>
  );
};

export default About;