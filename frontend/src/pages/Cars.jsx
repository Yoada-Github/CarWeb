import { useEffect, useState } from "react";
import API from "../services/api";
import CarCard from "../components/CarCard";

const Cars = () => {
  const [cars] = useState([
    {
      id: 1,
      name: "BMW M4 Competition",
      brand: "BMW",
      price: 78500,
      year: 2024,
      fuel: "Petrol",
      transmission: "Automatic",
      image:
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
    },
    {
      id: 2,
      name: "Mercedes AMG GT",
      brand: "Mercedes",
      price: 92000,
      year: 2024,
      fuel: "Petrol",
      transmission: "Automatic",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
    },
    {
      id: 3,
      name: "Audi RS7",
      brand: "Audi",
      price: 87000,
      year: 2023,
      fuel: "Petrol",
      transmission: "Automatic",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800",
    },
    {
      id: 4,
      name: "Toyota Corolla",
      brand: "Toyota",
      price: 25000,
      year: 2024,
      fuel: "Hybrid",
      transmission: "Automatic",
      image:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800",
    },
  ]);

// const [cars, setCars] = useState([]);

// useEffect(() => {
//   const fetchCars = async () => {
//     try {
//       const { data } = await API.get("/cars");
//       setCars(data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   fetchCars();
// }, []);
  return (
    <section className="bg-slate-100 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-slate-900">
            Available Cars
          </h1>

          <p className="text-gray-600 mt-2">
            Browse our collection of premium vehicles.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">

          {/* Filters */}
          <div className="bg-white p-6 rounded-xl shadow h-fit">

            <h2 className="text-xl font-bold mb-6">
              Filters
            </h2>

            <div className="space-y-4">

              <select className="w-full border p-3 rounded-lg">
                <option>All Brands</option>
                <option>BMW</option>
                <option>Mercedes</option>
                <option>Audi</option>
                <option>Toyota</option>
              </select>

              <select className="w-full border p-3 rounded-lg">
                <option>Price Range</option>
                <option>Under $20,000</option>
                <option>$20,000 - $50,000</option>
                <option>$50,000+</option>
              </select>

              <select className="w-full border p-3 rounded-lg">
                <option>Fuel Type</option>
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Hybrid</option>
                <option>Electric</option>
              </select>

              <select className="w-full border p-3 rounded-lg">
                <option>Transmission</option>
                <option>Automatic</option>
                <option>Manual</option>
              </select>

              <button className="bg-red-600 hover:bg-red-700 text-white w-full py-3 rounded-lg">
                Apply Filters
              </button>

            </div>

          </div>

          {/* Cars Grid */}
          <div className="lg:col-span-3">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">
                Featured Inventory
              </h2>

              <select className="border p-2 rounded-lg">
                <option>Sort By</option>
                <option>Price Low to High</option>
                <option>Price High to Low</option>
                <option>Newest</option>
              </select>

            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

              {cars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Cars;