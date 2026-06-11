import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Cars", path: "/cars" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark fixed-top shadow">

      <div className="container">

        {/* BRAND */}
        <Link className="navbar-brand fw-bold text-danger fs-3" to="/">
          AutoHub
        </Link>

        {/* MOBILE TOGGLE */}
        <button
          className="navbar-toggler border-0"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* NAV LINKS */}
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>

          <ul className="navbar-nav mx-auto mb-2 mb-md-0 gap-md-3">

            {navLinks.map((link) => (
              <li className="nav-item" key={link.name}>
                <Link
                  className="nav-link text-white hover-red"
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}

          </ul>

          {/* AUTH BUTTONS */}
          <div className="d-flex gap-2">

            <Link to="/login" className="btn btn-outline-light px-3">
              Login
            </Link>

            <Link to="/signup" className="btn btn-danger px-3">
              Register
            </Link>

          </div>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;