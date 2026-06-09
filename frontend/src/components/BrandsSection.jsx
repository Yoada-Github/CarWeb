import { Link } from "react-router-dom";
import {FaCar,} from "react-icons/fa";

const BrandsSection = () => {
  const brands = [
    {
      id: 1,
      name: "Toyota",
      cars: 120,
    },
    {
      id: 2,
      name: "BMW",
      cars: 85,
    },
    {
      id: 3,
      name: "Mercedes",
      cars: 70,
    },
    {
      id: 4,
      name: "Audi",
      cars: 65,
    },
    {
      id: 5,
      name: "Tesla",
      cars: 40,
    },
    {
      id: 6,
      name: "Ford",
      cars: 95,
    },
    {
      id: 7,
      name: "Hyundai",
      cars: 80,
    },
    {
      id: 8,
      name: "Honda",
      cars: 75,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-red-600 font-semibold uppercase tracking-wider">
            Popular Brands
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3">
            Browse By Brand
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Explore vehicles from the world's most trusted automotive brands.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {brands.map((brand) => (
            <Link
              key={brand.id}
              to={`/cars?brand=${brand.name}`}
              className="group bg-slate-50 hover:bg-slate-900 rounded-2xl p-8 transition duration-300 shadow hover:shadow-xl"
            >
              <div className="flex flex-col items-center">

                <div className="bg-white group-hover:bg-red-600 p-5 rounded-full transition">
                  <FaCar
                    size={35}
                    className="text-slate-900 group-hover:text-white transition"
                  />
                </div>

                <h3 className="text-xl font-bold mt-5 text-slate-900 group-hover:text-white transition">
                  {brand.name}
                </h3>

                <p className="text-gray-500 group-hover:text-gray-300 mt-2 transition">
                  {brand.cars} Cars
                </p>

              </div>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
};

export default BrandsSection;