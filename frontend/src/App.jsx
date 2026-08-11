import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import About from "./pages/About";
import AdminBookings from "./pages/AdminBookings";
import Admin from "./pages/Admin";
import Booking from "./components/dashboard/Bookings";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import CarDetails from "./pages/CarDetails";
import BookTestDrive from "./pages/BookTestDrive";
import Contact from "./pages/Contact";
import Cars from "./pages/Cars";
import EditCar from "./pages/EditCar";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import AddCar from "./pages/AddCar";
import ManageCars from "./pages/ManageCars";
import "./index.css";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/" element={<Home />} />
        <Route path="/admin/edit-car/:id" element={<EditCar />} />
        <Route path="/admin/add-car" element={<AddCar />} />
        <Route path="/book-test-drive/:carId" element={<BookTestDrive />} />
        <Route path="/cars/:id/book" element={<Booking />} />
        <Route path="/admin/manage-cars" element={<ManageCars />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cars/:id" element={<CarDetails />} />
        <Route path="/car" element={<Cars />} />
        <Route path="/admin/bookings" element={<AdminBookings />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              {" "}
              <Dashboard />{" "}
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              {" "}
              <Admin />{" "}
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
