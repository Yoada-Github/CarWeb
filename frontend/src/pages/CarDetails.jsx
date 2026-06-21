// import { useParams } from "react-router-dom";
// import { FaGasPump, FaCogs, FaCalendarAlt, FaRoad, FaHeart, FaPhone, FaMapMarkerAlt, FaCar} from "react-icons/fa";

// const CarDetails = () => {
//   const { id } = useParams();

//   const car = {
//     id,
//     name: "BMW M4 Competition",
//     price: 78500,
//     year: 2024,
//     mileage: "5,000 km",
//     fuel: "Petrol",
//     transmission: "Automatic",
//     color: "Black",
//     engine: "3.0L Twin Turbo",
//     location: "Addis Ababa",
//     image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200",
//     description:
//       "The BMW M4 Competition delivers outstanding performance, luxury, and cutting-edge technology. Designed for enthusiasts who demand speed, comfort, and prestige.",
//   };

//   return (
//     <div className="bg-light py-5">
//       <div className="container">
//         <div className="row g-5">
//           {/* LEFT CONTENT */}
//           <div className="col-lg-8">
//             {/* Car Image */}
//             <div className="card border-0 shadow-lg overflow-hidden">
//               <img  src={car.image}  alt={car.name} className="img-fluid"
//                 style={{ height: "500px", objectFit: "cover",}}/>
//             </div>

//             {/* Description */}
//             <div className="card border-0 shadow-lg mt-4">
//               <div className="card-body p-4">
//                 <h3 className="fw-bold mb-4"> Vehicle Description</h3>
//                 <p className="text-muted fs-5"> {car.description} </p>
//               </div>
//             </div>

//             {/* Specifications */}
//             <div className="card border-0 shadow-lg mt-4">
//               <div className="card-body p-4">
//                 <h3 className="fw-bold mb-4"> Vehicle Specifications</h3>
//                 <div className="row g-3">
//                   <div className="col-md-6">
//                     <div className="spec-box">
//                       <strong>Engine</strong>
//                       <p>{car.engine}</p>
//                     </div>
//                   </div>
//                   <div className="col-md-6">
//                     <div className="spec-box">
//                       <strong>Color</strong>
//                       <p>{car.color}</p>
//                     </div>
//                   </div>
//                   <div className="col-md-6">
//                     <div className="spec-box">
//                       <strong>Fuel Type</strong>
//                       <p>{car.fuel}</p>
//                     </div>
//                   </div>
//                   <div className="col-md-6">
//                     <div className="spec-box">
//                       <strong>Transmission</strong>
//                       <p>{car.transmission}</p>
//                     </div>
//                   </div>
//                   <div className="col-md-6">
//                     <div className="spec-box">
//                       <strong>Year</strong>
//                       <p>{car.year}</p>
//                     </div>
//                   </div>
//                   <div className="col-md-6">
//                     <div className="spec-box">
//                       <strong>Mileage</strong>
//                       <p>{car.mileage}</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT SIDEBAR */}
//           <div className="col-lg-4">
//             <div className="card border-0 shadow-lg sticky-top" style={{ top: "100px" }} >
//               <div className="card-body p-4">
//                 <span className="badge bg-danger fs-6 mb-3">
//                   Premium Vehicle
//                 </span>
//                 <h2 className="fw-bold"> {car.name}</h2>
//                 <h1 className="text-danger fw-bold my-4"> ${car.price.toLocaleString()}</h1>
//                 <hr />
//                 <div className="d-flex mb-3">
//                   <FaCalendarAlt className="text-danger me-3 mt-1" size={20}  />
//                   <span>{car.year}</span>
//                 </div>
//                 <div className="d-flex mb-3">
//                   <FaRoad className="text-danger me-3 mt-1"  size={20}/>
//                   <span>{car.mileage}</span>
//                 </div>
//                 <div className="d-flex mb-3">
//                   <FaGasPump className="text-danger me-3 mt-1"  size={20}/>
//                   <span>{car.fuel}</span>
//                 </div>
//                 <div className="d-flex mb-3">
//                   <FaCogs className="text-danger me-3 mt-1" size={20} />
//                   <span>{car.transmission}</span>
//                 </div>
//                 <div className="d-flex mb-4">
//                   <FaMapMarkerAlt  className="text-danger me-3 mt-1"  size={20}/>
//                   <span>{car.location}</span>
//                 </div>
//                 <button className="btn btn-danger btn-lg w-100 mb-3">
//                   <FaCar className="me-2" />
//                   Book Test Drive
//                 </button>
//                 <button className="btn btn-outline-dark btn-lg w-100">
//                   <FaHeart className="me-2" />
//                   Add To Wishlist
//                 </button>
//                 <hr className="my-4" />

