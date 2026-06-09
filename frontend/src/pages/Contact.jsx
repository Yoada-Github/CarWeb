import { useState } from "react";
import {  FaPhone,  FaEnvelope,  FaMapMarkerAlt,  FaPaperPlane,} from "react-icons/fa";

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

    // Future API call:
    // axios.post("/api/contact", formData)
  };

  return (
    <div className="min-h-screen bg-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">Contact Us</h1>
          <p className="text-gray-600 mt-2">
            We are here to help you find your dream car
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Info */}
          <div className="space-y-6">

            <div className="bg-white p-6 rounded-2xl shadow flex items-center gap-4">
              <FaPhone className="text-red-600 text-2xl" />
              <div>
                <h3 className="font-bold">Phone</h3>
                <p className="text-gray-600">+251 955 693 305</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow flex items-center gap-4">
              <FaEnvelope className="text-red-600 text-2xl" />
              <div>
                <h3 className="font-bold">Email</h3>
                <p className="text-gray-600">info@autohub.com</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow flex items-center gap-4">
              <FaMapMarkerAlt className="text-red-600 text-2xl" />
              <div>
                <h3 className="font-bold">Location</h3>
                <p className="text-gray-600">Addis Ababa, Ethiopia</p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl shadow p-6 h-64 flex items-center justify-center text-gray-500">
              Google Map Coming Here
            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow">

            <h2 className="text-2xl font-bold mb-6">
              Send Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
                required
              />

              {/* Email */}
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
                required
              />

              {/* Subject */}
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
              />

              {/* Message */}
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
                required
              />

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <FaPaperPlane />
                Send Message
              </button>

            </form>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;