import { useEffect, useState } from "react";
import API from "../services/api";
import CarCard from "../components/CarCard";

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    brand: "",
    fuel: "",
    color: "",
    mileage: "",
    engine: "",
    transmission: "",
    minPrice: "",
    maxPrice: "",
    sort: "",
  });

  // Fetch cars
  const fetchCars = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/cars", {
        params: filters,
      });

      setCars(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const applyFilters = () => {
    fetchCars();
  };

  return (
    <div className="container py-5 mt-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Available Cars</h1>
        <p className="text-muted">Browse our premium collection of vehicles</p>
      </div>

      <div className="row">
        {/* FILTER */}
        <div className="col-lg-3 mb-4">
          <div className="card shadow-sm border-0 p-3">
            <h5 className="fw-bold mb-3">Filters</h5>
            <label>Brand</label>

            <select className="form-select mb-3" name="brand"  onChange={handleChange} >
              <option value="">All Brands</option>
              <option value="BMW">BMW</option>
              <option value="Mercedes">Mercedes</option>
              <option value="Audi">Audi</option>
              <option value="Toyota">Toyota</option>
            </select>

            <label>Fuel</label>

            <select className="form-select mb-3" name="fuel" onChange={handleChange} >
              <option value="">All</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Electric">Electric</option>
            </select>

            <label>Transmission</label>

            <select className="form-select mb-3" name="transmission" onChange={handleChange} >
              <option value="">All</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
            </select>

            <label>Price</label>

            <select className="form-select mb-3"  name="maxPrice"  onChange={handleChange} >
              <option value="">Any Price</option>
              <option value="20000">Under $20,000</option>
              <option value="50000">Under $50,000</option>
              <option value="100000">Under $100,000</option>
            </select>

            <button className="btn btn-danger w-100" onClick={applyFilters}>
              Apply Filters
            </button>
          </div>
        </div>

        {/* CARS */}
        <div className="col-lg-9">
          <h4 className="fw-bold mb-4">Featured Inventory</h4>
          <div className="row g-4">
            {loading ? (
              <h3>Loading Cars...</h3>
            ) : cars.length === 0 ? (
              <h3>No Cars Found</h3>
            ) : (
              cars.map((car) => (
                <div className="col-md-6 col-xl-4" key={car._id}>
                  <CarCard car={car} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cars;
