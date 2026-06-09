import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { FaGasPump, FaCogs, FaCalendarAlt, FaRoad } from "react-icons/fa";

const CarDetails = () => {
  const { id } = useParams();

  // Temporary static data
  const car = {
    id,
    name: "BMW M4 Competition",
    price: 78500,
    year: 2024,
    mileage: "5,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    color: "Black",
    engine: "3.0L Twin Turbo",
    location: "Addis Ababa",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200",
    description:
      "The BMW M4 Competition delivers outstanding performance, luxury, and advanced technology. Perfect for drivers who demand both speed and comfort.",
  };

// const { id } = useParams();
// const [car, setCar] = useState(null);

// useEffect(() => {
//   const fetchCar = async () => {
//     try {
//       const { data } = await API.get(`/cars/${id}`);
//       setCar(data);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   fetchCar();
// }, [id]);

if (!car) return <p>Loading...</p>;

  return (
    <section className="bg-slate-100 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-8">

          {/* Left Side */}
          <div className="lg:col-span-2">

            {/* Main Image */}
            <div className="bg-white rounded-2xl shadow overflow-hidden">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-[500px] object-cover"
              />
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl shadow p-6 mt-8">

              <h2 className="text-2xl font-bold mb-4">
                Vehicle Description
              </h2>

              <p className="text-gray-600 leading-7">
                {car.description}
              </p>

            </div>

            {/* Specifications */}
            <div className="bg-white rounded-2xl shadow p-6 mt-8">

              <h2 className="text-2xl font-bold mb-6">
                Specifications
              </h2>

              <div className="grid md:grid-cols-2 gap-4">

                <div className="border p-4 rounded-lg">
                  <strong>Engine:</strong> {car.engine}
                </div>

                <div className="border p-4 rounded-lg">
                  <strong>Color:</strong> {car.color}
                </div>

                <div className="border p-4 rounded-lg">
                  <strong>Fuel:</strong> {car.fuel}
                </div>

                <div className="border p-4 rounded-lg">
                  <strong>Transmission:</strong> {car.transmission}
                </div>

                <div className="border p-4 rounded-lg">
                  <strong>Year:</strong> {car.year}
                </div>

                <div className="border p-4 rounded-lg">
                  <strong>Mileage:</strong> {car.mileage}
                </div>

              </div>

            </div>

          </div>

          {/* Right Sidebar */}
          <div>

            <div className="bg-white rounded-2xl shadow p-6 sticky top-24">

              <h1 className="text-3xl font-bold">
                {car.name}
              </h1>

              <h2 className="text-red-600 text-4xl font-bold mt-4">
                ${car.price.toLocaleString()}
              </h2>

              <div className="space-y-4 mt-6">

                <div className="flex items-center gap-3">
                  <FaCalendarAlt />
                  <span>{car.year}</span>
                </div>

                <div className="flex items-center gap-3">
                  <FaRoad />
                  <span>{car.mileage}</span>
                </div>

                <div className="flex items-center gap-3">
                  <FaGasPump />
                  <span>{car.fuel}</span>
                </div>

                <div className="flex items-center gap-3">
                  <FaCogs />
                  <span>{car.transmission}</span>
                </div>

              </div>

              <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg mt-8">
                Book Test Drive
              </button>

              <button className="w-full border border-slate-900 py-3 rounded-lg mt-4 hover:bg-slate-900 hover:text-white transition">
                Add To Wishlist
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default CarDetails;