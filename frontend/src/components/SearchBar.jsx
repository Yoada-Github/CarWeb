import { useState } from "react";

const SearchBar = () => {
  const [filters, setFilters] = useState({
    brand: "",
    price: "",
    fuel: "",
    transmission: "",
  });

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = () => {
    console.log(filters);

    // Future:
    // navigate(`/cars?brand=${filters.brand}&price=${filters.price}`)
  };

  return (
    <div className="container">

      <div className="card border-0 shadow-lg p-4 search-card">

        {/* TITLE */}
        <h4 className="fw-bold mb-4">
          Find Your Perfect Car
        </h4>

        {/* FILTER GRID */}
        <div className="row g-3">

          {/* BRAND */}
          <div className="col-md-6 col-lg-3">
            <label className="form-label">Brand</label>
            <select
              name="brand"
              className="form-select"
              onChange={handleChange}
            >
              <option value="">Select Brand</option>
              <option>Toyota</option>
              <option>BMW</option>
              <option>Mercedes</option>
              <option>Audi</option>
              <option>Ford</option>
              <option>Tesla</option>
            </select>
          </div>

          {/* PRICE */}
          <div className="col-md-6 col-lg-3">
            <label className="form-label">Price</label>
            <select
              name="price"
              className="form-select"
              onChange={handleChange}
            >
              <option value="">Price Range</option>
              <option>Under $20,000</option>
              <option>$20,000 - $40,000</option>
              <option>$40,000 - $60,000</option>
              <option>$60,000+</option>
            </select>
          </div>

          {/* FUEL */}
          <div className="col-md-6 col-lg-3">
            <label className="form-label">Fuel</label>
            <select
              name="fuel"
              className="form-select"
              onChange={handleChange}
            >
              <option value="">Fuel Type</option>
              <option>Petrol</option>
              <option>Diesel</option>
              <option>Hybrid</option>
              <option>Electric</option>
            </select>
          </div>

          {/* TRANSMISSION */}
          <div className="col-md-6 col-lg-3">
            <label className="form-label">Transmission</label>
            <select
              name="transmission"
              className="form-select"
              onChange={handleChange}
            >
              <option value="">Transmission</option>
              <option>Automatic</option>
              <option>Manual</option>
            </select>
          </div>

        </div>

        {/* SEARCH BUTTON */}
        <div className="text-center mt-4">

          <button
            onClick={handleSearch}
            className="btn btn-danger px-5 py-2"
          >
            Search Cars
          </button>

        </div>

      </div>

    </div>
  );
};

export default SearchBar;