import { useState } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaClock,
} from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <>
      {/* Hero Section */}
      <section
        className="text-white text-center py-5"
        style={{
          background:
            "linear-gradient(rgba(0,0,0,.75), rgba(0,0,0,.75)), url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "400px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div className="container">
          <h1 className="display-3 fw-bold">
            Contact AutoHub
          </h1>

          <p className="lead mt-3">
            Our team is ready to help you find your next vehicle.
          </p>
        </div>
      </section>

      <div className="container py-5">

        <div className="text-center mb-5">
          <h2 className="fw-bold">
            Get In Touch
          </h2>

          <p className="text-muted">
            We'd love to hear from you.
          </p>
        </div>

        <div className="row g-5">

          {/* Contact Information */}
          <div className="col-lg-5">

            <div className="card border-0 shadow-lg mb-4">
              <div className="card-body p-4">

                <div className="d-flex mb-4">
                  <FaPhone
                    size={25}
                    className="text-danger me-3 mt-1"
                  />

                  <div>
                    <h5>Phone</h5>
                    <p className="text-muted mb-0">
                      +251 955 693 305
                    </p>
                  </div>
                </div>

                <div className="d-flex mb-4">
                  <FaEnvelope
                    size={25}
                    className="text-danger me-3 mt-1"
                  />

                  <div>
                    <h5>Email</h5>
                    <p className="text-muted mb-0">
                      info@autohub.com
                    </p>
                  </div>
                </div>

                <div className="d-flex mb-4">
                  <FaMapMarkerAlt
                    size={25}
                    className="text-danger me-3 mt-1"
                  />

                  <div>
                    <h5>Location</h5>
                    <p className="text-muted mb-0">
                      Addis Ababa, Ethiopia
                    </p>
                  </div>
                </div>

                <div className="d-flex">
                  <FaClock
                    size={25}
                    className="text-danger me-3 mt-1"
                  />

                  <div>
                    <h5>Working Hours</h5>
                    <p className="text-muted mb-0">
                      Mon - Sat: 8:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Google Map */}
            <div className="card border-0 shadow-lg overflow-hidden">
              <iframe
                title="location"
                src="https://maps.google.com/maps?q=Addis%20Ababa&t=&z=13&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>

          </div>

          {/* Contact Form */}
          <div className="col-lg-7">

            <div className="card border-0 shadow-lg">
              <div className="card-body p-5">

                <h3 className="fw-bold mb-4">
                  Send Us a Message
                </h3>

                <form onSubmit={handleSubmit}>

                  <div className="row">

                    <div className="col-md-6 mb-3">
                      <input
                        type="text"
                        name="name"
                        className="form-control form-control-lg"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <input
                        type="email"
                        name="email"
                        className="form-control form-control-lg"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                  </div>

                  <div className="mb-3">
                    <input
                      type="text"
                      name="subject"
                      className="form-control form-control-lg"
                      placeholder="Subject"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-4">
                    <textarea
                      rows="6"
                      name="message"
                      className="form-control form-control-lg"
                      placeholder="Write your message..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-danger btn-lg px-5"
                  >
                    <FaPaperPlane className="me-2" />
                    Send Message
                  </button>

                </form>

              </div>
            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default Contact;