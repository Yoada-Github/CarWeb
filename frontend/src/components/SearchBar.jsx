import { useState } from "react";
import { Search } from "lucide-react";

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

    // Later:
    // navigate(`/cars?brand=${filters.brand}&price=${filters.price}`)
  };

  return (
    <section className="relative -mt-20 z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-2xl p-8">

          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Find Your Perfect Car
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">

            {/* Brand */}
            <select
              name="brand"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Select Brand</option>
              <option>Toyota</option>
              <option>BMW</option>
              <option>Mercedes</option>
              <option>Audi</option>
              <option>Ford</option>
              <option>Tesla</option>
            </select>

            {/* Price */}
            <select
              name="price"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Price Range</option>
              <option>Under $20,000</option>
              <option>$20,000 - $40,000</option>
              <option>$40,000 - $60,000</option>
              <option>$60,000+</option>
            </select>

            {/* Fuel */}
            <select
              name="fuel"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Fuel Type</option>
              <option>Petrol</option>
              <option>Diesel</option>
              <option>Hybrid</option>
              <option>Electric</option>
            </select>

            {/* Transmission */}
            <select
              name="transmission"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">Transmission</option>
              <option>Automatic</option>
              <option>Manual</option>
            </select>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              className="bg-red-600 hover:bg-red-700 text-white rounded-lg px-6 py-3 flex items-center justify-center gap-2 transition"
            >
              <Search size={20} />
              Search
            </button>

          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchBar;