import { Link } from "react-router-dom";
import {FaFacebook,FaInstagram,FaLinkedin,FaTwitter,} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Company */}
          <div>
            <h2 className="text-2xl font-bold text-red-500">
              AutoHub
            </h2>

            <p className="mt-4 text-gray-400">
              Your trusted destination for buying
              premium new and used vehicles.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/car">Cars</Link>
              </li>

              <li>
                <Link to="/about">About</Link>
              </li>

              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">
              Services
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Car Sales</li>
              <li>Trade-In</li>
              <li>Financing</li>
              <li>Test Drive Booking</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-4">
              Contact
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>Addis Ababa, Ethiopia</li>
              <li>+251 955 693 305</li>
              <li>info@autohub.com</li>
            </ul>

            <div className="flex gap-4 mt-5 text-xl">
              <FaFacebook />
              <FaInstagram />
              <FaLinkedin />
              <FaTwitter />
            </div>
          </div>

        </div>

      </div>

      <div className="border-t border-slate-800 py-6 text-center text-gray-500">
        © {new Date().getFullYear()} AutoHub.
        All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;