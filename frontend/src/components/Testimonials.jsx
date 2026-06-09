import { FaStar } from "react-icons/fa";

const Testimonials = () => {
  const testimonials = [
    {
      name: "John Smith",
      role: "BMW Owner",
      review:
        "Excellent service. The buying process was smooth and professional.",
    },
    {
      name: "Sarah Johnson",
      role: "Toyota Owner",
      review:
        "Great selection of vehicles and very helpful staff.",
    },
    {
      name: "Michael Brown",
      role: "Mercedes Owner",
      review:
        "I found my dream car within a few days. Highly recommended.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <span className="text-red-600 font-semibold uppercase">
            Testimonials
          </span>

          <h2 className="text-4xl font-bold mt-3">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-slate-50 p-8 rounded-2xl shadow"
            >
              <div className="flex text-yellow-500 mb-4">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="text-gray-600 mb-6">
                "{item.review}"
              </p>

              <h3 className="font-bold text-lg">
                {item.name}
              </h3>

              <span className="text-gray-500">
                {item.role}
              </span>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;