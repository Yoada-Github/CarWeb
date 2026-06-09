import { FaShieldAlt,  FaMoneyBillWave,FaHandshake,  FaHeadset,  FaCar,FaCheckCircle,} from "react-icons/fa";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaShieldAlt />,
      title: "Verified Vehicles",
      description:
        "Every vehicle is inspected and verified before listing.",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Best Prices",
      description:
        "Competitive pricing with flexible financing options.",
    },
    {
      icon: <FaHandshake />,
      title: "Trusted Dealers",
      description:
        "Partnered with reputable dealers and sellers.",
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Support",
      description:
        "Dedicated support team available anytime.",
    },
    {
      icon: <FaCar />,
      title: "Wide Selection",
      description:
        "Choose from hundreds of cars across multiple brands.",
    },
    {
      icon: <FaCheckCircle />,
      title: "Easy Purchase Process",
      description:
        "Simple, secure, and transparent buying experience.",
    },
  ];

  return (
    <section className="py-24 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="text-red-600 font-semibold uppercase">
            Why Choose Us
          </span>

          <h2 className="text-4xl font-bold mt-3">
            A Better Way To Buy Cars
          </h2>

          <p className="text-gray-600 mt-4">
            We make finding and purchasing your next vehicle simple.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow hover:shadow-xl transition"
            >
              <div className="text-red-600 text-4xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;