//                 {/* Dealer Card */}
//                 <div className="bg-light rounded p-3">
//                   <h5 className="fw-bold">Dealer Information</h5>
//                   <p className="text-muted mb-2"> AutoHub Motors </p>
//                   <button className="btn btn-success w-100">
//                     <FaPhone className="me-2" />
//                     Contact Dealer
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Financing Section */}
//         <div className="card border-0 shadow-lg mt-5">
//           <div className="card-body p-5 text-center">
//             <h3 className="fw-bold mb-3"> Financing Available </h3>
//             <p className="text-muted">
//               Flexible financing plans are available for qualified buyers.
//             </p>
//             <button className="btn btn-dark px-5">
//               Apply For Financing
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CarDetails;


import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

import {
  FaGasPump,
  FaCogs,
  FaCalendarAlt,
  FaRoad,
  FaHeart,
  FaPhone,
  FaMapMarkerAlt,
  FaCar,
} from "react-icons/fa";

const CarDetails = () => {
  const { id } = useParams();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const { data } = await API.get(`/cars/${id}`);
        setCar(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <h4>Loading car details...</h4>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="text-center py-5">
        <h4>Car not found</h4>
      </div>
    );
  }

  return (
    <div className="bg-light py-5">
      <div className="container">
        <div className="row g-5">

          {/* LEFT SIDE */}
          <div className="col-lg-8">

            {/* IMAGE */}
            <div className="card border-0 shadow-lg overflow-hidden">
              <img
                src={car.image}
                alt={car.name}
                className="img-fluid"
                style={{ height: "500px", objectFit: "cover" }}
              />
            </div>

            {/* DESCRIPTION */}
            <div className="card border-0 shadow-lg mt-4">
              <div className="card-body p-4">
                <h3 className="fw-bold mb-3">Vehicle Description</h3>
                <p className="text-muted fs-5">
                  {car.description}
                </p>
              </div>
            </div>

            {/* SPECS */}
            <div className="card border-0 shadow-lg mt-4">
              <div className="card-body p-4">

                <h3 className="fw-bold mb-4">
                  Vehicle Specifications
                </h3>

                <div className="row g-3">

                  <div className="col-md-6">
                    <strong>Engine</strong>
                    <p>{car.engine}</p>
                  </div>

                  <div className="col-md-6">
                    <strong>Color</strong>
                    <p>{car.color}</p>
                  </div>

                  <div className="col-md-6">
                    <strong>Fuel</strong>
                    <p>{car.fuel}</p>
                  </div>

                  <div className="col-md-6">
                    <strong>Transmission</strong>
                    <p>{car.transmission}</p>
                  </div>

                  <div className="col-md-6">
                    <strong>Year</strong>
                    <p>{car.year}</p>
                  </div>

                  <div className="col-md-6">
                    <strong>Mileage</strong>
                    <p>{car.mileage || "N/A"}</p>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-4">

            <div
              className="card border-0 shadow-lg sticky-top"
              style={{ top: "100px" }}
            >
              <div className="card-body p-4">

                <span className="badge bg-danger fs-6 mb-3">
                  Premium Vehicle
                </span>

                <h2 className="fw-bold">{car.name}</h2>

                <h1 className="text-danger fw-bold my-3">
                  ${Number(car.price || 0).toLocaleString()}
                </h1>

                <hr />

                <div className="d-flex mb-3">
                  <FaCalendarAlt className="text-danger me-3 mt-1" />
                  {car.year}
                </div>

                <div className="d-flex mb-3">
                  <FaRoad className="text-danger me-3 mt-1" />
                  {car.mileage || "N/A"}
                </div>

                <div className="d-flex mb-3">
                  <FaGasPump className="text-danger me-3 mt-1" />
                  {car.fuel}
                </div>

                <div className="d-flex mb-3">
                  <FaCogs className="text-danger me-3 mt-1" />
                  {car.transmission}
                </div>

                <div className="d-flex mb-4">
                  <FaMapMarkerAlt className="text-danger me-3 mt-1" />
                  Addis Ababa
                </div>

                <button className="btn btn-danger w-100 mb-3">
                  <FaCar className="me-2" />
                  Book Test Drive
                </button>

                <button className="btn btn-outline-dark w-100">
                  <FaHeart className="me-2" />
                  Add To Wishlist
                </button>

                <hr className="my-4" />

                {/* DEALER */}
                <div className="bg-light rounded p-3">
                  <h5 className="fw-bold">Dealer Info</h5>
                  <p className="text-muted">AutoHub Motors</p>

                  <button className="btn btn-success w-100">
                    <FaPhone className="me-2" />
                    Contact Dealer
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* FINANCING */}
        <div className="card border-0 shadow-lg mt-5">
          <div className="card-body p-5 text-center">
            <h3 className="fw-bold mb-3">Financing Available</h3>
            <p className="text-muted">
              Flexible financing plans available for all vehicles.
            </p>

            <button className="btn btn-dark px-5">
              Apply For Financing
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CarDetails;