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
    <section className="container py-5">
  <h2 className="text-center mb-4">Testimonials</h2>
  <div className="row g-4">
    
    {testimonials.map((t, i) => (
      <div className="col-md-4" key={i}>
        <div className="card p-4 shadow-sm">
          <p>"{t.review}"</p>
          <h6 className="mt-3">{t.name}</h6>
          <small className="text-muted">{t.role}</small>
        </div>
      </div>
    ))}
  </div>
</section>
  );
};

export default Testimonials;