// import { useState } from "react";
// import CarCard from "../components/CarCard";

// const Cars = () => {
//   const [cars] = useState([
//     {
//       id: 1,
//       name: "BMW M4 Competition",
//       brand: "BMW",
//       price: 78500,
//       year: 2024,
//       fuel: "Petrol",
//       transmission: "Automatic",
//       image:
//         "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
//     },
//     {
//       id: 2,
//       name: "Mercedes AMG GT",
//       brand: "Mercedes",
//       price: 92000,
//       year: 2024,
//       fuel: "Petrol",
//       transmission: "Automatic",
//       image:
//         "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
//     },
//     {
//       id: 3,
//       name: "Audi RS7",
//       brand: "Audi",
//       price: 87000,
//       year: 2023,
//       fuel: "Petrol",
//       transmission: "Automatic",
//       image:
//         "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800",
//     },
//     {
//       id: 4,
//       name: "Toyota Corolla",
//       brand: "Toyota",
//       price: 25000,
//       year: 2024,
//       fuel: "Hybrid",
//       transmission: "Automatic",
//       image:
//         "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800",
//     },
//     {
//       id: 4,
//       name: "Toyota Corolla",
//       price: 25000,
//       image:
//         "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800",
//     },
//   ]);

//   return (
//     <div className="container py-5 mt-5">
//       {/* HEADER */}
//       <div className="text-center mb-5">
//         <h1 className="fw-bold">Available Cars</h1>
//         <p className="text-muted">
//           Browse our premium collection of vehicles
//         </p>
//       </div>
//       <div className="row">
//         {/* FILTER SIDEBAR */}
//         <div className="col-lg-3 mb-4">
//           <div className="card border-0 shadow-sm p-3">
//             <h5 className="fw-bold mb-3">Filters</h5>
//             <div className="mb-3">
//               <label className="form-label">Brand</label>
//               <select className="form-select">
//                 <option>All Brands</option>
//                 <option>BMW</option>
//                 <option>Mercedes</option>
//                 <option>Audi</option>
//                 <option>Toyota</option>
//               </select>
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Price</label>
//               <select className="form-select">
//                 <option>All Prices</option>
//                 <option>Under $20,000</option>
//                 <option>$20,000 - $50,000</option>
//                 <option>$50,000+</option>
//               </select>
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Fuel</label>
//               <select className="form-select">
//                 <option>All</option>
//                 <option>Petrol</option>
//                 <option>Diesel</option>
//                 <option>Hybrid</option>
//                 <option>Electric</option>
//               </select>
//             </div>
//             <div className="mb-3">
//               <label className="form-label">Transmission</label>
//               <select className="form-select">
//                 <option>All</option>
//                 <option>Automatic</option>
//                 <option>Manual</option>
//               </select>
//             </div>
//             <button className="btn btn-danger w-100">
//               Apply Filters
//             </button>
//           </div>
//         </div>

//         {/* CARS GRID */}
//         <div className="col-lg-9">
//           {/* TOP BAR */}
//           <div className="d-flex justify-content-between align-items-center mb-3">
//             <h4 className="fw-bold mb-0">
//               Featured Inventory
//             </h4>
//             <select className="form-select w-auto">
//               <option>Sort By</option>
//               <option>Price Low to High</option>
//               <option>Price High to Low</option>
//               <option>Newest</option>
//             </select>
//           </div>

//           {/* CAR LIST */}
//           <div className="row g-4">
//             {cars.map((car) => (
//               <div className="col-md-6 col-xl-4" key={car.id}>
//                 <CarCard car={car} />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Cars;


import { useEffect, useState } from "react";
import API from "../services/api";
import CarCard from "../components/CarCard";

const Cars = () => {
  const [cars, setCars] = useState([]);

  const [filters, setFilters] = useState({
    brand: "",
    fuel: "",
    transmission: "",
    sort: "",
  });

  const fetchCars = async () => {
    try {
      const { data } = await API.get("/cars", {
        params: filters,
      });

      setCars(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const applyFilters = () => {
    fetchCars();
  };

  return (
    <div className="container py-5 mt-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold">Available Cars</h1>
        <p className="text-muted">
          Browse our premium collection of vehicles
        </p>
      </div>

      <div className="row">

        {/* Filters */}

        <div className="col-lg-3 mb-4">

          <div className="card border-0 shadow-sm p-3">

            <h5 className="fw-bold mb-3">
              Filters
            </h5>

            <div className="mb-3">

              <label className="form-label">
                Brand
              </label>

              <select
                className="form-select"
                name="brand"
                onChange={handleChange}
              >
                <option value="">All Brands</option>
                <option value="BMW">BMW</option>
                <option value="Mercedes">Mercedes</option>
                <option value="Audi">Audi</option>
                <option value="Toyota">Toyota</option>
              </select>

            </div>

            <div className="mb-3">

              <label className="form-label">
                Fuel
              </label>

              <select
                className="form-select"
                name="fuel"
                onChange={handleChange}
              >
                <option value="">All</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Electric">Electric</option>
              </select>

            </div>

            <div className="mb-3">

              <label className="form-label">
                Transmission
              </label>

              <select
                className="form-select"
                name="transmission"
                onChange={handleChange}
              >
                <option value="">All</option>
                <option value="Automatic">
                  Automatic
                </option>
                <option value="Manual">
                  Manual
                </option>
              </select>

            </div>

            <button
              className="btn btn-danger w-100"
              onClick={applyFilters}
            >
              Apply Filters
            </button>

          </div>

        </div>

        {/* Cars */}

        <div className="col-lg-9">

          <div className="d-flex justify-content-between align-items-center mb-3">

            <h4 className="fw-bold">
              Featured Inventory
            </h4>

            <select
              className="form-select w-auto"
              name="sort"
              onChange={handleChange}
            >
              <option value="">
                Sort By
              </option>

              <option value="priceLow">
                Price Low to High
              </option>

              <option value="priceHigh">
                Price High to Low
              </option>

              <option value="newest">
                Newest
              </option>

            </select>

          </div>

          <div className="row g-4">

            {cars.map((car) => (
              <div
                className="col-md-6 col-xl-4"
                key={car._id}
              >
                <CarCard car={car} />
              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
};

export default Cars;