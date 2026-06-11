import {
  FaShieldAlt,
  FaMoneyBillWave,
  FaHandshake,
  FaHeadset,
  FaCar,
  FaCheckCircle,
} from "react-icons/fa";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaShieldAlt />,
      title: "Verified Vehicles",
      description: "Every vehicle is inspected and verified before listing.",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Best Prices",
      description: "Competitive pricing with flexible financing options.",
    },
    {
      icon: <FaHandshake />,
      title: "Trusted Dealers",
      description: "Partnered with reputable dealers and sellers.",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      description: "Dedicated support team available anytime.",
    },
    {
      icon: <FaCar />,
      title: "Wide Selection",
      description: "Choose from hundreds of cars across multiple brands.",
    },
    {
      icon: <FaCheckCircle />,
      title: "Easy Purchase Process",
      description: "Simple, secure, and transparent buying experience.",
    },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container">

        {/* Header */}
        <div className="text-center mb-5">
          <small className="text-danger fw-bold text-uppercase">
            Why Choose Us
          </small>

          <h2 className="fw-bold display-6 mt-2">
            A Better Way To Buy Cars
          </h2>

          <p className="text-muted mt-3">
            We make finding and purchasing your next vehicle simple.
          </p>
        </div>

        {/* Grid */}
        <div className="row g-4">

          {features.map((feature, index) => (
            <div key={index} className="col-md-6 col-lg-4">

              <div className="card border-0 shadow-sm h-100 feature-card text-center">

                <div className="card-body p-4">

                  <div className="mb-3 text-danger fs-1">
                    {feature.icon}
                  </div>

                  <h5 className="fw-bold mb-3">
                    {feature.title}
                  </h5>

                  <p className="text-muted mb-0">
                    {feature.description}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* Hover effect */}
      <style>{`
        .feature-card {
          transition: 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.12);
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUs;