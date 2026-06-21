import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter,} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-dark text-light">
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-md-3">
            <h3 className="text-danger fw-bold">AutoHub</h3>
            <p className="text-white mt-3">
              Your trusted destination for buying premium new and used vehicles.
            </p>
          </div>
          <div className="col-md-3">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled links">
              <li className="text-muted mb-2">
                <Link className="text-primary text-decoration-none links" to="/">
                  Home
                </Link>
              </li>
              <li className="mb-2">
                <Link className="text-primary text-decoration-none links" to="/car">
                  Cars
                </Link>
              </li>
              <li className="mb-2">
                <Link className="text-primary text-decoration-none links" to="/about">
                  About
                </Link>
              </li>
              <li className="mb-2">
                <Link className="text-primary text-decoration-none links" to="/contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <h5 className="fw-bold mb-3">Services</h5>
            <ul className="list-unstyled text-muted">
              <li className="text-info mb-2">Car Sales</li>
              <li className="text-info mb-2">Trade-In</li>
              <li className="text-info mb-2">Financing</li>
              <li className="text-info mb-2">Test Drive Booking</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-3">
            <h5 className="fw-bold mb-3">Contact</h5>

            <ul className="list-unstyled text-muted">
              <li className="text-white mb-2">Addis Ababa, Ethiopia</li>
              <li className="text-white mb-2">+251 955 693 305</li>
              <li className="text-white mb-2">info@autohub.com</li>
            </ul>

            {/* Social Icons */}
            <div className="d-flex gap-3 mt-3 fs-5">
              <FaFacebook className="text-light footer-icon" />
              <FaInstagram className="text-light footer-icon" />
              <FaLinkedin className="text-light footer-icon" />
              <FaTwitter className="text-light footer-icon" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-top border-secondary text-center py-3">
        © {new Date().getFullYear()} AutoHub. All Rights Reserved.
      </div>

      {/* Hover effect */}
      <style>{`
      .links:hover {
        color: #1308f0 !important;
        transition: 0.3s:
        }
        .footer-icon {
          cursor: pointer;
          transition: 0.3s;
        }

        .footer-icon:hover {
          color: #3414ec !important;
          transform: translateY(-3px);
        }
      `}</style>

    </footer>
  );
};

export default Footer;