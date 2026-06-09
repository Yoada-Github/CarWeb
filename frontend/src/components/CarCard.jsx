import { Link } from "react-router-dom";

const CarCard = ({ car }) => {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden">

      <img
        src={car.image}
        alt={car.name}
        className="h-56 w-full object-cover"
      />

      <div className="p-5">

        <h3 className="text-xl font-bold">
          {car.name}
        </h3>

        <p className="text-red-600 font-bold text-2xl mt-2">
          ${car.price.toLocaleString()}
        </p>

        <div className="grid grid-cols-2 gap-2 text-gray-600 mt-4">

          <span>Year: {car.year}</span>
          <span>{car.fuel}</span>
          <span>{car.brand}</span>
          <span>{car.transmission}</span>

        </div>

        <Link
          to={`/cars/${car.id}`}
          className="block mt-5 bg-slate-900 hover:bg-red-600 text-white text-center py-3 rounded-lg"
        >
          View Details
        </Link>

      </div>
    </div>
  );
};

export default CarCard;