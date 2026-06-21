// import { Link } from "react-router-dom";

// const CarCard = ({ car }) => {
//   return (
//     <div className="card border-0 shadow-sm h-100 car-card">

//       {/* CAR IMAGE */}
//       <div className="overflow-hidden">
//         <img src={car.image} className="card-img-top car-img" alt={car.name} />
//       </div>
//       <div className="card-body d-flex flex-column">
//         <h5 className="fw-bold mb-2"> {car.name} </h5>
//         <h4 className="text-danger fw-bold"> ${car.price.toLocaleString()}</h4>
//         <div className="row text-muted small mt-3">
//           <div className="col-6 mb-1"> <strong></strong> {car.year} </div>
//           <div className="col-6 mb-1"> {car.fuel} </div>
//           <div className="col-6 mb-1"> {car.brand} </div>
//           <div className="col-6 mb-1"> {car.transmission} </div>
//         </div>
//         {/* BUTTON */}
//         <Link  to={`/cars/${car.id}`} 
//           className="btn btn-dark mt-auto w-100 mt-3 view-btn" >
//           View Details
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default CarCard;

import { Link } from "react-router-dom";

const CarCard = ({ car }) => {
  return (
    <div className="card border-0 shadow-sm h-100 car-card">

      {/* CAR IMAGE */}
      <div className="overflow-hidden">
        <img
          src={car.image}
          className="card-img-top car-img"
          alt={car.name}
        />
      </div>

      <div className="card-body d-flex flex-column">

        {/* NAME */}
        <h5 className="fw-bold mb-2">
          {car.name}
        </h5>

        {/* PRICE */}
        <h4 className="text-danger fw-bold">
          ${Number(car.price || 0).toLocaleString()}
        </h4>

        {/* DETAILS */}
        <div className="row text-muted small mt-3">

          <div className="col-6 mb-1">
            Year: {car.year}
          </div>

          <div className="col-6 mb-1">
            {car.fuel}
          </div>

          <div className="col-6 mb-1">
            {car.brand}
          </div>

          <div className="col-6 mb-1">
            {car.transmission}
          </div>

        </div>

        {/* BUTTON */}
        <Link
          to={`/cars/${car._id}`}
          className="btn btn-dark mt-auto w-100 mt-3 view-btn"
        >
          View Details
        </Link>

      </div>
    </div>
  );
};

export default CarCard;