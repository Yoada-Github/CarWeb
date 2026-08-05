import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaPlus, FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const ManageCars = () => {
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch Cars
  const fetchCars = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/cars");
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

  // Delete Car
  const deleteCar = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vehicle?",
    );
    if (!confirmDelete) return;
    try {
      await API.delete(`/cars/admin/delete/${id}`);
      setCars(cars.filter((car) => car._id !== id));
      alert("Vehicle deleted successfully");
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  // Search + Filter
  const filteredCars = cars.filter((car) => {
    const matchSearch =
      car.name.toLowerCase().includes(search.toLowerCase()) ||
      car.brand.toLowerCase().includes(search.toLowerCase());
    const matchBrand = brand === "" || car.brand === brand;
    return matchSearch && matchBrand;
  });
  const updateStatus = async (id, status) => {
    try {
      await API.put(`/cars/admin/update/${id}`, {
        status,
      });
      fetchCars();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Manage Vehicles</h1>
          <p className="text-gray-500">Control your vehicle inventory</p>
        </div>
        <button
          onClick={() => navigate("/admin/add-car")}
          className="bg-red-600 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >
          <FaPlus />
          Add Vehicle
        </button>
      </div>

      {/* FILTER AREA */}
      <div className="bg-white rounded-xl shadow p-5 mb-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="relative">
            <FaSearch className="absolute left-3 top-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search vehicle..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-lg py-3 pl-10"
            />
          </div>
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="border rounded-lg px-3"
          >
            <option value="">All Brands</option>
            <option>BMW</option>
            <option>Mercedes</option>
            <option>Audi</option>
            <option>Toyota</option>
          </select>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-900 text-white">
            <tr>
              <th className="p-4 text-left">Image</th>
              <th className="p-4 text-left">Vehicle</th>
              <th className="p-4 text-left">Brand</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Year</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center p-8">
                  Loading vehicles...
                </td>
              </tr>
            ) : filteredCars.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center p-8">
                  No vehicles found
                </td>
              </tr>
            ) : (
              filteredCars.map((car) => (
                <tr key={car._id} className="border-b hover:bg-slate-50">
                  <td className="p-4">
                    <img
                      src={car.image}
                      className="w-20 h-14 object-cover rounded-lg"
                    />
                  </td>
                  <td className="p-4 font-semibold">{car.name}</td>
                  <td className="p-4">{car.brand}</td>
                  <td className="p-4 text-red-600 font-bold">
                    ${Number(car.price).toLocaleString()}
                  </td>
                  <td className="p-4">{car.year}</td>
                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold
                        ${car.status === "Available"
                          ? "bg-green-100 text-green-700"
                          : car.status === "Reserved"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                        }
                        `}>
                      {car.status}
                    </span>
                  </td>
                  <td className="p-4 flex gap-3">
                    <button
                      onClick={() => navigate(`/admin/edit-car/${car._id}`)}
                      className="bg-blue-600 text-white px-3 py-2 rounded-lg" >
                      <FaEdit />
                    </button>

                    <button
                      onClick={() => deleteCar(car._id)}
                      className="bg-red-600 text-white px-3 py-2 rounded-lg"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCars;
