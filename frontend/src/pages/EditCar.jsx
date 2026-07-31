import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

const EditCar = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [car, setCar] = useState({
    name: "",
    brand: "",
    price: "",
    year: "",
    image: "",
    engine: "",
    mileage: "",
    color: "",
    fuel: "",
    transmission: "",
    location: "",
    description: "",
  });

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const { data } = await API.get(`/cars/${id}`);

        setCar(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCar();
  }, [id]);

  const handleChange = (e) => {
    setCar({
      ...car,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
        await API.put(`/cars/admin/update/${id}`, car);

      alert("Vehicle Updated Successfully");

      navigate("/admin");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container py-5">

      <h2 className="mb-4">Edit Vehicle</h2>

      <form onSubmit={submitHandler}>

        <input
          className="form-control mb-3"
          name="name"
          value={car.name}
          onChange={handleChange}
          placeholder="Vehicle Name"
        />

        <input
          className="form-control mb-3"
          name="brand"
          value={car.brand}
          onChange={handleChange}
          placeholder="Brand"
        />

        <input
          className="form-control mb-3"
          name="price"
          value={car.price}
          onChange={handleChange}
          placeholder="Price"
        />

        <input
          className="form-control mb-3"
          name="year"
          value={car.year}
          onChange={handleChange}
          placeholder="Year"
        />

        <input
          className="form-control mb-3"
          name="image"
          value={car.image}
          onChange={handleChange}
          placeholder="Image URL"
        />

        <textarea
          className="form-control mb-3"
          rows="5"
          name="description"
          value={car.description}
          onChange={handleChange}
          placeholder="Description"
        />

        <button className="btn btn-danger">
          Save Changes
        </button>

      </form>

    </div>
  );
};

export default EditCar;