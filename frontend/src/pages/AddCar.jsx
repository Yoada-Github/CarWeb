import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const AddCar = () => {
  const navigate = useNavigate();

  const [car, setCar] = useState({
    name: "",
    brand: "",
    price: "",
    year: "",
    fuel: "",
    transmission: "",
    color: "",
    engine: "",
    mileage: "",
    location: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    setCar({
      ...car,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/cars/admin/create", car);

      alert("Vehicle Added Successfully");

      navigate("/admin");
    } catch (error) {
      console.log(error);

      alert("Failed to add vehicle");
    }
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Add New Vehicle</h2>

      <form onSubmit={handleSubmit} className="card p-4 shadow">
        <input
          className="form-control mb-3"
          name="name"
          placeholder="Car Name"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="brand"
          placeholder="Brand"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="price"
          placeholder="Price"
          type="number"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="year"
          placeholder="Year"
          type="number"
          onChange={handleChange}
        />

        <select
          className="form-control mb-3"
          name="fuel"
          onChange={handleChange}
        >
          <option value="">Select Fuel</option>

          <option>Petrol</option>

          <option>Diesel</option>

          <option>Hybrid</option>

          <option>Electric</option>
        </select>

        <select
          className="form-control mb-3"
          name="transmission"
          onChange={handleChange}
        >
          <option value="">Select Transmission</option>

          <option>Automatic</option>

          <option>Manual</option>
        </select>

        <input
          className="form-control mb-3"
          name="color"
          placeholder="Color"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="engine"
          placeholder="Engine"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="mileage"
          placeholder="Mileage"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="location"
          placeholder="Location"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="image"
          placeholder="Image URL"
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          name="description"
          placeholder="Description"
          rows="4"
          onChange={handleChange}
        />

        <button className="btn btn-danger">Add Vehicle</button>
      </form>
    </div>
  );
};

export default AddCar;
