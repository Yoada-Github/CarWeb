import { Link } from "react-router-dom";
import { FaCar } from "react-icons/fa";

const BrandsSection = () => {
  const brands = [
    { id: 1, name: "Toyota", cars: 120 },
    { id: 2, name: "BMW", cars: 85 },
    { id: 3, name: "Mercedes", cars: 70 },
    { id: 4, name: "Audi", cars: 65 },
    { id: 5, name: "Tesla", cars: 40 },
    { id: 6, name: "Ford", cars: 95 },
    { id: 7, name: "Hyundai", cars: 80 },
    { id: 8, name: "Honda", cars: 75 },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <small className="text-danger fw-semibold text-uppercase">
            Popular Brands
          </small>

          <h2 className="fw-bold display-6 mt-2">
            Browse By Brand
          </h2>

          <p className="text-muted mt-3 mx-auto" style={{ maxWidth: "600px" }}>
            Explore vehicles from the world's most trusted automotive brands.
          </p>
        </div>

        {/* Grid */}
        <div className="row g-4">

          {brands.map((brand) => (
            <div key={brand.id} className="col-6 col-md-4 col-lg-3">

              <Link
                to={`/cars?brand=${brand.name}`}
                className="text-decoration-none"
              >
                <div className="card border-0 shadow-sm h-100 text-center brand-card">

                  <div className="card-body py-4">

                    <div className="rounded-circle bg-white d-inline-flex align-items-center justify-content-center mb-3 brand-icon">
                      <FaCar size={28} />
                    </div>

                    <h5 className="fw-bold mb-2 text-dark brand-title">
                      {brand.name}
                    </h5>

                    <p className="text-muted mb-0">
                      {brand.cars} Cars
                    </p>

                  </div>

                </div>
              </Link>

            </div>
          ))}

        </div>
      </div>

      {/* Small custom styling for hover effect */}
      <style>{`
        .brand-card {
          transition: 0.3s ease;
        }

        .brand-card:hover {
          background: #111827;
          transform: translateY(-5px);
        }

        .brand-card:hover .brand-title,
        .brand-card:hover p {
          color: white !important;
        }

        .brand-icon {
          width: 60px;
          height: 60px;
          transition: 0.3s;
        }

        .brand-card:hover .brand-icon {
          background: #dc3545;
          color: white;
        }
      `}</style>

    </section>
  );
};

export default BrandsSection;