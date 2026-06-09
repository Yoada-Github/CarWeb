import { Link } from "react-router-dom";

const FeaturedCars = () => {
  const featuredCars = [
    {
      id: 1,
      name: "BMW M4 Competition",
      image:
        "https://images.unsplash.com/photo-1555215695-3004980ad54e",
      price: 78500,
      year: 2024,
      fuel: "Petrol",
      transmission: "Automatic",
      mileage: "5,000 km",
    },
    {
      id: 2,
      name: "Mercedes AMG GT",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
      price: 92000,
      year: 2024,
      fuel: "Petrol",
      transmission: "Automatic",
      mileage: "2,000 km",
    },
    {
      id: 3,
      name: "Audi RS7",
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
      price: 87000,
      year: 2023,
      fuel: "Petrol",
      transmission: "Automatic",
      mileage: "8,000 km",
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-red-600 font-semibold uppercase tracking-wider">
            Featured Collection
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-3 text-slate-900">
            Explore Featured Cars
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Browse our handpicked premium vehicles from trusted dealers.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {featuredCars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="h-64 w-full object-cover hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6">

                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold">
                    {car.name}
                  </h3>

                  <span className="text-red-600 font-bold">
                    ${car.price.toLocaleString()}
                  </span>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-2 gap-3 text-sm text-gray-600">

                  <div>
                    <strong>Year:</strong> {car.year}
                  </div>

                  <div>
                    <strong>Fuel:</strong> {car.fuel}
                  </div>

                  <div>
                    <strong>Gear:</strong> {car.transmission}
                  </div>

                  <div>
                    <strong>Mileage:</strong> {car.mileage}
                  </div>

                </div>

                {/* Button */}
                <Link
                  to={`/cars/${car.id}`}
                  className="block mt-6 text-center bg-slate-900 hover:bg-red-600 text-white py-3 rounded-lg transition"
                >
                  View Details
                </Link>

              </div>
            </div>
          ))}

        </div>

        {/* View All Cars */}
        <div className="text-center mt-12">
          <Link
            to="/cars"
            className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            View All Cars
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedCars;